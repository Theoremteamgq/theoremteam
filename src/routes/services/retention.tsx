import { createFileRoute } from "@tanstack/react-router";
import { SiteNav } from "@/components/site-nav";
import { RetentionHero } from "@/components/retention-hero";
import { TrustStrip } from "@/components/trust-strip";
import { RetentionProblemSection } from "@/components/retention-problem-section";
import { RetentionWhatWeBuild } from "@/components/retention-what-we-build";
import { RetentionStack } from "@/components/retention-stack";
import { RetentionComparison } from "@/components/retention-comparison";
import { RecognitionSection } from "@/components/recognition-section";
import { FaqSection } from "@/components/faq-section";
import { retentionFaqItems } from "@/components/retention-faq-data";
import { FinalCtaSection } from "@/components/final-cta-section";
import { retentionFinalCtaContent } from "@/components/retention-final-cta-data";
import { SiteFooter } from "@/components/site-footer";

const title = "Retention Marketing — Theorem Team";
const description = "Retention systems that bring customers back, increase repeat purchases, and create more value from the customers you've already acquired.";

export const Route = createFileRoute("/services/retention")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://theoremteam.lovable.app/services/retention" }],
  }),
  component: RetentionPage,
});

function RetentionPage() {
  return (
    <div className="theorem-page">
      <SiteNav />
      <main className="aie-page">
        <RetentionHero />
        <TrustStrip />
        <RetentionProblemSection />
        <RetentionWhatWeBuild />
        <RetentionStack />
        <RetentionComparison />
        <RecognitionSection />
        <div className="ret-faq"><FaqSection items={retentionFaqItems} contactLink id="retention-faq" /></div>
        <FinalCtaSection content={retentionFinalCtaContent} />
      </main>
      <SiteFooter />
    </div>
  );
}
