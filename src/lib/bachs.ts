// Pure Bachs helpers (signature check, amount match) — safe to test and reuse server-side.
const enc = new TextEncoder();

async function hmacHex(secret: string, message: string) {
  const key = await crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(message));
  return Array.from(new Uint8Array(sig), b => b.toString(16).padStart(2, "0")).join("");
}
function safeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

/** Verifies X-Bachs-Signature-V2 (any v1 value), falling back to X-Bachs-Timestamp + X-Bachs-Signature, per docs.bachs.io/guides/webhooks/overview. */
export async function verifyBachsSignature(rawBody: string, headers: { v2: string | null; timestamp: string | null; signature: string | null }, secret: string, nowSeconds = Date.now() / 1000, toleranceSeconds = 300) {
  if (!secret) return false;
  let timestamp: string | null = null; let candidates: string[] = [];
  if (headers.v2) {
    const parts = headers.v2.split(",").map(p => p.trim().split("=", 2) as [string, string | undefined]);
    timestamp = parts.find(([k]) => k === "t")?.[1] ?? null;
    candidates = parts.filter(([k, v]) => k === "v1" && v).map(([, v]) => v!);
  } else if (headers.timestamp && headers.signature) {
    timestamp = headers.timestamp; candidates = [headers.signature];
  }
  if (!timestamp || !/^\d+$/.test(timestamp) || !candidates.length) return false;
  if (Math.abs(nowSeconds - Number(timestamp)) > toleranceSeconds) return false;
  const expected = await hmacHex(secret, `${timestamp}.${rawBody}`);
  return candidates.some(c => safeEqual(expected, c.toLowerCase()));
}

export const toMoney = (value: string | number) => Number(value).toFixed(2);

/** Payment counts only when the Bachs checkout is completed/succeeded AND amount + currency match our stored order. */
export function paymentMatchesOrder(session: { status?: string | null; payment_status?: string | null; amount?: string | null; currency?: string | null }, order: { amount: string | number; currency: string }) {
  const paid = session.status === "completed" || session.payment_status === "succeeded" || session.payment_status === "paid";
  if (!paid) return { ok: false as const, reason: "not_paid" };
  if (!session.amount || toMoney(session.amount) !== toMoney(order.amount)) return { ok: false as const, reason: "amount_mismatch" };
  if ((session.currency ?? "").toUpperCase() !== order.currency.toUpperCase()) return { ok: false as const, reason: "currency_mismatch" };
  return { ok: true as const };
}

export const checkoutReference = (orderReference: string, attempt: number) => attempt <= 1 ? orderReference : `${orderReference}-${attempt}`;
export const orderReferenceFor = (applicationId: string) => `TT-PBS-${applicationId.replace(/-/g, "").slice(0, 12).toUpperCase()}`;
