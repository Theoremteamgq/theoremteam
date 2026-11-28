import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { caseStudyFilters, filterCaseStudies, type CaseStudyFilter } from "@/components/case-studies-data";

const title = "Shopify Case Studies & Ecommerce Results | Theorem Team";
const description = "Explore Theorem Team Shopify case studies covering ecommerce design, landing pages, CRO, retention, app development, and measurable business results.";
const url = "https://theoremteam.lovable.app/case-studies";

export const Route = createFileRoute("/case-studies")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: url }],
  }),
  component: CaseStudiesPage,
});

function CaseStudiesPage() {
  const [filter, setFilter] = useState<CaseStudyFilter>("ALL");
  const items = filterCaseStudies(filter);
  return (
    <div className="theorem-page">
      <SiteNav />
      <main className="cs-page">
        <header className="cs-hero">
          <p className="about-hero-eyebrow">CASE STUDIES</p>
          <h1>SHOPIFY WORK THAT MOVES THE NUMBERS.</h1>
          <p>Explore the Shopify stores, landing pages, ecommerce systems, and growth work we've built for ambitious brands.</p>
        </header>
        <section className="cs-work" aria-label="Case studies">
          <div className="cs-filters" role="group" aria-label="Filter case studies">
            {caseStudyFilters.map((f) => (
              <button key={f} type="button" aria-pressed={filter === f} className={filter === f ? "is-active" : undefined} onClick={() => setFilter(f)}>{f}</button>
            ))}
          </div>
          {items.length ? (
            <ul className="cs-grid">
              {items.map((c) => (
                <li key={c.slug}>
                  <Dialog>
                    <DialogTrigger asChild>
                      <button type="button" className="cs-card" aria-label={`${c.title} — learn more`}>
                        <span className="cs-card-head">
                          <img className="cs-logo" src={c.logo} alt={c.name} loading="lazy" />
                          <span className="cs-pill">{c.service}</span>
                        </span>
                        <span className="cs-image"><img src={c.image} alt={`${c.name} project`} loading="lazy" /></span>
                        <span className="cs-category">{c.category}</span>
                        <span className="cs-title">{c.title}</span>
                        <span className="cs-desc">{c.description}</span>
                        <span className="cs-cta">Learn More <ArrowRight aria-hidden="true" /></span>
                      </button>
                    </DialogTrigger>
                    <DialogContent className="enquiry-dialog">
                      <DialogTitle>{c.name}</DialogTitle>
                      <DialogDescription>The full case study is coming soon.</DialogDescription>
                    </DialogContent>
                  </Dialog>
                </li>
              ))}
            </ul>
          ) : (
            <div className="cs-empty">
              <h2>MORE WORK COMING SOON.</h2>
              <p>We're adding more projects to this category.</p>
            </div>
          )}
        </section>
        <section className="cs-final" aria-labelledby="cs-final-heading">
          <p className="about-hero-eyebrow">YOUR STORE COULD BE NEXT</p>
          <h2 id="cs-final-heading">LET'S BUILD SOMETHING WORTH SHOWING.</h2>
          <p>Tell us what you're building, what's not working, or where you want to take your ecommerce experience next.</p>
          <div className="cs-final-actions">
            <Link className="cs-btn cs-btn-primary" to="/contact">BUILD WITH US <ArrowRight aria-hidden="true" /></Link>
            <a className="cs-btn cs-btn-outline" href="/#services-heading">START A CRO SPRINT <ArrowRight aria-hidden="true" /></a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
