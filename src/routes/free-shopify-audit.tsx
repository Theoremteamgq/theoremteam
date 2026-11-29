import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { FreeAuditForm } from "@/components/free-audit-form";
import { FinalCtaSection } from "@/components/final-cta-section";
import { auditReviewAreas } from "@/lib/free-audit";
import shopify from "@/assets/shopify.svg.asset.json";
import { createSeoHead, createServiceSchema } from "@/lib/seo";

const title = "Free Shopify Audit | Theorem Team";
const description = "Request a free Shopify audit from Theorem Team. Get a practical look at conversion friction, UX, performance, product pages and your customer journey.";
export const Route = createFileRoute("/free-shopify-audit")({
  head: () => createSeoHead({
    title,
    description,
    path: "/free-shopify-audit",
    breadcrumbs: [{ name: "Home", path: "/" }, { name: "Free Shopify Audit", path: "/free-shopify-audit" }],
    schemas: [createServiceSchema({ name: "Free Shopify Audit", description, path: "/free-shopify-audit" })],
  }),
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
  </main><FinalCtaSection /><SiteFooter /></div>;
}