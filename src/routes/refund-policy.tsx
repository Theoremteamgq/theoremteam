import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/legal-page";
import source from "@/content/legal/refund.md?raw";
import { createSeoHead } from "@/lib/seo";

export const Route = createFileRoute("/refund-policy")({
  head: () => createSeoHead({
    title: "Refund Policy | Theorem Team",
    description: "Read Theorem Team's refund policy covering Shopify services, project payments, deposits, cancellations, third-party costs, and refund requests.",
    path: "/refund-policy",
    breadcrumbs: [{ name: "Home", path: "/" }, { name: "Refund Policy", path: "/refund-policy" }],
  }),
  component: () => <LegalPage title="Refund Policy" intro="Because our services involve dedicated time, expertise, planning, design, development, and project resources, payments are generally non-refundable once work has commenced." source={source} />,
});
