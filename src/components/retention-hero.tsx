import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RetentionPlatforms } from "@/components/retention-platforms";
import klaviyoBadge from "@/assets/klaviyo-partner-badge.png.asset.json";
import retentionWorkflow from "@/assets/retention-workflow-dashboard.png.asset.json";

export const retentionHeroLinks = { primary: "/build-with-us", secondary: "/contact" } as const;
export const retentionExploreDestination = "#ret-what-we-build";
export const retentionHeroPrimaryLabel = "BUILD RETENTION";
export const retentionHeroExploreLabel = "EXPLORE WHAT WE BUILD";
const capabilities = ["CUSTOMER JOURNEYS", "EMAIL MARKETING", "AUTOMATION", "REPEAT PURCHASES"];

export function RetentionHero() {
  return (
    <section className="aie-hero" aria-labelledby="ret-heading">
      <div className="aie-hero-inner ret-hero-inner">
        <div className="aie-copy">
          <a className="aie-partner ret-partner" href="https://www.klaviyo.com/" target="_blank" rel="noreferrer" aria-label="Visit Klaviyo (opens in a new tab)">
            <img src={klaviyoBadge.url} alt="Klaviyo Partner" width={894} height={376} />
          </a>
          <p className="aie-eyebrow">RETENTION MARKETING</p>
          <h1 id="ret-heading" className="aie-heading">
            <span>TURN FIRST-TIME BUYERS</span>
            <span>INTO REPEAT CUSTOMERS.</span>
          </h1>
          <p className="aie-description">We build retention systems that bring customers back, increase repeat purchases, and create more value from the customers you’ve already acquired.</p>
          <ul className="aie-capabilities" aria-label="Retention capabilities">
            {capabilities.map((c) => <li key={c}>{c}</li>)}
          </ul>
          <div className="aie-actions">
            <Button asChild variant="project" className="aie-button aie-button-primary"><Link to={retentionHeroLinks.primary}>{retentionHeroPrimaryLabel} <ArrowRight aria-hidden="true" /></Link></Button>
            <Button asChild variant="ghost" className="aie-button aie-button-secondary"><a href={retentionExploreDestination}>{retentionHeroExploreLabel} <ArrowRight aria-hidden="true" /></a></Button>
          </div>
        </div>

        <div className="aie-visual ret-visual" aria-hidden="true">
          <img
            className="ret-workflow"
            src={retentionWorkflow.url}
            alt=""
            width={1280}
            height={813}
            draggable={false}
          />
        </div>

        <RetentionPlatforms />
      </div>
    </section>
  );
}
