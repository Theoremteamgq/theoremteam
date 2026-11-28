import { createFileRoute } from "@tanstack/react-router";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { PrebuiltStoreExperience } from "@/components/prebuilt-store-experience";
import { FinalCtaSection } from "@/components/final-cta-section";

const title = "Pre-Built Shopify Stores | Theorem Team";
const description = "Launch faster with a professionally designed pre-built Shopify store from Theorem Team. Choose your store package, customize your brand, and get ready to sell.";
const url = "https://theoremteam.lovable.app/pre-built-store";

export const Route = createFileRoute("/pre-built-store")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: url }],
  }),
  component: PrebuiltStorePage,
});

function PrebuiltStorePage() {
  return (
    <div className="theorem-page">
      <SiteNav />
      <main className="prebuilt-page">
        <PrebuiltStoreExperience />
      </main>
      <FinalCtaSection />
      <SiteFooter />
    </div>
  );
}
