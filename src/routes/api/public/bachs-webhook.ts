import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { verifyBachsSignature } from "@/lib/bachs";

const eventSchema = z.object({ id: z.string().min(1).max(200), type: z.string().min(1).max(100), created_at: z.string().optional(), data: z.record(z.string(), z.unknown()).optional() }).passthrough();

export const Route = createFileRoute("/api/public/bachs-webhook")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const raw = await request.text();
        const valid = await verifyBachsSignature(raw, {
          v2: request.headers.get("x-bachs-signature-v2"),
          timestamp: request.headers.get("x-bachs-timestamp"),
          signature: request.headers.get("x-bachs-signature"),
        }, process.env["BACHS_WEBHOOK_SECRET"] ?? "");
        if (!valid) return new Response("Invalid signature", { status: 400 });
        let parsed;
        try { parsed = eventSchema.safeParse(JSON.parse(raw)); } catch { return new Response("Invalid body", { status: 400 }); }
        if (!parsed.success) return new Response("Invalid body", { status: 400 });
        try {
          const { handleBachsEvent } = await import("@/lib/store-order.server");
          await handleBachsEvent(parsed.data);
          return new Response("ok");
        } catch (error) {
          console.error("Bachs webhook processing failed:", error instanceof Error ? error.message : error);
          return new Response("Processing failed", { status: 500 });
        }
      },
    },
  },
});
