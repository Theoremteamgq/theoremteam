import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/legal-page";
import source from "@/content/legal/terms.md?raw";

const url = "https://theoremteam.lovable.app/terms-and-conditions";
export const Route = createFileRoute("/terms-and-conditions")({
  head: () => ({
    meta: [
      { title: "Terms & Conditions | Theorem Team" },
      { name: "description", content: "Read Theorem Team's Terms & Conditions covering Shopify services, payments, projects, intellectual property, liability, client responsibilities, and website use." },
      { property: "og:title", content: "Terms & Conditions | Theorem Team" },
      { property: "og:description", content: "Read Theorem Team's Terms & Conditions covering Shopify services, payments, projects, intellectual property, liability, client responsibilities, and website use." },
      { property: "og:url", content: url },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: url }],
  }),
  component: () => <LegalPage title="Terms & Conditions" intro="These Terms & Conditions govern your use of the Theorem Team website and your purchase or use of services provided by Theorem Team Ltd." source={source} />,
});
