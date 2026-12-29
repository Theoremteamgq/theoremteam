// Server-only, database-free Pre-Built Store orders. Bachs remains the payment source of truth.
import { checkoutReference, orderReferenceFor, paymentMatchesOrder, toMoney } from "./bachs";
import { bachsElementsScriptUrl, createCheckoutSession, getCheckoutSession, type BachsSession } from "./bachs.server";
import { applicationPackage, type CheckoutApplication } from "./store-application";
import { sendPrebuiltOrderEmails } from "./email/automations.server";

const stringValue = (value: unknown) => typeof value === "string" && value ? value : null;

export function orderDetailsFromSession(session: BachsSession) {
  const applicationId = stringValue(session.metadata?.["application_id"]);
  const packageId = stringValue(session.metadata?.["package_id"]);
  const orderReference = stringValue(session.metadata?.["order_reference"]);
  if (!applicationId || !packageId || !orderReference || orderReferenceFor(applicationId) !== orderReference) return null;
  try { applicationPackage(packageId); } catch { return null; }
  const reference = session.reference;
  if (!reference || (reference !== orderReference && !new RegExp(`^${orderReference}-[2-9][0-9]*$`).test(reference))) return null;
  return { applicationId, packageId, orderReference, reference };
}

function sessionMatchesApplication(session: BachsSession, data: CheckoutApplication) {
  const details = orderDetailsFromSession(session);
  return details?.applicationId === data.id && details.packageId === data.package_id && details.reference === checkoutReference(orderReferenceFor(data.id), data.attempt);
}

type CheckoutResult = { paid: true; checkoutId: string } | { url: string; checkoutId: string; attempt: number } | { clientSecret: string; scriptUrl: string; checkoutId: string; attempt: number };
export async function startCheckout(data: CheckoutApplication, origin: string): Promise<CheckoutResult> {
  const selected = applicationPackage(data.package_id);
  const orderReference = orderReferenceFor(data.id);
  let attempt = data.attempt;
  if (data.checkout_id) {
    const current = await getCheckoutSession(data.checkout_id);
    if (current.checkout_id !== data.checkout_id || !sessionMatchesApplication(current, data)) throw new Error("Checkout does not match this application.");
    const match = paymentMatchesOrder(current, { amount: selected.price, currency: "USD" });
    if (match.ok) return { paid: true as const, checkoutId: current.checkout_id };
    if (match.reason !== "not_paid") throw new Error(`Payment verification failed: ${match.reason}`);
    const expiresAt = current.expires_at ? new Date(current.expires_at).getTime() : 0;
    if (current.status === "open" && current.checkout_url && (!expiresAt || expiresAt > Date.now())) {
      return { url: current.checkout_url, checkoutId: current.checkout_id, attempt };
    }
    if (current.status === "open" && current.client_secret && (!expiresAt || expiresAt > Date.now())) {
      return { clientSecret: current.client_secret, scriptUrl: bachsElementsScriptUrl(), checkoutId: current.checkout_id, attempt };
    }
    attempt += 1;
    if (attempt > 100) throw new Error("Checkout retry limit reached.");
  }
  const reference = checkoutReference(orderReference, attempt);
  const session = await createCheckoutSession({
    ui_mode: "embedded",
    pricing: { currency: "USD", amount: toMoney(selected.price) },
    customer: { email: data.answers.email, name: data.answers.name },
    success_url: `${origin}/pre-built-store/order`,
    cancel_url: `${origin}/pre-built-store?checkout=cancelled`,
    reference,
    metadata: { order_reference: orderReference, application_id: data.id, package_id: selected.id },
    expires_in_minutes: 60,
  }, `tt-store-elements-${data.id}-${attempt}`);
  if (!session.client_secret) throw new Error("Bachs returned no embedded checkout authorization.");
  return { clientSecret: session.client_secret, scriptUrl: bachsElementsScriptUrl(), checkoutId: session.checkout_id, attempt };
}

export async function orderStatusByCheckout(checkoutId: string) {
  const session = await getCheckoutSession(checkoutId);
  if (session.checkout_id !== checkoutId) return null;
  const details = orderDetailsFromSession(session);
  if (!details) return null;
  const selected = applicationPackage(details.packageId);
  const match = paymentMatchesOrder(session, { amount: selected.price, currency: "USD" });
  if (!match.ok && match.reason !== "not_paid") {
    console.error(`Bachs payment for ${details.reference} not accepted: ${match.reason}`);
    return null;
  }
  return { reference: details.reference, status: match.ok ? "paid" : "pending_payment", packageName: selected.name };
}

async function confirmPaid(checkoutId: string, chargeId: string | null) {
  const session = await getCheckoutSession(checkoutId);
  if (session.checkout_id !== checkoutId) return "unknown_checkout";
  const details = orderDetailsFromSession(session);
  if (!details) return "reference_mismatch";
  const selected = applicationPackage(details.packageId);
  const match = paymentMatchesOrder(session, { amount: selected.price, currency: "USD" });
  if (!match.ok) {
    console.error(`Bachs payment for ${details.reference} not accepted: ${match.reason}`);
    return match.reason;
  }
  const customer = session.customer_details ?? session.customer;
  const email = customer?.email;
  if (!email) throw new Error("Paid checkout has no customer email.");
  const delivery = await sendPrebuiltOrderEmails({
    applicationId: details.applicationId,
    paymentReference: details.reference,
    product: selected.name,
    amountPaid: `$${toMoney(selected.price)} USD`,
    paymentStatus: "PAID",
    bachsCheckoutId: checkoutId,
    bachsChargeId: chargeId ?? session.charge?.id ?? "",
    answers: { name: customer?.name ?? "Customer", email },
  });
  if (!delivery.sent) throw new Error("Paid order emails could not be delivered; Bachs should retry the webhook.");
  return "paid";
}

type BachsEvent = { id: string; type: string; created_at?: string | undefined; data?: Record<string, unknown> | undefined };

/** Successful webhooks are safe to replay because both Resend emails use fixed idempotency keys. */
export async function handleBachsEvent(event: BachsEvent) {
  const checkoutId = stringValue(event.data?.["checkout_id"]);
  if ((event.type === "collection.succeeded" || event.type === "checkout.completed") && checkoutId) {
    const charge = event.data?.["charge"];
    return confirmPaid(checkoutId, stringValue(event.data?.["charge_id"]) ?? (charge && typeof charge === "object" ? stringValue((charge as Record<string, unknown>)["id"]) : null));
  }
  return "ignored";
}
