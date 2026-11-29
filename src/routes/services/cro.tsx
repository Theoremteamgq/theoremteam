import { createFileRoute } from "@tanstack/react-router";
import { CroHero } from "@/components/cro-hero";
import { CroResultsShowcase } from "@/components/cro-results-showcase";
import { CroProblemSection } from "@/components/cro-problem-section";
import { CroProgrammeSection } from "@/components/cro-programme-section";
import { CroStackSection } from "@/components/cro-stack";
import { RetentionComparison } from "@/components/retention-comparison";
import { croComparisonContent } from "@/components/cro-comparison-data";
import { RecognitionSection } from "@/components/recognition-section";
import { FaqSection } from "@/components/faq-section";
import { croFaqItems } from "@/components/cro-faq-data";
import { FinalCtaSection } from "@/components/final-cta-section";
import { croFinalCtaContent } from "@/components/cro-final-cta-data";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";

const title = "Conversion Rate Optimization — Theorem Team";
const description = "Find conversion friction, prioritize the biggest opportunities, and turn more of your Shopify store's existing traffic into customers and revenue.";

export const Route = createFileRoute("/services/cro")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://theoremteam.lovable.app/services/cro" }],
  }),
  component: CroPage,
});

function CroPage() {
  return (
    <div className="theorem-page">
      <SiteNav />
      <main className="aie-page cro-page">
        <CroHero />
        <CroResultsShowcase />
        <CroProblemSection />
        <CroProgrammeSection />
        <CroStackSection />
        <RetentionComparison content={croComparisonContent} id="cro-compare" label="CRO approach comparison" />
        <RecognitionSection />
        <div className="ret-faq"><FaqSection items={croFaqItems} contactLink id="cro-faq" /></div>
        <FinalCtaSection content={croFinalCtaContent} />
      </main>
      <SiteFooter />
    </div>
  );
}
