import { useRef, useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { consultationSchema, consultationSteps, emptyConsultation, meetingUrl, type ConsultationDraft } from "@/lib/consultation";
import { submitConsultation } from "@/lib/consultation.functions";

export function ConsultationForm() {
  const [answers, setAnswers] = useState<ConsultationDraft>(emptyConsultation);
  const [step, setStep] = useState(0);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const submissionId = useRef<string | null>(null);
  const save = useServerFn(submitConsultation);
  const currentQuestions = consultationSteps[step] ?? [];
  const finalStep = step === consultationSteps.length - 1;
  function move(next: number) { setError(""); setStep(next); }
  async function proceed(event: FormEvent) {
    event.preventDefault();
    if (saving) return;
    for (const question of currentQuestions) {
      const result = consultationSchema.shape[question.key].safeParse(answers[question.key]);
      if (!result.success) { setError(result.error.issues[0]?.message ?? "Please check your answer."); return; }
    }
    if (!finalStep) {
      move(step + 1);
      return;
    }
    const result = consultationSchema.safeParse(answers);
    if (!result.success) { setError("Please check your answers before submitting."); return; }
    setSaving(true); setError("");
    try {
      submissionId.current ??= crypto.randomUUID();
      await save({ data: { ...result.data, submission_id: submissionId.current } });
      setSaved(true);
    } catch { setError("Your answers could not be emailed. Please try again, or email Remilekun."); }
    finally { setSaving(false); }
  }
  if (saved) return (
    <div className="consultation-booking" aria-live="polite">
      <p className="section-eyebrow"><Check size={14} aria-hidden="true" /> LAST STEP</p>
      <h2>Book Your Free Discovery Call.</h2>
      <p className="consultation-copy">Your answers are in. Now choose a time that works for you.</p>
      <div className="consultation-calendar"><iframe title="Book a discovery call with Remilekun" src={`${meetingUrl}?embed=true`} /></div>
      <p className="consultation-small">Your time zone is detected automatically. Once you've completed the questions, choose a time that works for you.</p>
      <p className="consultation-small">Can't find a suitable time? <a href="mailto:remilekun@theoremteam.net">Email remilekun@theoremteam.net <ArrowRight size={14} aria-hidden="true" /></a></p>
    </div>
  );
  return (
    <div className="consultation-qualification">
      <p className="section-eyebrow">BEFORE THE CALL</p>
      <h2>Tell Us About Your Project.</h2>
      <p className="consultation-copy">A few quick questions help us understand your store and make the conversation more useful.</p>
      <form className="consultation-form" onSubmit={proceed} noValidate>
        <div className="consultation-progress" aria-label={`Step ${step + 1} of 2`}>
          <span>{String(step + 1).padStart(2, "0")} / 02 — {finalStep ? "YOUR PROJECT" : "YOUR BUSINESS"}</span>
          <div className="consultation-progress-dots" aria-hidden="true">{consultationSteps.map((_, index) => <i className={index <= step ? "is-filled" : ""} key={index} />)}</div>
        </div>
        <div className="consultation-fields">{currentQuestions.map(question => <div className="consultation-question" key={question.key}>
          <label htmlFor={`consultation-${question.key}`}>{question.label}</label>
          {question.optional && <p className="consultation-small">Optional</p>}
          {question.kind === "options" ? <select id={`consultation-${question.key}`} value={answers[question.key]} onChange={event => { setAnswers({ ...answers, [question.key]: event.target.value }); setError(""); }}><option value="">Select an option</option>{question.options?.map(option => <option key={option} value={option}>{option}</option>)}</select> : question.kind === "textarea" ? <textarea id={`consultation-${question.key}`} value={answers[question.key]} maxLength={3000} rows={3} onChange={event => setAnswers({ ...answers, [question.key]: event.target.value })} /> : <input id={`consultation-${question.key}`} type={question.kind} value={answers[question.key]} maxLength={question.key === "website" ? 2048 : question.key === "email" ? 255 : question.key === "company" ? 150 : 100} autoComplete={question.key === "name" ? "name" : question.key === "email" ? "email" : question.key === "company" ? "organization" : "url"} placeholder={question.kind === "url" ? "https://yourstore.com" : undefined} onChange={event => setAnswers({ ...answers, [question.key]: event.target.value })} />}
        </div>)}</div>
        {error && <p id="consultation-error" role="alert" className="consultation-error">{error}</p>}
        <div className="consultation-actions">
          <Button type="button" variant="ghost" size="icon" aria-label="Previous step" title="Previous step" disabled={step === 0 || saving} onClick={() => move(step - 1)}><ArrowLeft /></Button>
          <Button type="submit" variant="project" disabled={saving}>{saving ? "SENDING…" : finalStep ? "SUBMIT & BOOK" : "CONTINUE"}<ArrowRight aria-hidden="true" /></Button>
        </div>
        {finalStep && <p className="consultation-small consultation-privacy">Your answers help us prepare for your call. <Link to="/privacy-policy">Privacy Policy</Link></p>}
      </form>
    </div>
  );
}