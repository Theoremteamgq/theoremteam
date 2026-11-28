import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { credibilityFigures } from "@/components/final-cta-data";

export type FinalCtaContent = {
  eyebrow: string;
  heading: string;
  copy: string;
  primaryLabel: string;
  proof?: string;
  secondary?: { label: string; href: string };
};

const defaultContent: FinalCtaContent = {
  eyebrow: "GET STARTED",
  heading: "Ready To Build A Shopify Store That Actually Performs?",
  copy: "We’ll look at your store, identify the biggest opportunities, and show you what we’d fix first.",
  primaryLabel: "BUILD WITH US",
};

export const defaultFinalCtaContent = defaultContent;

export function FinalCtaSection({ content = defaultContent }: { content?: FinalCtaContent } = {}) {
  return (
    <section className="final-cta-section" id="get-started" aria-labelledby="final-cta-heading">
      <div className="final-cta-panel">
        <p className="section-eyebrow">{content.eyebrow}</p>
        <h2 className="final-cta-heading" id="final-cta-heading">{content.heading}</h2>
        <p className="final-cta-copy">{content.copy}</p>
        <div className={`final-cta-actions${content.secondary ? " has-secondary" : ""}`}>
          <Button asChild variant="project" className="hero-cta final-cta-button"><Link to="/build-with-us">{content.primaryLabel} <ArrowRight aria-hidden="true" /></Link></Button>
          {content.secondary && <Button asChild variant="audit" className="hero-cta final-cta-button"><a href={content.secondary.href} target="_blank" rel="noreferrer">{content.secondary.label} <ArrowRight aria-hidden="true" /></a></Button>}
        </div>
        <p className="final-cta-proof">
          {content.proof ?? <>
            <span>{credibilityFigures.rating}★ Verified</span>
            <span aria-hidden="true"> · </span>
            <span>{credibilityFigures.pagesAudited}+ Pages Audited</span>
            <span aria-hidden="true"> · </span>
            <span>{credibilityFigures.brands}+ brands</span>
          </>}
        </p>
      </div>
    </section>
  );
}
