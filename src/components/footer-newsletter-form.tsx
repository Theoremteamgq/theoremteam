import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { useServerFn } from "@tanstack/react-start";
import { newsletterSchema, NEWSLETTER_ERROR } from "@/lib/newsletter";
import { subscribeNewsletter } from "@/lib/newsletter.functions";
import { Button } from "@/components/ui/button";

export function FooterNewsletterForm() {
  const subscribe = useServerFn(subscribeNewsletter);
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");
  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (state !== "idle") return;
    const parsed = newsletterSchema.safeParse({ email, source: "footer" });
    if (!parsed.success) { setError(parsed.error.issues[0]?.message ?? "Enter a valid email address."); return; }
    setError(""); setState("sending");
    try { await subscribe({ data: parsed.data }); setState("done"); }
    catch { setState("idle"); setError(NEWSLETTER_ERROR); }
  }
  if (state === "done") return <div className="footer-signup"><small role="status"><strong>YOU'RE IN.</strong> You’re now on the Conversion Crusaders list.</small></div>;
  return (
    <form className="footer-signup" aria-label="Newsletter signup" onSubmit={onSubmit} noValidate>
      <label className="sr-only" htmlFor="newsletter-email">Enter your email</label>
      <input id="newsletter-email" type="email" placeholder="Enter your email" autoComplete="email" maxLength={255} value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={!!error} aria-describedby={error ? "newsletter-status" : undefined} required />
      <Button type="submit" variant="project" disabled={state === "sending"}>{state === "sending" ? "SUBSCRIBING…" : "SUBSCRIBE"} <ArrowRight aria-hidden="true" /></Button>
      {error && <small id="newsletter-status" role="alert">{error}</small>}
    </form>
  );
}
