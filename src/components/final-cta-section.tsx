import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DialogTrigger } from "@/components/ui/dialog";
import { credibilityFigures } from "@/components/final-cta-data";

export function FinalCtaSection() {
  return (
    <section className="final-cta-section" id="get-started" aria-labelledby="final-cta-heading">
      <div className="final-cta-panel">
        <p className="section-eyebrow">GET STARTED</p>
        <h2 className="final-cta-heading" id="final-cta-heading">Ready To Build A Shopify Store That Actually Performs?</h2>
        <p className="final-cta-copy">We’ll look at your store, identify the biggest opportunities, and show you what we’d fix first.</p>
        <DialogTrigger asChild><Button variant="project" className="hero-cta final-cta-button">BUILD WITH US <ArrowRight aria-hidden="true" /></Button></DialogTrigger>
        <p className="final-cta-proof">
          <span>{credibilityFigures.rating}★ Verified</span>
          <span aria-hidden="true"> · </span>
          <span>{credibilityFigures.pagesAudited}+ Pages Audited</span>
          <span aria-hidden="true"> · </span>
          <span>{credibilityFigures.brands}+ brands</span>
        </p>
      </div>
    </section>
  );
}
