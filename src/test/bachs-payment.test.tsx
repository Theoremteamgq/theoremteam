import { act, fireEvent, render, screen, waitFor, cleanup } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { BachsPayment } from "@/components/bachs-payment";

afterEach(() => { cleanup(); vi.unstubAllGlobals(); });
describe("Bachs payment controls", () => {
  it("keeps payment disabled until mounted, then enables it without an undocumented ready event", async () => {
    const confirm = vi.fn().mockResolvedValue({ error: { message: "Please complete your card details." } });
    const mount = vi.fn().mockResolvedValue(undefined);
    const checkout = { status: "open", amount: "350.00", amountCurrency: "USD", paymentMethods: ["card"], create: () => ({ mount, on: () => () => {}, destroy: vi.fn() }), on: () => () => {}, confirm, destroy: vi.fn() };
    Object.defineProperty(window, "Bachs", { configurable: true, value: () => ({ initCheckout: async () => checkout }) });
    render(<BachsPayment clientSecret="test-session-authorization" scriptUrl="https://checkout.bachs.io/v1/bachs.js" checkoutId="chk_test1234" />);
    expect((screen.getByRole("button", { name: "PAY NOW" }) as HTMLButtonElement).disabled).toBe(true);
    const script = document.querySelector<HTMLScriptElement>('script[src="https://checkout.bachs.io/v1/bachs.js"]');
    expect(script).not.toBeNull();
    await act(async () => { script?.dispatchEvent(new Event("load")); });
    await waitFor(() => expect((screen.getByRole("button", { name: "PAY USD 350.00" }) as HTMLButtonElement).disabled).toBe(false));
    expect(mount).toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "PAY USD 350.00" }));
    expect(await screen.findByRole("alert")).toHaveProperty("textContent", "Please complete your card details.");
    expect(confirm).toHaveBeenCalledTimes(1);
    expect((screen.getByRole("button", { name: "PAY USD 350.00" }) as HTMLButtonElement).disabled).toBe(false);
  });
  it("does not load a script from an unapproved payment host", async () => {
    render(<BachsPayment clientSecret="test-session-authorization" scriptUrl="https://example.com/bachs.js" checkoutId="chk_test1234" />);
    expect(await screen.findByRole("alert")).toHaveProperty("textContent", "We couldn't load the secure payment form. Check your connection and try again.");
    expect(screen.getByRole("button", { name: "RETRY PAYMENT FORM" })).toBeDefined();
    expect(document.querySelector('script[src="https://example.com/bachs.js"]')).toBeNull();
  });
});