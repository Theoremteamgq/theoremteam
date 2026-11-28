import { createServerFn } from "@tanstack/react-start";
import { applicationPackage, applicationSubmissionSchema, checkoutProofSchema, hasSavedApplication } from "./store-application";
import { prebuiltCheckout } from "@/components/prebuilt-store-data";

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
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const hash = await tokenHash(data.token);
    const { data: application, error } = await supabaseAdmin.from("store_applications").select("token_hash").eq("id", data.id).maybeSingle();
    if (error || !hasSavedApplication(application, hash)) throw new Error("Complete your store application first.");
    // No payment destination exists yet. Future checkout creation must use this saved record, not browser prices.
    return { url: prebuiltCheckout.url };
  });