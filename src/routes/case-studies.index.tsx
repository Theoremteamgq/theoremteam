import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { FinalCtaSection } from "@/components/final-cta-section";
import { caseStudyFilters, filterCaseStudies, type CaseStudyFilter } from "@/components/case-studies-data";
import { createSeoHead } from "@/lib/seo";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const title = "Shopify Case Studies & Ecommerce Results | Theorem Team";
const description = "Explore Theorem Team Shopify case studies covering ecommerce design, landing pages, CRO, retention, app development, and measurable business results.";
export const Route = createFileRoute("/case-studies/")({
  head: () => createSeoHead({
    title,
    description,
    path: "/case-studies",
    webPageType: "CollectionPage",
    breadcrumbs: [{ name: "Home", path: "/" }, { name: "Case Studies", path: "/case-studies" }],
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
          <div className="cs-filter-select">
            <Select value={filter} onValueChange={(value) => {
              const selected = caseStudyFilters.find((item) => item === value);
              if (selected) setFilter(selected);
            }}>
              <SelectTrigger aria-label="Filter case studies" className="cs-filter-trigger">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {caseStudyFilters.map((item) => <SelectItem key={item} value={item}>{item}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div className="cs-filters" role="group" aria-label="Filter case studies">
            {caseStudyFilters.map((f) => (
              <Button key={f} variant="ghost" type="button" aria-pressed={filter === f} className={filter === f ? "is-active" : undefined} onClick={() => setFilter(f)}>{f}</Button>
            ))}
          </div>
          {items.length ? (
            <ul className="cs-grid">
              {items.map((c) => (
                <li key={c.slug}>
                  <Link to="/case-studies/$slug" params={{ slug: c.slug }} className="cs-card" aria-label={`${c.title} — learn more`}>
                        <span className="cs-card-head">
                          <img className="cs-logo" src={c.logo} alt={`${c.name} logo`} width={c.logoWidth} height={c.logoHeight} loading="lazy" decoding="async" />
                          <span className="cs-pill">{c.service}</span>
                        </span>
                        <span className="cs-image"><img src={c.image} alt={c.imageAlt} width={c.imageWidth} height={c.imageHeight} loading="lazy" decoding="async" /></span>
                        <span className="cs-category">{c.category}</span>
                        <span className="cs-title">{c.title}</span>
                        <span className="cs-desc">{c.description}</span>
                        <span className="cs-cta">Learn More <ArrowRight aria-hidden="true" /></span>
                      </Link>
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
      </main>
      <FinalCtaSection />
      <SiteFooter />
    </div>
  );
}
