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
import { createSeoHead, createServiceSchema } from "@/lib/seo";

const title = "Retention Marketing — Theorem Team";
const description = "Retention systems that bring customers back, increase repeat purchases, and create more value from the customers you've already acquired.";

export const Route = createFileRoute("/services/retention")({
  head: () => createSeoHead({
    title,
    description,
    path: "/services/retention",
    breadcrumbs: [{ name: "Home", path: "/" }, { name: "Services", path: "/#services" }, { name: "Retention", path: "/services/retention" }],
    schemas: [createServiceSchema({ name: "Retention Marketing", description, path: "/services/retention" })],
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
