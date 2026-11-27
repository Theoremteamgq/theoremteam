import { createFileRoute } from "@tanstack/react-router";
import { Asterisk, ArrowRight, ArrowUpRight, Check, Crosshair, Globe2, Layers, ShoppingBag, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import shopifyAsset from "@/assets/shopify.svg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Theorem Team — Award-Winning Shopify Experiences" },
      { name: "description", content: "We design, build, and optimize Shopify experiences engineered for growth. Design. Speed. Conversion. Retention." },
      { property: "og:title", content: "Theorem Team — Award-Winning Shopify Experiences" },
      { property: "og:description", content: "A multi-award-winning Shopify agency. We design, build, and optimize Shopify experiences engineered for growth." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <Dialog>
      <div className="theorem-page">
        <header className="site-header">
          <a className="brand" href="/" aria-label="Theorem Team home">
            <span className="brand-name">theorem<span className="brand-team">TEAM</span></span>
            <Asterisk className="brand-symbol" aria-hidden="true" />
          </a>
          <div className="header-right">
            <span className="header-note">Independent team. Extraordinary outcomes.</span>
            <DialogTrigger asChild><Button variant="projectHeader">LET’S TALK <ArrowUpRight /></Button></DialogTrigger>
          </div>
        </header>
        <main>
          <section className="commerce-hero" aria-labelledby="hero-heading">
            <div className="hero-meta hero-meta-left" aria-hidden="true"><Crosshair /> COMMERCE, ENGINEERED.</div>
            <div className="hero-meta hero-meta-right" aria-hidden="true">DESIGN × TECHNOLOGY <span>↗</span></div>
            <div className="hero-main">
              <div className="eyebrow"><span className="status-dot" /> MULTI-AWARD-WINNING SHOPIFY AGENCY</div>
              <h1 className="hero-heading" id="hero-heading">
                <span className="headline-line">BUILDING AWARD-WINNING</span>
                <span className="headline-line headline-shopify"><span className="shopify-letter" aria-hidden="true"><img src={shopifyAsset.url} alt="" /></span><span>SHOPIFY EXPERIENCES.</span></span>
              </h1>
              <p className="hero-disciplines">DESIGN. SPEED. CONVERSION. RETENTION.</p>
              <p className="hero-copy">We design, build, and optimize Shopify experiences engineered for growth.</p>
              <DialogTrigger asChild><Button variant="project" className="hero-cta">START A PROJECT <ArrowRight /></Button></DialogTrigger>
            </div>
            <div className="hero-bottom" aria-hidden="true">
              <div className="commerce-note">
                <span className="commerce-note-icon"><ShoppingBag /></span>
                <div><div className="micro-label">THE PLATFORM. THE POSSIBILITIES.</div><div className="commerce-note-title">Built on Shopify. Built for more.</div></div>
              </div>
              <div className="technical-flow"><span><Layers /> DESIGN</span><i className="flow-line" /><span><Zap /> BUILD</span><i className="flow-line" /><span><ArrowUpRight /> OPTIMIZE</span></div>
              <div className="system-card">
                <div><div className="micro-label">COMMERCE SYSTEM</div><div className="system-value"><Check size={11} /> GROWTH-READY</div></div>
                <svg viewBox="0 0 48 30" fill="none"><path d="M1 28H47M1 18H47M1 8H47" stroke="currentColor" opacity=".2" /><path d="M2 25L12 21L20 23L29 12L36 15L46 3" stroke="currentColor" strokeWidth="2" /><path d="M38 3H46V11" stroke="currentColor" strokeWidth="2" /></svg>
              </div>
            </div>
          </section>
        </main>
        <footer className="hero-end"><span>THEOREM TEAM / SHOPIFY SPECIALISTS</span><span className="flex items-center gap-2"><Globe2 size={11} /> INDEPENDENT. CONNECTED. GLOBAL.</span></footer>
      </div>
      <DialogContent className="enquiry-dialog">
        <DialogTitle>Let’s build something great.</DialogTitle>
        <DialogDescription>New project enquiries are coming soon.</DialogDescription>
      </DialogContent>
    </Dialog>
  );
}
