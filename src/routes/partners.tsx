import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { Button } from "@/components/ui/button";
import { officialPartners, toolkitTools } from "@/components/partners-data";

const title = "Shopify Partners & Ecommerce Technology | Theorem Team";
const description = "Explore the ecommerce, Shopify, design, marketing, analytics, and AI platforms Theorem Team works with to build better digital experiences.";
const url = "https://theoremteam.lovable.app/partners";

export const Route = createFileRoute("/partners")({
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
  component: PartnersPage,
});

function PartnersPage() {
  return (
    <div className="theorem-page">
      <SiteNav />
      <main className="partners-page">
        <header className="partners-hero">
          <p className="about-hero-eyebrow">PARTNERS &amp; TECHNOLOGY</p>
          <h1>THE PLATFORMS BEHIND THE WORK.</h1>
          <p className="partners-hero-copy">We work across Shopify, ecommerce, design, marketing, analytics, and AI platforms to build better digital experiences for ambitious brands.</p>
        </header>

        <section className="partners-section" aria-labelledby="official-partners-heading">
          <div className="partners-section-heading">
            <p className="about-hero-eyebrow">OFFICIAL PARTNERS</p>
            <h2 id="official-partners-heading">PLATFORMS WE BUILD WITH.</h2>
            <p>Our official partner relationships connect us with the platforms we use to design, build, optimize, and grow ecommerce experiences.</p>
          </div>
          <ul className="partner-grid">
            {officialPartners.map((partner) => (
              <li key={partner.id}>
                <article className={`partner-card partner-card-${partner.id}`}>
                  <div className="partner-card-visual">
                    <img className="partner-card-logo" src={partner.logo} alt={`${partner.name} logo`} loading="lazy" decoding="async" />
                  </div>
                  <div className="partner-card-body">
                    <p className="partner-category">{partner.category}</p>
                    <h3>{partner.name}</h3>
                    <p className="partner-description">{partner.description}</p>
                    <a className="partner-link" href={partner.href} target="_blank" rel="noreferrer" aria-label={`Visit ${partner.name} (opens in a new tab)`}>
                      Visit {partner.name} <ArrowRight aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </section>

        <section className="toolkit-section" aria-labelledby="toolkit-heading">
          <div className="partners-section-heading">
            <p className="about-hero-eyebrow">OUR TOOLKIT</p>
            <h2 id="toolkit-heading">MORE TOOLS WE USE TO BUILD.</h2>
            <p>Not every platform we use is a formal partner. These are tools that support our work across design, AI, analytics, advertising, research, and ecommerce operations.</p>
          </div>
          <ul className="toolkit-grid">
            {toolkitTools.map((tool) => (
              <li className="toolkit-card" key={tool.id}>
                <div className={`toolkit-logo-wrap toolkit-logo-${tool.id}`}>
                  <img src={tool.logo} alt="" loading="lazy" decoding="async" />
                </div>
                <div className="toolkit-card-copy">
                  <h3>{tool.name}</h3>
                  <p>{tool.category}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="final-cta-section partners-final" aria-labelledby="partners-final-heading">
          <div className="final-cta-panel">
            <p className="section-eyebrow">THE RIGHT STACK. THE RIGHT STRATEGY.</p>
            <h2 className="final-cta-heading" id="partners-final-heading">LET&apos;S BUILD SOMETHING BETTER.</h2>
            <p className="final-cta-copy">The technology matters. What matters more is knowing how to use it to create a better ecommerce experience.</p>
            <Button asChild variant="project" className="hero-cta final-cta-button">
              <Link to="/contact">BUILD WITH US <ArrowRight aria-hidden="true" /></Link>
            </Button>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
