// Server-only Bachs REST client. Key is read per request and never leaves the server.
export class BachsError extends Error {}

function config() {
  const key = process.env["BACHS_API_KEY"] ?? "";
  if (!key) throw new BachsError("BACHS_API_KEY is not configured.");
  const base = key.startsWith("sk_live_") ? "https://api.bachs.io" : "https://sandbox-api.bachs.io";
  return { key, base };
}

async function call<T>(method: "GET" | "POST", path: string, body?: unknown, idempotencyKey?: string): Promise<T> {
  const { key, base } = config();
  const res = await fetch(`${base}${path}`, {
    method,
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json", ...(idempotencyKey ? { "Idempotency-Key": idempotencyKey } : {}) },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });
  const text = await res.text();
  if (!res.ok) throw new BachsError(`Bachs ${method} ${path} [${res.status}]: ${text.slice(0, 500)}`);
  return JSON.parse(text) as T;
}

export type BachsSession = {
  checkout_id: string;
  checkout_url?: string;
  client_secret?: string | null;
  ui_mode?: string;
  status?: string;
  payment_status?: string | null;
  amount?: string;
  currency?: string;
  reference?: string | null;
  expires_at?: string | null;
  metadata?: Record<string, unknown>;
  customer_details?: { email?: string; name?: string } | null;
  customer?: { email?: string; name?: string } | null;
  charge?: { id?: string; payment_id?: string } | null;
};

export const createCheckoutSession = (body: Record<string, unknown>, idempotencyKey: string) =>
  call<BachsSession>("POST", "/v1/checkout-sessions", body, idempotencyKey);

export const getCheckoutSession = (checkoutId: string) =>
  call<BachsSession>("GET", `/v1/checkout-sessions/${encodeURIComponent(checkoutId)}`);

export function bachsElementsScriptUrl() {
  return `${config().base === "https://api.bachs.io" ? "https://checkout.bachs.io" : "https://sandbox-checkout.bachs.io"}/v1/bachs.js`;
}
