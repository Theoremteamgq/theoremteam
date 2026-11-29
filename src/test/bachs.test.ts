import { describe, expect, it } from "vitest";
import { checkoutReference, paymentMatchesOrder, verifyBachsSignature } from "@/lib/bachs";

async function sign(secret: string, msg: string) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return Array.from(new Uint8Array(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(msg))), b => b.toString(16).padStart(2, "0")).join("");
}

describe("Bachs webhook signature", () => {
  const body = '{"id":"evt_1","type":"collection.succeeded"}';
  it("accepts a valid V2 signature", async () => {
    const sig = await sign("whsec", `1000.${body}`);
    expect(await verifyBachsSignature(body, { v2: `t=1000,v1=bad,v1=${sig}`, timestamp: null, signature: null }, "whsec", 1000)).toBe(true);
  });
  it("rejects a wrong secret", async () => {
    const sig = await sign("other", `1000.${body}`);
    expect(await verifyBachsSignature(body, { v2: `t=1000,v1=${sig}`, timestamp: null, signature: null }, "whsec", 1000)).toBe(false);
  });
  it("rejects stale deliveries", async () => {
    const sig = await sign("whsec", `1000.${body}`);
    expect(await verifyBachsSignature(body, { v2: null, timestamp: "1000", signature: sig }, "whsec", 1400)).toBe(false);
  });
});

describe("Bachs payment confirmation", () => {
  const order = { amount: 350, currency: "USD" };
  it("marks paid only for a completed checkout of the exact amount and currency", () => {
    expect(paymentMatchesOrder({ status: "completed", amount: "350.00", currency: "USD" }, order).ok).toBe(true);
  });
  it("rejects an incorrect amount", () => {
    expect(paymentMatchesOrder({ status: "completed", amount: "35.00", currency: "USD" }, order)).toEqual({ ok: false, reason: "amount_mismatch" });
  });
  it("rejects an incorrect currency", () => {
    expect(paymentMatchesOrder({ status: "completed", amount: "350.00", currency: "NGN" }, order)).toEqual({ ok: false, reason: "currency_mismatch" });
  });
  it("rejects an open checkout", () => {
    expect(paymentMatchesOrder({ status: "open", payment_status: "processing", amount: "350.00", currency: "USD" }, order).ok).toBe(false);
  });
  it("gives each retry a new unique reference", () => {
    expect(checkoutReference("TT-PBS-ABC", 1)).toBe("TT-PBS-ABC");
    expect(checkoutReference("TT-PBS-ABC", 2)).toBe("TT-PBS-ABC-2");
  });
});
