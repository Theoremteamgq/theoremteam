import { createFileRoute } from "@tanstack/react-router";
import { SiteNav } from "@/components/site-nav";
import { LandingPagesHero } from "@/components/landing-pages-hero";
import { BrandLogosSection } from "@/components/brand-logos-section";
import { ShopifyBuildPainPoints } from "@/components/shopify-build-pain-points";
import { ShopifyBuildProcess } from "@/components/shopify-build-process";
import { ShopifyBuildOffers } from "@/components/shopify-build-offers";
import { ShopifyBuildStack } from "@/components/shopify-build-stack";
import { ShopifyBuildCompare } from "@/components/shopify-build-compare";
import { RecognitionSection } from "@/components/recognition-section";
import { FaqSection } from "@/components/faq-section";
import { FinalCtaSection, defaultFinalCtaContent } from "@/components/final-cta-section";
import { SiteFooter } from "@/components/site-footer";
import { landingComparison, landingFaqItems, landingOffers, landingPainPoints, landingProcess, landingStack } from "@/components/landing-pages-data";
import { createSeoHead, createServiceSchema } from "@/lib/seo";

export const Route = createFileRoute("/landing-pages")({
  head: () => createSeoHead({
    title: "Shopify Landing Pages — Theorem Team",
    description: "Shopify landing pages designed around your offer, audience, and conversion goal — built to turn campaign traffic into sales.",
    path: "/landing-pages",
    breadcrumbs: [{ name: "Home", path: "/" }, { name: "Services", path: "/#services" }, { name: "Landing Pages", path: "/landing-pages" }],
    schemas: [createServiceSchema({ name: "Shopify Landing Pages", description: "Shopify landing pages designed around your offer, audience, and conversion goal — built to turn campaign traffic into sales.", path: "/landing-pages" })],
  }),
  component: LandingPagesPage,
});

function LandingPagesPage() {
  return (
    <div className="theorem-page">
      <SiteNav />
      <main>
        <LandingPagesHero />
        <BrandLogosSection />
        <ShopifyBuildPainPoints content={landingPainPoints} />
        <ShopifyBuildProcess content={landingProcess} />
        <ShopifyBuildOffers content={{ heading: ["SIX KINDS OF LANDING PAGES", "WE BUILD MOST."], eyebrow: "WHAT WE BUILD", intro: "Focused Shopify landing pages built around different traffic sources, offers, and customer journeys.", offers: landingOffers }} />
        <ShopifyBuildStack items={landingStack} intro="We keep the landing-page stack focused so every tool has a purpose — from structuring and designing the experience to building and refining it for Shopify." />
        <ShopifyBuildCompare content={landingComparison} />
        <RecognitionSection />
        <FaqSection items={landingFaqItems} contactLink id="landing-pages-faq" />
        <FinalCtaSection content={{ ...defaultFinalCtaContent, heading: "Ready For A Landing Page That Actually Converts?" }} />
      </main>
      <SiteFooter />
    </div>
  );
}
