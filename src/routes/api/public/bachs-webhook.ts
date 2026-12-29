import { createFileRoute } from "@tanstack/react-router";
import { bachsWebhook, bachsWebhookHealth } from "@/lib/bachs-webhook.server";

export const Route = createFileRoute("/api/public/bachs-webhook")({
  server: {
    handlers: {
      GET: bachsWebhookHealth,
      POST: ({ request }) => bachsWebhook(request),
    },
  },
});
