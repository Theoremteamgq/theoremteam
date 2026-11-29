import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export const croHeroLinks = {
  audit: "/free-shopify-audit",
  sprint: "/build-with-us",
} as const;

export function CroHero() {
  return (
    <section className="cro-hero" aria-labelledby="cro-heading">
      <div className="cro-hero-inner">
        <p className="cro-eyebrow"><span aria-hidden="true" />CONVERSION RATE OPTIMIZATION &amp; EXPERIMENTATION</p>
        <h1 id="cro-heading" className="cro-heading">
          <span>TURN MORE OF YOUR TRAFFIC</span>
          <span>INTO CUSTOMERS.</span>
        </h1>
        <p className="cro-description">We find the friction, prioritize the biggest opportunities, and optimize your Shopify store to turn more of the traffic you already have into revenue.</p>
        <div className="cro-actions">
          <Button asChild variant="project" className="cro-button cro-button-primary">
            <Link to={croHeroLinks.audit}>GET YOUR FREE CRO AUDIT <ArrowRight aria-hidden="true" /></Link>
          </Button>
          <Button asChild variant="ghost" className="cro-button cro-button-secondary">
            <Link to={croHeroLinks.sprint}>BOOK A CRO SPRINT <ArrowRight aria-hidden="true" /></Link>
          </Button>
        </div>
        <p className="cro-proof">SHOPIFY CRO <span aria-hidden="true">·</span> DATA-DRIVEN <span aria-hidden="true">·</span> CONVERSION-FOCUSED</p>
      </div>
    </section>
  );
}
