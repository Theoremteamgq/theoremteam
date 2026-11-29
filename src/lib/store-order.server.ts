// Server-only Pre-Built Store order + Bachs payment logic. The webhook is the only path to PAID.
import { checkoutReference, paymentMatchesOrder, toMoney } from "./bachs";
import { createCheckoutSession, getCheckoutSession } from "./bachs.server";
import { applicationPackage } from "./store-application";
import { sendPrebuiltOrderEmails } from "./email/automations.server";

const admin = async () => (await import("@/integrations/supabase/client.server")).supabaseAdmin;

export async function startCheckout(applicationId: string, origin: string) {
  const db = await admin();
  const { data: app, error } = await db.from("store_applications").select("*").eq("id", applicationId).single();
  if (error || !app) throw new Error("Order not found.");
  if (app.payment_status === "paid" || app.payment_status === "refunded") return { paid: true as const, checkoutId: app.bachs_checkout_id };
  if (app.bachs_checkout_id) {
    const { data: current } = await db.from("store_order_checkouts").select("*").eq("checkout_id", app.bachs_checkout_id).maybeSingle();
    if (current?.status === "open" && current.expires_at && new Date(current.expires_at).getTime() > Date.now() + 5 * 60_000) return { url: current.checkout_url };
  }
  const attempt = app.checkout_attempts + 1;
  const reference = checkoutReference(app.order_reference!, attempt);
  const amount = toMoney(app.amount ?? app.price_usd);
  const session = await createCheckoutSession({
    pricing: { currency: app.currency, amount },
    customer: { email: app.email, name: app.name },
    success_url: `${origin}/pre-built-store/order`,
    cancel_url: `${origin}/pre-built-store?checkout=cancelled`,
    reference,
    metadata: { order_reference: app.order_reference, application_id: app.id, package_id: app.package_id },
    expires_in_minutes: 60,
  }, `tt-store-checkout-${app.id}-${attempt}`);
  if (!session.checkout_url) throw new Error("Bachs returned no checkout URL.");
  const { error: insertError } = await db.from("store_order_checkouts").upsert({ checkout_id: session.checkout_id, application_id: app.id, reference, checkout_url: session.checkout_url, amount: Number(amount), currency: app.currency, status: session.status ?? "open", expires_at: session.expires_at ?? null }, { onConflict: "checkout_id" });
  if (insertError) throw new Error(`Checkout save failed: ${insertError.message}`);
  await db.from("store_applications").update({
    checkout_attempts: attempt, bachs_checkout_id: session.checkout_id, bachs_checkout_url: session.checkout_url, updated_at: new Date().toISOString(),
    ...(app.payment_status === "cancelled" || app.payment_status === "payment_failed" ? { payment_status: "pending_payment" } : {}),
  }).eq("id", app.id).not("payment_status", "in", "(paid,refunded)");
  return { url: session.checkout_url };
}

export async function orderStatusByCheckout(checkoutId: string) {
  const db = await admin();
  const { data: checkout } = await db.from("store_order_checkouts").select("application_id").eq("checkout_id", checkoutId).maybeSingle();
  if (!checkout) return null;
  const { data: app } = await db.from("store_applications").select("order_reference, payment_status, package_id").eq("id", checkout.application_id).single();
  if (!app) return null;
  return { reference: app.order_reference ?? "", status: app.payment_status, packageName: applicationPackage(app.package_id).name };
}

async function sendEmailsFor(applicationId: string) {
  const db = await admin();
  const { data: app } = await db.from("store_applications").select("*").eq("id", applicationId).single();
  if (!app || app.payment_status !== "paid") return;
  await sendPrebuiltOrderEmails({
    applicationId: app.id, paymentReference: app.order_reference ?? "", product: applicationPackage(app.package_id).name,
    amountPaid: `$${toMoney(app.amount ?? app.price_usd)} ${app.currency}`, paymentStatus: "PAID",
    bachsCheckoutId: app.bachs_checkout_id ?? "", bachsChargeId: app.bachs_charge_id ?? "",
    answers: app.answers as Record<string, string | boolean>,
  });
}

async function confirmPaid(checkoutId: string, chargeId: string | null) {
  const db = await admin();
  const { data: checkout } = await db.from("store_order_checkouts").select("*").eq("checkout_id", checkoutId).maybeSingle();
  if (!checkout) return "unknown_checkout";
  const { data: app } = await db.from("store_applications").select("*").eq("id", checkout.application_id).single();
  if (!app) return "unknown_order";
  if (app.payment_status === "paid") { await sendEmailsFor(app.id); return "already_paid"; }
  const session = await getCheckoutSession(checkoutId);
  if (session.checkout_id !== checkoutId || (session.reference && session.reference !== checkout.reference)) return "reference_mismatch";
  const match = paymentMatchesOrder(session, { amount: app.amount ?? app.price_usd, currency: app.currency });
  if (!match.ok) {
    if (match.reason !== "not_paid") await db.from("store_applications").update({ last_payment_error: match.reason, updated_at: new Date().toISOString() }).eq("id", app.id);
    console.error(`Bachs payment for ${app.order_reference} not accepted: ${match.reason}`);
    return match.reason;
  }
  const now = new Date().toISOString();
  await db.from("store_order_checkouts").update({ status: "completed", updated_at: now }).eq("checkout_id", checkoutId);
  const { data: updated } = await db.from("store_applications").update({ payment_status: "paid", paid_at: now, bachs_checkout_id: checkoutId, bachs_charge_id: chargeId ?? session.charge?.id ?? null, last_payment_error: null, updated_at: now })
    .eq("id", app.id).neq("payment_status", "paid").neq("payment_status", "refunded").select("id");
  await sendEmailsFor(app.id); // email log dedupes; a failed email retries on the next delivery/replay
  return updated?.length ? "paid" : "already_paid";
}

type BachsEvent = { id: string; type: string; created_at?: string | undefined; data?: Record<string, unknown> | undefined };
const str = (v: unknown) => (typeof v === "string" && v ? v : null);

/** Idempotent: an event id is processed once; replays of a paid order only retry unsent emails. */
export async function handleBachsEvent(event: BachsEvent) {
  const db = await admin();
  const { data: seen } = await db.from("bachs_webhook_events").select("processed_at").eq("id", event.id).maybeSingle();
  if (!seen) await db.from("bachs_webhook_events").upsert({ id: event.id, type: event.type, event_created_at: event.created_at ?? null, payload: event as never }, { onConflict: "id", ignoreDuplicates: true });
  const data = event.data ?? {};
  const checkoutId = str(data["checkout_id"]);
  let outcome = "ignored";
  if (seen?.processed_at) {
    if ((event.type === "collection.succeeded" || event.type === "checkout.completed") && checkoutId) {
      const { data: c } = await db.from("store_order_checkouts").select("application_id").eq("checkout_id", checkoutId).maybeSingle();
      if (c) await sendEmailsFor(c.application_id);
    }
    return "duplicate";
  }
  if ((event.type === "collection.succeeded" || event.type === "checkout.completed") && checkoutId) {
    outcome = await confirmPaid(checkoutId, str(data["charge_id"]));
  } else if (event.type === "collection.failed" && checkoutId) {
    const { data: c } = await db.from("store_order_checkouts").select("application_id").eq("checkout_id", checkoutId).maybeSingle();
    if (c) { await db.from("store_applications").update({ payment_status: "payment_failed", last_payment_error: str(data["reason"]) ?? "Payment failed", updated_at: new Date().toISOString() }).eq("id", c.application_id).eq("payment_status", "pending_payment"); outcome = "payment_failed"; }
  } else if (event.type === "checkout.expired" && checkoutId) {
    const { data: c } = await db.from("store_order_checkouts").update({ status: "expired", updated_at: new Date().toISOString() }).eq("checkout_id", checkoutId).select("application_id");
    if (c?.[0]) { await db.from("store_applications").update({ payment_status: "cancelled", updated_at: new Date().toISOString() }).eq("id", c[0].application_id).eq("bachs_checkout_id", checkoutId).in("payment_status", ["pending_payment", "payment_failed"]); outcome = "expired"; }
  } else if (event.type === "refund.paid") {
    const chargeId = str(data["charge_id"]);
    if (chargeId) { await db.from("store_applications").update({ payment_status: "refunded", refunded_at: new Date().toISOString(), updated_at: new Date().toISOString() }).eq("bachs_charge_id", chargeId); outcome = "refunded"; }
  }
  await db.from("bachs_webhook_events").update({ processed_at: new Date().toISOString(), outcome }).eq("id", event.id);
  return outcome;
}
