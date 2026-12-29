import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { applicationPackage, applicationSubmissionSchema, checkoutApplicationSchema, signApplicationSubmission, verifyApplicationSubmission } from "./store-application";
import { hostedCheckoutOrigin } from "./hosted-checkout";

export const submitStoreApplication = createServerFn({ method: "POST" })
  .inputValidator(applicationSubmissionSchema)
  .handler(async ({ data }) => {
    const selected = applicationPackage(data.package_id);
    const signingSecret = process.env["FORM_SIGNING_SECRET"] ?? "";
    if (!signingSecret) throw new Error("Application checkout is not configured.");
    const { sendPrebuiltApplicationEmails } = await import("./email/automations.server");
    const delivery = await sendPrebuiltApplicationEmails({
      applicationId: data.id,
      product: selected.name,
      price: `$${selected.price.toFixed(2)} USD`,
      answers: data.answers,
    });
    if (!delivery.sent) throw new Error("Your application could not be emailed. Please try again.");
    const proof = await signApplicationSubmission(data, signingSecret);
    return { sent: true, proof, package_id: selected.id, price: selected.price };
  });

export const storeApplicationCheckout = createServerFn({ method: "POST" })
  .inputValidator(checkoutApplicationSchema)
  .handler(async ({ data }): Promise<{ url?: string; clientSecret?: string; scriptUrl?: string; checkoutId?: string; attempt?: number; paidCheckoutId?: string; error?: "application" | "payment" }> => {
    const { proof, checkout_id: _checkoutId, attempt: _attempt, ...application } = data;
    const verified = await verifyApplicationSubmission(application, proof, process.env["FORM_SIGNING_SECRET"] ?? "");
    if (!verified) return { error: "application" };
    try {
      const { startCheckout } = await import("./store-order.server");
      const result = await startCheckout(data, hostedCheckoutOrigin);
      if ("paid" in result) return { paidCheckoutId: result.checkoutId };
      if ("clientSecret" in result) return { clientSecret: result.clientSecret, scriptUrl: result.scriptUrl, checkoutId: result.checkoutId, attempt: result.attempt };
      return { url: result.url, checkoutId: result.checkoutId, attempt: result.attempt };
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
