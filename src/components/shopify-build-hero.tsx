import { Fragment } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import shopifyMark from "@/assets/shopify.svg.asset.json";

export type ServiceHeroContent = {
  eyebrow: string;
  heading: readonly string[];
  copy: string;
  primaryLabel: string;
  secondaryLabel?: string;
  proof: string;
  visual?: { src: string; alt: string; caption: string; caseStudySlug: string };
};

const defaultContent: ServiceHeroContent = {
  eyebrow: "SHOPIFY ECOMMERCE DEVELOPMENT",
  heading: ["THE SHOPIFY AGENCY", "THAT BUILDS TO SELL."],
  copy: "We design and build Shopify stores, landing pages, and custom features around your brand, your customers, and your growth goals. Fast, clean builds made to perform.",
  primaryLabel: "BUILD YOUR SHOPIFY STORE",
  proof: "SHOPIFY-FIRST · STRATEGY-LED · BUILT FOR GROWTH",
};

export function ShopifyBuildHero({ content = defaultContent }: { content?: ServiceHeroContent } = {}) {
  return (
    <section className={`sb-hero${content.visual ? " sb-hero-with-project" : ""}`} aria-labelledby="sb-hero-heading">
      <p className="sb-pill">
        <img src={shopifyMark.url} alt="" width={18} height={18} />
        <span className="sb-pill-brand">SHOPIFY</span>
        <span className="sb-pill-divider" aria-hidden="true" />
        <span>PARTNER AGENCY <span aria-hidden="true">→</span></span>
      </p>
      <p className="sb-eyebrow">{content.eyebrow}</p>
      <h1 id="sb-hero-heading" className="sb-heading">
        {content.heading.map((line, index) => <Fragment key={line}>{index > 0 && <br />}{line}</Fragment>)}
      </h1>
      <p className="sb-copy">{content.copy}</p>
      <div className="sb-actions">
        <Link to="/build-with-us" className="sb-cta">{content.primaryLabel} <ArrowRight aria-hidden="true" size={18} className="sb-cta-arrow" /></Link>
        {content.secondaryLabel && <Link to="/free-shopify-audit" className="sb-cta sb-cta-secondary">{content.secondaryLabel}</Link>}
      </div>
      <p className="sb-proof">{content.proof}</p>
      {content.visual && (
        <Link to="/case-studies/$slug" params={{ slug: content.visual.caseStudySlug }} className="sb-hero-project" aria-label={`View ${content.visual.caption} case study`}>
          <span className="sb-hero-browser"><img src={content.visual.src} alt={content.visual.alt} loading="eager" decoding="async" /></span>
          <span className="sb-hero-project-caption">{content.visual.caption}<ArrowRight aria-hidden="true" size={17} /></span>
        </Link>
      )}
    </section>
  );
}
