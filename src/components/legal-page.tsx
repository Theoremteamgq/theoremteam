import { useEffect, useMemo, useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { parseLegal } from "@/lib/legal";

export function LegalPage({ title, intro, source }: { title: string; intro: string; source: string }) {
  const sections = useMemo(() => parseLegal(source), [source]);
  const [active, setActive] = useState(sections[0]?.id);
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => { const v = entries.filter(e => e.isIntersecting); if (v[0]) setActive(v[0].target.id); },
      { rootMargin: "-20% 0px -70% 0px" },
    );
    sections.forEach(s => { const el = document.getElementById(s.id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, [sections]);
  return (
    <Dialog>
      <div className="theorem-page">
        <SiteNav />
        <main className="legal-page">
          <header className="legal-header">
            <p className="about-hero-eyebrow">THEOREM TEAM</p>
            <h1>{title}</h1>
            <p className="legal-intro">{intro}</p>
            <p className="legal-meta">Effective Date: 28 November 2026</p>
            <p className="legal-notice">Please read this document carefully before using our website or engaging our services.</p>
          </header>
          <div className="legal-layout">
            <nav className="legal-toc" aria-label="On this page">
              <p>ON THIS PAGE</p>
              <ol>{sections.map(s => (
                <li key={s.id}><a href={`#${s.id}`} aria-current={active === s.id ? "true" : undefined}>{s.title}</a></li>
              ))}</ol>
            </nav>
            <article className="legal-doc">
              {sections.map(s => (
                <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`}>
                  <h2 id={`${s.id}-h`}>{s.title}</h2>
                  {s.blocks.map((b, i) =>
                    b.type === "h3" ? <h3 key={i}>{b.text}</h3>
                    : b.type === "ul" ? <ul key={i}>{b.items.map((it, j) => <li key={j}>{it}</li>)}</ul>
                    : b.strong ? <p key={i}><strong>{b.text.includes("@") ? <a href={`mailto:${b.text.replace(/^Email:\s*/, "")}`}>{b.text}</a> : b.text}</strong></p>
                    : <p key={i}>{b.text}</p>)}
                </section>
              ))}
            </article>
          </div>
        </main>
        <SiteFooter />
      </div>
      <DialogContent className="enquiry-dialog">
        <DialogTitle>Let’s build something great.</DialogTitle>
        <DialogDescription>New project enquiries are coming soon.</DialogDescription>
      </DialogContent>
    </Dialog>
  );
}
