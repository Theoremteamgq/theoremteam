import { useEffect, useRef, useState } from "react";
import { LockKeyhole, ArrowRight } from "lucide-react";
import { Button } from "./ui/button";
import { hostedCheckoutOrigin } from "@/lib/hosted-checkout";

type PaymentState = { status?: string; amount?: string | null; amountCurrency?: string; verification?: { type?: string }; error?: { message?: string }; available?: boolean };
type PaymentBox = { mount: (node: HTMLElement) => Promise<void>; on: (event: string, callback: (state: PaymentState) => void) => (() => void); destroy: () => void };
type Checkout = PaymentState & { paymentMethods: string[]; create: (type: "payment", options: Record<string, unknown>) => PaymentBox; on: (event: string, callback: (state: PaymentState) => void) => (() => void); confirm: () => Promise<{ error?: { message: string }; paymentIntent?: { status: string }; status?: string }>; destroy: () => void };
type BachsFactory = () => { initCheckout: (options: Record<string, unknown>) => Promise<Checkout> };
type BachsWindow = Window & { Bachs?: BachsFactory };
const scriptLoads = new Map<string, Promise<void>>();

function loadBachsScript(url: string) {
  if (!["https://checkout.bachs.io/v1/bachs.js", "https://sandbox-checkout.bachs.io/v1/bachs.js"].includes(url)) throw new Error("Unsupported payment host.");
  let pending = scriptLoads.get(url);
  if (!pending) {
    pending = new Promise<void>((resolve, reject) => {
      const script = document.createElement("script");
      script.src = url; script.async = true;
      script.onload = () => resolve();
      script.onerror = () => { script.remove(); scriptLoads.delete(url); reject(new Error("Unable to load Bachs.")); };
      document.head.appendChild(script);
    });
    scriptLoads.set(url, pending);
  }
  return pending;
}

export function BachsPayment({ clientSecret, scriptUrl, checkoutId }: { clientSecret: string; scriptUrl: string; checkoutId: string }) {
  const container = useRef<HTMLDivElement>(null);
  const checkout = useRef<Checkout | null>(null);
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [loadFailed, setLoadFailed] = useState(false);
  const [retry, setRetry] = useState(0);
  const [state, setState] = useState<PaymentState>({});
  function showOrder() { window.location.assign(`${hostedCheckoutOrigin}/pre-built-store/order?checkout_id=${encodeURIComponent(checkoutId)}`); }

  useEffect(() => {
    let disposed = false;
    let instance: Checkout | null = null;
    const unsubscribes: (() => void)[] = [];
    setReady(false); setError(""); setLoadFailed(false);
    async function initialize() {
      try {
        await loadBachsScript(scriptUrl);
        if (disposed) return;
        const factory = (window as BachsWindow).Bachs;
        if (!factory) throw new Error("Payment library unavailable.");
        instance = await factory().initCheckout({
          clientSecret,
          fonts: [{ cssSrc: "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@400;500;600;700&display=swap" }],
          appearance: { theme: "flat", labels: "above", variables: { colorPrimary: "#8DC63F", colorText: "#171717", fontFamily: "Bricolage Grotesque", borderRadius: "6px" } },
        });
        if (disposed) { instance.destroy(); return; }
        checkout.current = instance;
        const update = (next: PaymentState) => { if (!disposed) setState({ ...(next.status ? { status: next.status } : {}), ...(next.amount ? { amount: next.amount } : {}), ...(next.amountCurrency ? { amountCurrency: next.amountCurrency } : {}), ...(next.verification ? { verification: next.verification } : {}) }); };
        unsubscribes.push(instance.on("change", update), instance.on("succeeded", () => { if (!disposed) showOrder(); }), instance.on("failed", next => { if (!disposed) { setError(next.error?.message ?? "Payment failed. Please try again."); setBusy(false); } }));
        update(instance);
        if (instance.status === "succeeded") { showOrder(); return; }
        const payment = instance.create("payment", { layout: "tabs", branding: "auto" });
        if (!container.current) throw new Error("Payment container unavailable.");
        await payment.mount(container.current);
        if (!disposed) {
          setReady(instance.paymentMethods.length > 0);
          if (!instance.paymentMethods.length) setError("No payment methods are available for this checkout. Please contact us.");
        }
      } catch {
        if (!disposed) { setLoadFailed(true); setError("We couldn't load the secure payment form. Check your connection and try again."); }
      }
    }
    void initialize();
    return () => { disposed = true; unsubscribes.forEach(unsubscribe => unsubscribe()); instance?.destroy(); checkout.current = null; };
  }, [clientSecret, scriptUrl, checkoutId, retry]);

  async function pay() {
    if (!checkout.current || !ready || busy) return;
    setBusy(true); setError("");
    try {
      const result = await checkout.current.confirm();
      if (result.error) setError(result.error.message);
      else if (result.paymentIntent?.status === "succeeded") showOrder();
      else if (result.status === "processing") setState(current => ({ ...current, status: "processing" }));
    } catch { setError("We couldn't confirm your payment. Please check the form and try again."); }
    finally { setBusy(false); }
  }
  const verification = state.verification?.type;
  const label = verification === "pin" ? "SUBMIT PIN" : verification === "otp" ? "VERIFY CODE" : verification === "address" ? "VERIFY ADDRESS" : state.status === "requires_action" ? "CONTINUE PAYMENT" : `PAY ${state.amountCurrency && state.amount ? `${state.amountCurrency} ${state.amount}` : "NOW"}`;
  return <section className="bachs-payment" aria-label="Secure Bachs checkout">
    <div className="bachs-payment-heading"><LockKeyhole aria-hidden="true" /><div><h3>Secure Checkout.</h3><p>Choose your payment method below.</p></div></div>
    {!ready && !loadFailed && <p role="status">Loading secure payment form…</p>}
    <div ref={container} data-testid="bachs-payment-element" />
    {ready && <p className="store-application-note">The Pay button shows the current total quoted by Bachs.</p>}
    {error && <p role="alert" className="store-application-error">{error}</p>}
    {loadFailed ? <Button type="button" variant="outline" onClick={() => setRetry(value => value + 1)}>RETRY PAYMENT FORM</Button> : <Button type="button" variant="project" className="bachs-pay-button" disabled={!ready || busy || state.status === "processing"} onClick={pay}>{busy ? "PROCESSING…" : state.status === "processing" ? "WAITING FOR PAYMENT" : label}<ArrowRight aria-hidden="true" /></Button>}
    <p className="store-application-note">Already approved your payment? Wait here so you don't pay twice. Your order is confirmed only after Bachs verifies the payment.</p>
  </section>;
}