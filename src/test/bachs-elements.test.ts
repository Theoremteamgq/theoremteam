import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { startCheckout } from "@/lib/store-order.server";
import { applicationSubmissionSchema, emptyApplication } from "@/lib/store-application";
import { orderReferenceFor } from "@/lib/bachs";
import { createCheckoutSession, getCheckoutSession } from "@/lib/bachs.server";

vi.mock("@/lib/bachs.server", () => ({ createCheckoutSession: vi.fn(), getCheckoutSession: vi.fn(), bachsElementsScriptUrl: () => "https://checkout.bachs.io/v1/bachs.js" }));
const application = applicationSubmissionSchema.parse({ id: "00000000-0000-4000-8000-000000000001", package_id: "one-product", answers: { ...emptyApplication, name: "Store Test", email: "store-test@example.com", whatsapp: "+2348012345678", country: "NG", brand_name: "Test Brand", sells: "Skincare", niche: "Beauty & Skincare", confirmed: true } });
const input = { ...application, proof: "a".repeat(64), attempt: 1 };
const reference = orderReferenceFor(application.id);
const session = { checkout_id: "chk_test1234", status: "open", client_secret: "test-session-authorization", reference, metadata: { application_id: application.id, package_id: application.package_id, order_reference: reference } };

describe("Bachs embedded checkout", () => {
  beforeEach(() => vi.clearAllMocks());
  afterEach(() => vi.restoreAllMocks());
  it.each([["one-product", "350.00"], ["twenty-five-products", "550.00"], ["hundred-products", "850.00"]])("locks %s to its approved USD price in embedded mode", async (packageId, amount) => {
    vi.mocked(createCheckoutSession).mockResolvedValue(session);
    const result = await startCheckout({ ...input, package_id: packageId }, "https://theoremteam.lovable.app");
    expect(createCheckoutSession).toHaveBeenCalledWith(expect.objectContaining({ ui_mode: "embedded", pricing: { currency: "USD", amount }, success_url: "https://theoremteam.lovable.app/pre-built-store/order" }), expect.stringContaining("tt-store-elements-"));
    expect(result).toMatchObject({ clientSecret: session.client_secret, scriptUrl: "https://checkout.bachs.io/v1/bachs.js", checkoutId: session.checkout_id });
  });
  it("reuses an open embedded session instead of creating another payment", async () => {
    vi.mocked(getCheckoutSession).mockResolvedValue(session);
    expect(await startCheckout({ ...input, checkout_id: session.checkout_id }, "https://theoremteam.lovable.app")).toMatchObject({ clientSecret: session.client_secret, checkoutId: session.checkout_id, attempt: 1 });
    expect(createCheckoutSession).not.toHaveBeenCalled();
  });
  it("does not offer another payment when the exact order is already paid", async () => {
    vi.mocked(getCheckoutSession).mockResolvedValue({ ...session, status: "completed", payment_status: "paid", amount: "350.00", currency: "USD" });
    expect(await startCheckout({ ...input, checkout_id: session.checkout_id }, "https://theoremteam.lovable.app")).toEqual({ paid: true, checkoutId: session.checkout_id });
    expect(createCheckoutSession).not.toHaveBeenCalled();
  });
  it("rejects another application's session", async () => {
    vi.mocked(getCheckoutSession).mockResolvedValue({ ...session, metadata: {} });
    await expect(startCheckout({ ...input, checkout_id: session.checkout_id }, "https://theoremteam.lovable.app")).rejects.toThrow("does not match");
    expect(createCheckoutSession).not.toHaveBeenCalled();
  });
  it("uses a new reference after a session expires", async () => {
    vi.mocked(getCheckoutSession).mockResolvedValue({ ...session, expires_at: "2020-01-01T00:00:00Z" });
    vi.mocked(createCheckoutSession).mockResolvedValue({ ...session, checkout_id: "chk_next1234" });
    expect(await startCheckout({ ...input, checkout_id: session.checkout_id }, "https://theoremteam.lovable.app")).toMatchObject({ checkoutId: "chk_next1234", attempt: 2 });
    expect(createCheckoutSession).toHaveBeenCalledWith(expect.objectContaining({ reference: `${reference}-2` }), expect.stringContaining("-2"));
  });
});