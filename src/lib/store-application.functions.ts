import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { applicationPackage, applicationSubmissionSchema, checkoutProofSchema, hasSavedApplication } from "./store-application";
import { orderReferenceFor } from "./bachs";

async function tokenHash(token: string) {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(token));
  return Array.from(new Uint8Array(bytes), value => value.toString(16).padStart(2, "0")).join("");
}
export const submitStoreApplication = createServerFn({ method: "POST" })
  .inputValidator(applicationSubmissionSchema)
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const selected = applicationPackage(data.package_id);
    const hash = await tokenHash(data.token);
    const { error } = await supabaseAdmin.from("store_applications").insert({
      id: data.id, token_hash: hash, name: data.answers.name, email: data.answers.email,
      whatsapp: data.answers.whatsapp, country: data.answers.country, brand_name: data.answers.brand_name,
      niche: data.answers.niche, package_id: selected.id, price_usd: selected.price, answers: data.answers,
      order_reference: orderReferenceFor(data.id), amount: selected.price, currency: "USD",
    });
    if (error) {
      if (error.code !== "23505") throw new Error("Your application could not be saved. Please try again.");
      const { data: existing } = await supabaseAdmin.from("store_applications").select("token_hash").eq("id", data.id).maybeSingle();
      if (existing?.token_hash !== hash) throw new Error("Your application could not be saved. Please try again.");
    }
    return { saved: true, package_id: selected.id, price: selected.price };
  });

export const storeApplicationCheckout = createServerFn({ method: "POST" })
  .inputValidator(checkoutProofSchema)
  .handler(async ({ data }): Promise<{ url?: string; paidCheckoutId?: string; error?: "application" | "payment" }> => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const hash = await tokenHash(data.token);
    const { data: application, error } = await supabaseAdmin.from("store_applications").select("token_hash").eq("id", data.id).maybeSingle();
    if (error || !hasSavedApplication(application, hash)) return { error: "application" };
    try {
      const { getRequest } = await import("@tanstack/react-start/server");
      const req = getRequest();
      const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host") ?? new URL(req.url).host;
      const origin = `https://${host}`;
      const { startCheckout } = await import("./store-order.server");
      const result = await startCheckout(data.id, origin);
      if ("paid" in result) return { paidCheckoutId: result.checkoutId ?? "" };
      return { url: result.url };
    } catch (err) {
      console.error("Bachs checkout creation failed:", err instanceof Error ? err.message : err);
      return { error: "payment" };
    }
  });

export const getStoreOrderStatus = createServerFn({ method: "GET" })
  .inputValidator(z.object({ checkout_id: z.string().regex(/^chk_[A-Za-z0-9]{4,120}$/) }))
  .handler(async ({ data }) => {
    const { orderStatusByCheckout } = await import("./store-order.server");
    return orderStatusByCheckout(data.checkout_id);
  });
