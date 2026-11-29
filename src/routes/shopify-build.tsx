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
import { shopifyBuildFaqItems } from "@/components/shopify-build-faq-data";
import { FinalCtaSection } from "@/components/final-cta-section";
import { SiteFooter } from "@/components/site-footer";
import { createSeoHead, createServiceSchema } from "@/lib/seo";

export const Route = createFileRoute("/shopify-build")({
  head: () => createSeoHead({
    title: "Shopify Build — Theorem Team",
    description: "We design and build Shopify stores, landing pages, and custom features made to perform.",
    path: "/shopify-build",
    breadcrumbs: [{ name: "Home", path: "/" }, { name: "Services", path: "/#services" }, { name: "Shopify Build", path: "/shopify-build" }],
    schemas: [createServiceSchema({ name: "Shopify Build", description: "We design and build Shopify stores, landing pages, and custom features made to perform.", path: "/shopify-build" })],
  }),
  component: ShopifyBuildPage,
});

function ShopifyBuildPage() {
  return (
    <div className="theorem-page">
      <SiteNav />
      <main><ShopifyBuildHero /><BrandLogosSection /><ShopifyBuildPainPoints /><ShopifyBuildProcess /><ShopifyBuildOffers /><ShopifyBuildStoreStrip /><ShopifyBuildStack /><ShopifyBuildCompare /><RecognitionSection /><FaqSection items={shopifyBuildFaqItems} contactLink id="shopify-build-faq" /><FinalCtaSection /></main>
      <SiteFooter />
    </div>
  );
}
