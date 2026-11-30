import { useId, useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { useServerFn } from "@tanstack/react-start";
import { newsletterSchema, NEWSLETTER_ERROR } from "@/lib/newsletter";
import { subscribeNewsletter } from "@/lib/newsletter.functions";
import { Button } from "@/components/ui/button";

export function BlogNewsletterCard() {
  const id = useId();
  const subscribe = useServerFn(subscribeNewsletter);
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");
  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    const parsed = newsletterSchema.safeParse({ email, source: "blog-section" });
    if (!parsed.success) { setError(parsed.error.issues[0]?.message ?? "Enter a valid email address."); return; }
    setError(""); setState("sending");
    try { await subscribe({ data: parsed.data }); setState("done"); }
    catch (reason) { setState("idle"); setError(NEWSLETTER_ERROR); }
  }
  return <section className="blog-newsletter-card" aria-labelledby={`${id}-title`}>
    <p className="blog-sidebar-label">THEOREM TEAM NEWSLETTER</p>
    <h2 id={`${id}-title`}>GET NEW INSIGHTS IN YOUR INBOX</h2>
    {state === "done" ? <p className="blog-newsletter-success" role="status"><strong>YOU'RE IN.</strong> You’re now on the Conversion Crusaders list.</p> : <form onSubmit={onSubmit} noValidate>
      <label className="sr-only" htmlFor={id}>Your email address</label>
      <input id={id} type="email" autoComplete="email" placeholder="Your email address" value={email} onChange={(event) => setEmail(event.target.value)} aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined} maxLength={255} required />
      <Button type="submit" variant="project" disabled={state === "sending"}>{state === "sending" ? "SUBSCRIBING…" : "SUBSCRIBE"} <ArrowRight aria-hidden="true" /></Button>
    </form>}
    {error && <p className="blog-newsletter-error" id={`${id}-error`} role="alert">{error}</p>}
  </section>;
}
