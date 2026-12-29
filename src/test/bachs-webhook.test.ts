import { afterEach, describe, expect, it, vi } from "vitest";
import { bachsWebhook, bachsWebhookHealth } from "@/lib/bachs-webhook.server";
import { handleBachsEvent } from "@/lib/store-order.server";
vi.mock("@/lib/store-order.server", () => ({ handleBachsEvent: vi.fn().mockResolvedValue("ignored") }));

async function signedRequest(body: string) {
  const timestamp = String(Math.floor(Date.now() / 1000));
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", encoder.encode("test-webhook-secret"), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const signature = Array.from(new Uint8Array(await crypto.subtle.sign("HMAC", key, encoder.encode(`${timestamp}.${body}`))), b => b.toString(16).padStart(2, "0")).join("");
  return new Request("https://theoremteam.lovable.app/api/public/webhooks/bachs", { method: "POST", body, headers: { "X-Bachs-Signature-V2": `t=${timestamp},v1=${signature}` } });
}
describe("Bachs webhook handler shared by both addresses", () => {
  afterEach(() => { vi.unstubAllEnvs(); vi.clearAllMocks(); });
  it("provides a public health check without private data", async () => {
    expect(await bachsWebhookHealth().json()).toEqual({ ok: true, service: "bachs-webhook" });
  });
  it("acknowledges a correctly signed event", async () => {
    vi.stubEnv("BACHS_WEBHOOK_SECRET", "test-webhook-secret");
    const event = { id: "evt_check", type: "endpoint.health_check", data: {} };
    expect((await bachsWebhook(await signedRequest(JSON.stringify(event)))).status).toBe(200);
    expect(handleBachsEvent).toHaveBeenCalledWith(event);
  });
  it("rejects unsigned requests without processing them", async () => {
    vi.stubEnv("BACHS_WEBHOOK_SECRET", "test-webhook-secret");
    expect((await bachsWebhook(new Request("https://example.com", { method: "POST", body: "{}" }))).status).toBe(400);
    expect(handleBachsEvent).not.toHaveBeenCalled();
  });
  it("returns a retryable failure when the signing secret is missing", async () => {
    vi.stubEnv("BACHS_WEBHOOK_SECRET", "");
    expect((await bachsWebhook(await signedRequest("{}"))).status).toBe(503);
  });
  it("returns a retryable failure when payment processing fails", async () => {
    vi.stubEnv("BACHS_WEBHOOK_SECRET", "test-webhook-secret");
    vi.mocked(handleBachsEvent).mockRejectedValueOnce(new Error("Temporary payment provider failure"));
    expect((await bachsWebhook(await signedRequest(JSON.stringify({ id: "evt_paid", type: "collection.succeeded" })))).status).toBe(500);
  });
});