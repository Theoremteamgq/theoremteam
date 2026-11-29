import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/legal-page";
import source from "@/content/legal/terms.md?raw";
import { createSeoHead } from "@/lib/seo";

export const Route = createFileRoute("/terms-and-conditions")({
  head: () => createSeoHead({
    title: "Terms & Conditions | Theorem Team",
    description: "Read Theorem Team's Terms & Conditions covering Shopify services, payments, projects, intellectual property, liability, client responsibilities, and website use.",
    path: "/terms-and-conditions",
    breadcrumbs: [{ name: "Home", path: "/" }, { name: "Terms & Conditions", path: "/terms-and-conditions" }],
  }),
  component: () => <LegalPage title="Terms & Conditions" intro="These Terms & Conditions govern your use of the Theorem Team website and your purchase or use of services provided by Theorem Team Ltd." source={source} />,
});
