import { Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import klaviyoBadge from "@/assets/klaviyo-partner-badge.png.asset.json";

export const retentionHeroLinks = { primary: "/build-with-us", secondary: "/contact" } as const;
const capabilities = ["CUSTOMER JOURNEYS", "EMAIL MARKETING", "AUTOMATION", "REPEAT PURCHASES"];
export const journeyStages = ["FIRST PURCHASE", "POST-PURCHASE", "ENGAGEMENT", "REPEAT PURCHASE", "LOYAL CUSTOMER"] as const;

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
            <Button asChild variant="project" className="aie-button aie-button-primary"><Link to={retentionHeroLinks.primary}>BUILD YOUR RETENTION SYSTEM <ArrowRight aria-hidden="true" /></Link></Button>
            <Button asChild variant="ghost" className="aie-button aie-button-secondary"><Link to={retentionHeroLinks.secondary}>TALK TO THEOREM <ArrowRight aria-hidden="true" /></Link></Button>
          </div>
        </div>

        <div className="aie-visual ret-visual" aria-hidden="true">
          <div className="ret-system">
            <div className="ret-card ret-profile">
              <span className="ret-avatar">CM</span>
              <div><p className="ret-label">CUSTOMER PROFILE</p><p className="ret-strong">Returning customer</p></div>
              <span className="ret-pill">ACTIVE</span>
            </div>
            <ol className="ret-journey">
              {journeyStages.map((stage, i) => (
                <li key={stage} className={i === 3 ? "is-current" : i < 3 ? "is-done" : undefined}>
                  <span className="ret-dot">{i < 3 ? <Check /> : null}</span>
                  <span>{stage}</span>
                </li>
              ))}
            </ol>
            <div className="ret-grid">
              <div className="ret-card"><p className="ret-label">RECENT ORDER</p><p className="ret-strong">Order delivered</p><div className="ret-bar"><i style={{ width: "100%" }} /></div></div>
              <div className="ret-card"><p className="ret-label">RECOMMENDED NEXT</p><div className="ret-product"><span /><div><p className="ret-strong">Refill pick</p><p className="ret-muted">Based on last order</p></div></div></div>
              <div className="ret-card"><p className="ret-label">TOUCHPOINT</p><p className="ret-strong">Post-purchase message</p><p className="ret-muted">Sent · opened</p></div>
              <div className="ret-card ret-dark"><p className="ret-label">REPEAT PURCHASE</p><p className="ret-strong">Order placed</p><span className="ret-pill">RETURNED</span></div>
            </div>
            <div className="ret-card ret-activity">
              <p className="ret-label">RETENTION ACTIVITY</p>
              <div className="ret-spark">{[30, 42, 38, 55, 50, 68, 74, 88].map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</div>
              <p className="ret-label">CUSTOMER VALUE ↑</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
