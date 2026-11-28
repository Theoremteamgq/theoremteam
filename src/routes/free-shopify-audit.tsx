import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { FreeAuditForm } from "@/components/free-audit-form";
import { awardBadges } from "@/components/award-badges";
import { auditReviewAreas } from "@/lib/free-audit";
import shopify from "@/assets/shopify.svg.asset.json";

const title = "Free Shopify Audit | Theorem Team";
const description = "Request a free Shopify audit from Theorem Team. Get a practical look at conversion friction, UX, performance, product pages and your customer journey.";
export const Route = createFileRoute("/free-shopify-audit")({
  head: () => ({ meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }], links: [{ rel: "canonical", href: "https://theoremteam.lovable.app/free-shopify-audit" }] }),
  component: FreeShopifyAuditPage,
});
function AuditLink() {
  return <Button asChild variant="project"><a href="#audit-form">GET MY FREE AUDIT<ArrowRight aria-hidden="true" /></a></Button>;
}
function FreeShopifyAuditPage() {
  return <div className="theorem-page"><SiteNav /><main className="audit-page">
    <section className="audit-hero" aria-labelledby="audit-heading"><div className="audit-inner"><p className="section-eyebrow"><img src={shopify.url} width={24} height={28} alt="" aria-hidden="true" />FREE SHOPIFY AUDIT</p><h1 id="audit-heading">WHAT'S HOLDING<br />YOUR STORE BACK?</h1><p className="audit-hero-copy">Get a practical look at the biggest opportunities across your Shopify store — from conversion friction and UX to performance, product pages, and customer experience.</p><div className="audit-hero-action"><AuditLink /><p>No commitment. No sales pitch disguised as an audit.</p></div></div></section>
    <section className="audit-request-section" id="audit-form" aria-label="Request your free Shopify audit"><FreeAuditForm /></section>
    <section className="audit-review-section" aria-labelledby="audit-review-heading"><div className="audit-inner"><p className="section-eyebrow">WHAT WE LOOK AT</p><h2 id="audit-review-heading">A QUICK LOOK AT<br />THE PARTS THAT MATTER.</h2><ol className="audit-review-grid">{auditReviewAreas.map((area, index) => <li key={area.title}><span className="audit-item-number">{String(index + 1).padStart(2, "0")}</span><h3>{area.title}</h3><p>{area.description}</p></li>)}</ol></div></section>
    <section className="audit-outcomes-section" aria-labelledby="audit-outcomes-heading"><div className="audit-inner"><h2 id="audit-outcomes-heading">NOT JUST A SCORE.<br /><em>ACTUAL OPPORTUNITIES.</em></h2><p>We'll identify the areas that deserve attention and explain where we see opportunities to improve the Shopify experience.</p><dl className="audit-outcomes"><div><dt>WHAT'S WORKING</dt><dd>The strengths worth keeping.</dd></div><div><dt>WHAT'S HOLDING YOU BACK</dt><dd>The biggest areas of friction or missed opportunity.</dd></div><div><dt>WHAT TO FIX FIRST</dt><dd>A practical view of where to focus before spending money on everything at once.</dd></div></dl></div></section>
    <section className="audit-trust-section" aria-labelledby="audit-trust-heading"><div className="audit-inner"><div className="audit-trust-copy"><p className="section-eyebrow">WHY THEOREM TEAM</p><h2 id="audit-trust-heading">SHOPIFY-FIRST. STRATEGY-LED.<br />BUILT FOR GROWTH.</h2><p>We design, build, and optimize Shopify experiences for ambitious ecommerce brands — with a focus on the details that affect customer experience and commercial performance.</p></div><ul className="audit-awards" aria-label="Theorem Team recognition">{awardBadges.map(award => <li key={award.id}><img src={award.imageUrl} alt={award.name} width={award.width} height={award.height} loading="lazy" /></li>)}</ul></div></section>
    <section className="audit-final-section" aria-labelledby="audit-final-heading"><div className="audit-inner"><p className="section-eyebrow">YOUR STORE COULD BE BETTER.</p><h2 id="audit-final-heading">LET'S FIND OUT WHAT'S<br />GETTING IN THE WAY.</h2><p>Request your free Shopify audit and get a clearer picture of where your store has room to improve.</p><AuditLink /></div></section>
  </main><SiteFooter /></div>;
}