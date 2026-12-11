import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { auditFocus, auditRevenue, auditSchema, auditTraffic, emptyAudit, type AuditDraft } from "@/lib/free-audit";
import { submitFreeAudit } from "@/lib/free-audit.functions";

type TextKey = Exclude<keyof AuditDraft, "help_with">;
export function FreeAuditForm() {
  const [answers, setAnswers] = useState<AuditDraft>(emptyAudit);
  const [errors, setErrors] = useState<Partial<Record<keyof AuditDraft, string>>>({});
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const submissionId = useRef<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const save = useServerFn(submitFreeAudit);
  function update(key: TextKey, value: string) {
    submissionId.current = null;
    setAnswers(current => ({ ...current, [key]: value }));
    setErrors(current => ({ ...current, [key]: "" })); setError("");
  }
  async function submit(event: FormEvent) {
    event.preventDefault(); if (saving) return;
    const result = auditSchema.safeParse({ ...answers, consent: true });
    if (!result.success) {
      const nextErrors: Partial<Record<keyof AuditDraft, string>> = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0] as keyof AuditDraft;
        nextErrors[key] = issue.message;
      }
      setErrors(nextErrors);
      requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
      return;
    }
    setSaving(true); setError("");
    try {
      submissionId.current ??= crypto.randomUUID();
      await save({ data: { ...result.data, id: submissionId.current } });
      setSaved(true);
      requestAnimationFrame(() => { successRef.current?.focus(); successRef.current?.scrollIntoView({ block: "center" }); });
    } catch { setError("Your audit request could not be emailed. Please try again; your answers are still here."); }
    finally { setSaving(false); }
  }
  function field(key: TextKey, label: string, kind: "text" | "email" | "tel" | "url" | "textarea" = "text", required = false, placeholder?: string) {
    const id = `audit-${key}`;
    const shared = { id, value: answers[key], onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => update(key, event.target.value), required, "aria-invalid": Boolean(errors[key]), "aria-describedby": errors[key] ? `${id}-error` : undefined, maxLength: kind === "textarea" ? 3000 : kind === "url" ? 2048 : key === "email" ? 255 : key === "phone" ? 40 : key === "name" ? 100 : 150 };
    return <div className={kind === "textarea" ? "audit-field is-wide" : "audit-field"}>
      <label htmlFor={id}>{label}{required ? " *" : ""}</label>
      {kind === "textarea" ? <textarea {...shared} rows={3} placeholder={placeholder} /> : <input {...shared} type={kind} placeholder={placeholder ?? (kind === "url" ? "https://yourstore.com" : undefined)} autoComplete={key === "name" ? "name" : key === "email" ? "email" : key === "phone" ? "tel" : key === "brand_name" ? "organization" : "url"} />}
      {errors[key] && <p id={`${id}-error`} className="audit-error">{errors[key]}</p>}
    </div>;
  }
  function select(key: "traffic" | "revenue", label: string, options: readonly string[]) {
    return <div className="audit-field"><label htmlFor={`audit-${key}`}>{label}</label><select id={`audit-${key}`} value={answers[key]} onChange={event => update(key, event.target.value)}><option value="">Select an option</option>{options.map(option => <option key={option}>{option}</option>)}</select></div>;
  }
  if (saved) return <div className="audit-success" ref={successRef} tabIndex={-1} role="status">
    <span className="audit-success-mark"><Check aria-hidden="true" /></span>
    <h2>AUDIT REQUEST RECEIVED.</h2>
    <p>We've got your store. We'll review your information and get back to you with the next step.</p>
    <Button asChild variant="project"><Link to="/">BACK TO THEOREM TEAM<ArrowRight aria-hidden="true" /></Link></Button>
  </div>;
  return <form className="audit-form" ref={formRef} onSubmit={submit} noValidate>
    <header className="audit-form-header"><h2>TELL US ABOUT YOUR STORE.</h2><p>Answer a few questions so we can focus the audit on the areas that matter most to your business.</p></header>
    <fieldset className="audit-fieldset"><legend><span>01</span>YOUR DETAILS</legend><div className="audit-fields">{field("name", "Full Name", "text", true)}{field("email", "Email Address", "email", true)}{field("phone", "WhatsApp / Phone", "tel")}</div></fieldset>
    <fieldset className="audit-fieldset"><legend><span>02</span>YOUR STORE</legend><div className="audit-fields">{field("shopify_url", "Shopify Store URL", "url", true)}{field("brand_name", "Brand Name", "text", true)}{field("sells", "What do you sell?", "textarea", true)}{select("traffic", "Monthly traffic", auditTraffic)}{select("revenue", "Approximate monthly revenue", auditRevenue)}</div></fieldset>
    <fieldset className="audit-fieldset"><legend><span>03</span>WHAT DO YOU NEED HELP WITH?</legend><div className="audit-focus-options">{auditFocus.map(option => <label className="audit-focus-option" key={option}><input type="checkbox" checked={answers.help_with.includes(option)} onChange={event => {
      submissionId.current = null;
      setAnswers(current => ({ ...current, help_with: event.target.checked ? [...current.help_with, option] : current.help_with.filter(value => value !== option) }));
    }} /><span>{option}</span></label>)}</div></fieldset>
    <fieldset className="audit-fieldset"><legend><span>04</span>YOUR BIGGEST PROBLEM</legend>{field("biggest_problem", "What's the biggest thing you feel is holding your store back right now?", "textarea", false, "Example: We're getting traffic but not enough people are buying...")}</fieldset>
    <fieldset className="audit-fieldset"><legend><span>05</span>FINAL QUESTION</legend>{field("valuable_outcome", "What would make this audit valuable to you?", "textarea")}</fieldset>
    {error && <p className="audit-error" role="alert">{error}</p>}
    <Button type="submit" variant="project" className="audit-submit" disabled={saving}>{saving ? "SENDING YOUR REQUEST…" : "REQUEST MY FREE AUDIT"}<ArrowRight aria-hidden="true" /></Button>
    <p className="audit-consent">By submitting this form, you agree to be contacted about your audit and potential Shopify services.</p>
  </form>;
}