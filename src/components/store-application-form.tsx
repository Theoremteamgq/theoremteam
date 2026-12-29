import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { formatPrebuiltPrice, type PrebuiltPackage } from "./prebuilt-store-data";
import { applicationBaseSchema, applicationFields, applicationSchema, countryCodes, emptyApplication, type ApplicationDraft, type ApplicationField, type ApplicationSubmission } from "@/lib/store-application";
import { storeApplicationCheckout, submitStoreApplication } from "@/lib/store-application.functions";
import { hostedCheckoutOrigin } from "@/lib/hosted-checkout";
import { BachsPayment } from "./bachs-payment";

const draftKey = "theorem-store-application";
const orderKey = "theorem-store-order";
const steps = ["ABOUT YOU", "YOUR BRAND", "YOUR STORE", "REVIEW"];
const countries = countryCodes.map(code => ({ code, name: new Intl.DisplayNames(["en"], { type: "region" }).of(code) ?? code })).sort((a, b) => a.name.localeCompare(b.name));
type PendingSubmission = ApplicationSubmission & { proof: string; checkoutId?: string; attempt: number };

export function StoreApplicationForm({ selectedPackage, niche }: { selectedPackage: PrebuiltPackage; niche: string }) {
  const [open, setOpen] = useState(false);
  const [answers, setAnswers] = useState<ApplicationDraft>({ ...emptyApplication, niche });
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<Partial<Record<keyof ApplicationDraft, string>>>({});
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [draftLoaded, setDraftLoaded] = useState(false);
  const [exitPrompt, setExitPrompt] = useState(false);
  const [payment, setPayment] = useState<{ clientSecret: string; scriptUrl: string; checkoutId: string } | null>(null);
  const applicationId = useRef<string | null>(null);
  const submission = useRef<PendingSubmission | null>(null);
  const scrollArea = useRef<HTMLDivElement>(null);
  const save = useServerFn(submitStoreApplication);
  const checkout = useServerFn(storeApplicationCheckout);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(draftKey);
      if (raw) {
        const parsed: unknown = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          const restored = { ...emptyApplication };
          for (const key of Object.keys(emptyApplication) as (keyof ApplicationDraft)[]) {
            if (key === "confirmed") continue;
            const value = (parsed as Record<string, unknown>)[key];
            if (typeof value === "string" && value.length <= 3000) restored[key] = value;
          }
          setAnswers(restored);
        }
      }
    } catch { /* Storage is optional; the form still works without it. */ }
    setDraftLoaded(true);
  }, []);
  useEffect(() => {
    if (!draftLoaded || saved) return;
    try { sessionStorage.setItem(draftKey, JSON.stringify({ ...answers, confirmed: false })); } catch { /* Private browsing can disable storage. */ }
  }, [answers, draftLoaded, saved]);
  useEffect(() => {
    // Returning from a cancelled Bachs checkout: reopen the saved order so the customer can retry safely.
    try {
      if (new URLSearchParams(window.location.search).get("checkout") !== "cancelled") return;
      const stored = JSON.parse(sessionStorage.getItem(orderKey) ?? "null") as Partial<PendingSubmission> | null;
      if (!stored?.id || !stored.proof || !stored.attempt || stored.package_id !== selectedPackage.id || !stored.answers) return;
      applicationId.current = stored.id;
      submission.current = stored as PendingSubmission;
      setAnswers({ ...emptyApplication, ...stored.answers, confirmed: true });
      setSaved(true); setOpen(true);
      setError("Payment was cancelled. No payment was taken. You can try again.");
    } catch { /* Storage is optional. */ }
  }, [selectedPackage.id]);
  useEffect(() => { scrollArea.current?.scrollTo({ top: 0 }); }, [step, saved]);
  useEffect(() => {
    if (!open || saved) return;
    const warn = (event: BeforeUnloadEvent) => { event.preventDefault(); event.returnValue = ""; };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [open, saved]);

  const fields = (applicationFields[step] ?? []).filter(field => field.key !== "shopify_url" || answers.has_shopify === "Yes");
  function update(key: ApplicationField, value: string) {
    applicationId.current = null;
    submission.current = null;
    setAnswers(current => ({ ...current, [key]: value, ...(key === "has_shopify" && value !== "Yes" ? { shopify_url: "" } : {}) }));
    setErrors(current => ({ ...current, [key]: "" })); setError("");
  }
  function edit() { applicationId.current = null; submission.current = null; setSaved(false); setStep(0); setError(""); setAnswers(current => ({ ...current, confirmed: false })); }
  async function proceed(event: FormEvent) {
    event.preventDefault();
    if (saving) return;
    const nextErrors: Partial<Record<keyof ApplicationDraft, string>> = {};
    if (step < 3) {
      for (const field of fields) {
        const result = applicationBaseSchema.shape[field.key].safeParse(answers[field.key]);
        if (!result.success) nextErrors[field.key] = result.error.issues[0]?.message ?? "Check this answer.";
      }
      if (step === 2 && answers.has_shopify === "Yes" && !answers.shopify_url) nextErrors.shopify_url = "Enter your Shopify store URL.";
    } else {
      const result = applicationSchema.safeParse(answers);
      if (!result.success) for (const issue of result.error.issues) {
        const key = issue.path[0] as keyof ApplicationDraft;
        nextErrors[key] = issue.message;
      }
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      requestAnimationFrame(() => scrollArea.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
      return;
    }
    if (step < 3) { setStep(step + 1); return; }
    const result = applicationSchema.safeParse(answers);
    if (!result.success) return;
    setSaving(true); setError("");
    try {
      applicationId.current ??= crypto.randomUUID();
      const application = { id: applicationId.current, package_id: selectedPackage.id, answers: result.data };
      const response = await save({ data: application });
      submission.current = { ...application, proof: response.proof, attempt: 1 };
      setSaved(true);
      try { sessionStorage.setItem(orderKey, JSON.stringify(submission.current)); } catch { /* Retry after cancel needs tab storage. */ }
      try { sessionStorage.removeItem(draftKey); } catch { /* No storage required. */ }
    } catch { setError("Your application could not be emailed. Please try again. Checkout remains locked until it is sent."); }
    finally { setSaving(false); }
  }
  async function proceedCheckout() {
    if (!saved || !submission.current) { setError("Complete your store application first."); return; }
    setSaving(true); setError("");
    try {
      const current = submission.current;
      const result = await checkout({ data: { ...current, ...(current.checkoutId ? { checkout_id: current.checkoutId } : {}) } });
      if (result.clientSecret && result.scriptUrl && result.checkoutId) {
        submission.current = { ...current, checkoutId: result.checkoutId, attempt: result.attempt ?? current.attempt };
        try { sessionStorage.setItem(orderKey, JSON.stringify(submission.current)); } catch { /* Checkout still works without tab storage. */ }
        setPayment({ clientSecret: result.clientSecret, scriptUrl: result.scriptUrl, checkoutId: result.checkoutId });
        return;
      }
      if (result.url && result.checkoutId) {
        submission.current = { ...current, checkoutId: result.checkoutId, attempt: result.attempt ?? current.attempt };
        try { sessionStorage.setItem(orderKey, JSON.stringify(submission.current)); } catch { /* Checkout still works without tab storage. */ }
        window.location.assign(result.url); return;
      }
      if (result.paidCheckoutId) { window.location.assign(`${hostedCheckoutOrigin}/pre-built-store/order?checkout_id=${encodeURIComponent(result.paidCheckoutId)}`); return; }
      if (result.error === "application") { setError("Complete your store application first."); setSaved(false); setStep(0); return; }
      setError("We couldn't start your payment. Please try again.");
    } catch { setError("We couldn't start your payment. Please try again."); }
    finally { setSaving(false); }
  }
  const summary = <dl className="store-application-summary">{applicationFields.flat().filter(field => answers[field.key] && (field.key !== "shopify_url" || answers.has_shopify === "Yes")).map(field => <div key={field.key}><dt>{field.label}</dt><dd>{field.key === "country" ? countries.find(c => c.code === answers.country)?.name : answers[field.key]}</dd></div>)}</dl>;
  return (
    <Dialog open={open} onOpenChange={value => {
      if (saving) return;
      if (!value && !saved) { setExitPrompt(true); scrollArea.current?.scrollTo({ top: 0 }); return; }
      setOpen(value); setExitPrompt(false); if (value) setError(""); else setPayment(null);
    }}>
      <DialogTrigger asChild><Button type="button" variant="project" className="prebuilt-buy-button" onClick={() => { if (!saved) setAnswers(current => ({ ...current, niche: current.niche || niche })); }}>GET YOUR STORE<ArrowRight aria-hidden="true" /></Button></DialogTrigger>
      <DialogContent className="store-application-dialog" onInteractOutside={event => event.preventDefault()}>
        <div className="store-application-scroll" ref={scrollArea}>
          <p className="prebuilt-eyebrow">{saved ? "YOUR ORDER" : "STORE APPLICATION"}</p>
          <DialogTitle>{payment ? "Complete Your Order." : saved ? "Your Store." : step === 3 ? "You're Almost There." : "Tell Us About Your Store."}</DialogTitle>
          <DialogDescription>{payment ? "Your application has been emailed. Complete your payment securely with Bachs below." : saved ? "Your application has been emailed to our team. Review your information before checkout." : "Before you checkout, tell us a little about your business so we can understand what you're building and make sure the store is the right fit."}</DialogDescription>
          <div className="store-application-order"><div><span>Store Package</span><strong>{selectedPackage.name}</strong></div><div><span>Store Price</span><strong>{formatPrebuiltPrice(selectedPackage.price)} USD</strong></div></div>
          {!saved && <ol className="store-application-progress" aria-label={`Step ${step + 1} of 4`}>{steps.map((label, index) => <li key={label} aria-current={index === step ? "step" : undefined} className={index <= step ? "is-active" : ""}><span>{index < step ? <Check aria-hidden="true" /> : String(index + 1).padStart(2, "0")}</span>{label}</li>)}</ol>}
          {exitPrompt ? <div role="alert">
            <h3>Complete your store application first.</h3>
            <p className="store-application-note">Your progress is kept in this tab. Checkout stays locked until your application is complete.</p>
            <div className="store-application-actions"><Button type="button" variant="outline" onClick={() => { setExitPrompt(false); setOpen(false); }}>LEAVE FOR NOW</Button><Button type="button" variant="project" onClick={() => setExitPrompt(false)}>COMPLETE APPLICATION<ArrowRight aria-hidden="true" /></Button></div>
          </div> : payment ? <BachsPayment {...payment} /> : saved ? <>
            {summary}
            {error && <p role="status" className="store-application-error">{error}</p>}
            <div className="store-application-actions"><Button type="button" variant="outline" onClick={edit} disabled={saving}><ArrowLeft aria-hidden="true" />EDIT INFORMATION</Button><Button type="button" variant="project" onClick={proceedCheckout} disabled={saving}>CONTINUE TO CHECKOUT<ArrowRight aria-hidden="true" /></Button></div>
            <p className="store-application-note">Pay securely here with Bachs. Your order is confirmed only once Bachs confirms payment.</p>
          </> : <form onSubmit={proceed} noValidate>
            {step < 3 ? <div className="store-application-fields" key={step}>{fields.map(field => {
              const id = `store-application-${field.key}`;
              const shared = { id, value: answers[field.key], onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => update(field.key, event.target.value), "aria-invalid": Boolean(errors[field.key]), "aria-describedby": errors[field.key] ? `${id}-error` : undefined, required: field.required };
              return <div className={field.kind === "textarea" ? "store-application-field is-wide" : "store-application-field"} key={field.key}>
                {field.key === "design" && <h3>Your Vision</h3>}
                <label htmlFor={id}>{field.label}{field.required ? " *" : ""}</label>
                {field.options || field.kind === "country" ? <select {...shared}><option value="">Select {field.kind === "country" ? "your country" : "an option"}</option>{field.kind === "country" ? countries.map(c => <option value={c.code} key={c.code}>{c.name}</option>) : field.options?.map(option => <option key={option}>{option}</option>)}</select> : field.kind === "textarea" ? <textarea {...shared} rows={3} maxLength={3000} placeholder={field.placeholder} /> : <input {...shared} type={field.kind ?? "text"} min={field.kind === "number" ? 0 : undefined} max={field.kind === "number" ? 100000 : undefined} step={field.kind === "number" ? 1 : undefined} maxLength={field.kind === "url" ? 2048 : field.key === "email" ? 255 : field.key === "whatsapp" ? 40 : 150} placeholder={field.placeholder ?? (field.kind === "url" ? "https://…" : undefined)} autoComplete={field.key === "name" ? "name" : field.key === "email" ? "email" : field.key === "whatsapp" ? "tel" : "off"} />}
                {errors[field.key] && <p id={`${id}-error`} className="store-application-error">{errors[field.key]}</p>}
              </div>;
            })}</div> : <>
              {summary}
              <label className="store-application-confirmation"><input type="checkbox" checked={answers.confirmed} aria-invalid={Boolean(errors.confirmed)} onChange={event => { submission.current = null; setAnswers(current => ({ ...current, confirmed: event.target.checked })); setErrors({}); }} />I confirm that the information I've provided is accurate and I understand that submitting this form does not guarantee acceptance of the project.</label>
              {errors.confirmed && <p role="alert" className="store-application-error">{errors.confirmed}</p>}
            </>}
            {error && <p role="alert" className="store-application-error">{error}</p>}
            <div className="store-application-actions"><Button type="button" variant="outline" size="icon" title="Previous step" aria-label="Previous application step" disabled={step === 0 || saving} onClick={() => { setStep(step - 1); setErrors({}); setError(""); }}><ArrowLeft /></Button><Button type="submit" variant="project" disabled={saving}>{saving ? "SENDING…" : step === 3 ? "CONTINUE TO REVIEW" : "CONTINUE"}<ArrowRight aria-hidden="true" /></Button></div>
            <p className="store-application-note">We use your answers to understand what you're building before we prepare your store.</p>
          </form>}
        </div>
      </DialogContent>
    </Dialog>
  );
}