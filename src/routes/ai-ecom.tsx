import { createFileRoute } from "@tanstack/react-router";
import { AiEcomHero } from "@/components/ai-ecom-hero";
import { AiEcomWhatWeBuild } from "@/components/ai-ecom-what-we-build";
import { AiEcomComparison } from "@/components/ai-ecom-comparison";
import { FaqSection } from "@/components/faq-section";
import { aiEcomFaqItems } from "@/components/ai-ecom-faq-data";
import { SiteNav } from "@/components/site-nav";
import { TrustStrip } from "@/components/trust-strip";
import { RecognitionSection } from "@/components/recognition-section";
import { FinalCtaSection } from "@/components/final-cta-section";
import { aiEcomFinalCtaContent } from "@/components/ai-ecom-final-cta-data";
import { SiteFooter } from "@/components/site-footer";

const title = "AI Ecommerce Systems — Theorem Team";
const description = "Practical AI systems for ecommerce brands, from agentic commerce and AI-powered advertising to custom workflows and AI-built storefront experiences.";

export const Route = createFileRoute("/ai-ecom")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://theoremteam.lovable.app/ai-ecom" }],
  }),
  component: AiEcomPage,
});

function AiEcomPage() {
  return (
    <div className="theorem-page">
      <SiteNav />
      <main className="aie-page"><AiEcomHero /><TrustStrip /><AiEcomWhatWeBuild /><AiEcomComparison /><RecognitionSection /><div className="aie-faq"><FaqSection items={aiEcomFaqItems} contactLink id="ai-ecom-faq" /></div><FinalCtaSection content={aiEcomFinalCtaContent} /></main><SiteFooter />
    </div>
  );
}
