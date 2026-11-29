import { useState, type FormEvent } from "react";
import { ArrowRight, Linkedin } from "lucide-react";
import { useServerFn } from "@tanstack/react-start";
import founderPortrait from "@/assets/remilekun-editorial-halftone.png.asset.json";
import { socialProfiles } from "./social-profiles-data";
import { newsletterSchema } from "@/lib/newsletter";
import { subscribeNewsletter } from "@/lib/newsletter.functions";
import { Button } from "@/components/ui/button";

const XMark = () => <svg viewBox="0 0 24 24" aria-hidden="true" width="15" height="15"><path fill="currentColor" d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.77L17.75 3Zm-1.08 16.17h1.7L7.4 4.74H5.58l11.09 14.43Z" /></svg>;

export function BlogHero() {
  const subscribe = useServerFn(subscribeNewsletter);
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");
  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const parsed = newsletterSchema.safeParse({ email });
    if (!parsed.success) { setError(parsed.error.issues[0]?.message ?? "Enter a valid email address."); return; }
    setError(""); setState("sending");
    try { await subscribe({ data: parsed.data }); setState("done"); }
    catch (err) { setState("idle"); setError(err instanceof Error ? err.message : "Please try again."); }
  }
  return (
    <section className="blog-hero" aria-labelledby="blog-hero-heading">
      <div className="blog-hero-copy">
        <p className="section-eyebrow">THEOREM TEAM BLOG</p>
        <h1 id="blog-hero-heading">Ideas For Building<br />Better <em>Ecommerce.</em></h1>
        <p className="blog-hero-intro">Practical insights on Shopify, CRO, retention, AI ecommerce, and the systems behind high-performing online stores.</p>
        <hr />
        <form className="blog-signup" aria-label="Blog newsletter signup" onSubmit={onSubmit} noValidate>
          <label htmlFor="blog-email" className="blog-signup-label">GET NEW INSIGHTS IN YOUR INBOX <ArrowRight aria-hidden="true" /></label>
          {state === "done" ? <p className="blog-signup-done" role="status">You're subscribed. New insights will land in your inbox.</p> : (
            <div className="blog-signup-row">
              <input id="blog-email" type="email" autoComplete="email" placeholder="Your email address" value={email} onChange={e => setEmail(e.target.value)} aria-invalid={!!error} aria-describedby={error ? "blog-email-error" : undefined} maxLength={255} required />
              <Button type="submit" variant="project" disabled={state === "sending"}>{state === "sending" ? "SUBSCRIBING…" : "SUBSCRIBE"} <ArrowRight aria-hidden="true" /></Button>
            </div>
          )}
          {error && <p className="blog-signup-error" id="blog-email-error" role="alert">{error}</p>}
          <p className="blog-signup-note">Join ecommerce founders, operators, and teams building better online stores.</p>
        </form>
      </div>
      <aside className="blog-founder" aria-label="About the author">
        <div className="blog-founder-photo"><img src={founderPortrait.url} alt="Remilekun Adeagbo" width={260} height={260} /></div>
        <h2>Remilekun Adeagbo</h2>
        <p className="blog-founder-role">Founder &amp; Team Lead, Theorem Team</p>
        <ul className="blog-founder-tags" aria-label="Areas of expertise"><li>SHOPIFY</li><li>CRO</li><li>ECOMMERCE</li></ul>
        <hr />
        <div className="blog-founder-social">
          <a href={socialProfiles.LinkedIn} target="_blank" rel="noopener noreferrer"><Linkedin aria-hidden="true" /> LinkedIn <ArrowRight aria-hidden="true" /></a>
          <a href={socialProfiles.X} target="_blank" rel="noopener noreferrer"><XMark /> X <ArrowRight aria-hidden="true" /></a>
        </div>
      </aside>
    </section>
  );
}
