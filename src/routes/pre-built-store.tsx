import { createFileRoute } from "@tanstack/react-router";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { PrebuiltStoreExperience } from "@/components/prebuilt-store-experience";
import { FinalCtaSection } from "@/components/final-cta-section";
import { createSeoHead, createServiceSchema } from "@/lib/seo";

const title = "Pre-Built Shopify Stores | Theorem Team";
const description = "Launch faster with a professionally designed pre-built Shopify store from Theorem Team. Choose your store package, customize your brand, and get ready to sell.";
export const Route = createFileRoute("/pre-built-store")({
  head: () => createSeoHead({
    title,
    description,
    path: "/pre-built-store",
    breadcrumbs: [{ name: "Home", path: "/" }, { name: "Pre-Built Store", path: "/pre-built-store" }],
    schemas: [createServiceSchema({ name: "Pre-Built Shopify Store", description, path: "/pre-built-store" })],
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
