import { createFileRoute } from "@tanstack/react-router";
import { SiteNav } from "@/components/site-nav";
import { ShopifyBuildHero } from "@/components/shopify-build-hero";
import { BrandLogosSection } from "@/components/brand-logos-section";
import { ShopifyBuildPainPoints } from "@/components/shopify-build-pain-points";
import { ShopifyBuildProcess } from "@/components/shopify-build-process";
import { ShopifyBuildOffers } from "@/components/shopify-build-offers";
import { ShopifyBuildStoreStrip } from "@/components/shopify-build-store-strip";
import { ShopifyBuildStack } from "@/components/shopify-build-stack";
import { ShopifyBuildCompare } from "@/components/shopify-build-compare";
import { RecognitionSection } from "@/components/recognition-section";
import { FaqSection } from "@/components/faq-section";
import { FinalCtaSection } from "@/components/final-cta-section";
import { SiteFooter } from "@/components/site-footer";
import { landingComparison, landingFaqItems, landingFinalCta, landingHero, landingOffers, landingPainPoints, landingProcess, landingStack } from "@/components/landing-pages-data";

export const Route = createFileRoute("/landing-pages")({
  head: () => ({
    meta: [
      { title: "Shopify Landing Pages — Theorem Team" },
      { name: "description", content: "Shopify landing pages designed around your offer, audience, and conversion goal — built to turn campaign traffic into sales." },
      { property: "og:title", content: "Shopify Landing Pages — Theorem Team" },
      { property: "og:description", content: "The landing page agency built to turn traffic into sales." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: LandingPagesPage,
});

function LandingPagesPage() {
  return (
    <div className="theorem-page">
      <SiteNav />
      <main>
        <ShopifyBuildHero content={landingHero} />
        <BrandLogosSection />
        <ShopifyBuildPainPoints content={landingPainPoints} />
        <ShopifyBuildProcess content={landingProcess} />
        <ShopifyBuildOffers content={{ heading: ["SIX KINDS OF LANDING PAGES", "WE BUILD MOST."], eyebrow: "WHAT WE BUILD", intro: "Focused Shopify landing pages built around different traffic sources, offers, and customer journeys.", offers: landingOffers }} />
        <ShopifyBuildStoreStrip ariaLabel="Shopify landing pages and stores we've designed" />
        <ShopifyBuildStack items={landingStack} intro="We keep the landing-page stack focused so every tool has a purpose — from structuring and designing the experience to building and refining it for Shopify." />
        <ShopifyBuildCompare content={landingComparison} />
        <RecognitionSection />
        <FaqSection items={landingFaqItems} contactLink id="landing-pages-faq" />
        <FinalCtaSection content={landingFinalCta} />
      </main>
      <SiteFooter />
    </div>
  );
}
