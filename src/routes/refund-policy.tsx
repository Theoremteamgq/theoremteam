import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/legal-page";
import source from "@/content/legal/refund.md?raw";

const url = "https://theoremteam.lovable.app/refund-policy";
export const Route = createFileRoute("/refund-policy")({
  head: () => ({
    meta: [
      { title: "Refund Policy | Theorem Team" },
      { name: "description", content: "Read Theorem Team's refund policy covering Shopify services, project payments, deposits, cancellations, third-party costs, and refund requests." },
      { property: "og:title", content: "Refund Policy | Theorem Team" },
      { property: "og:description", content: "Read Theorem Team's refund policy covering Shopify services, project payments, deposits, cancellations, third-party costs, and refund requests." },
      { property: "og:url", content: url },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: url }],
  }),
  component: () => <LegalPage title="Refund Policy" intro="Because our services involve dedicated time, expertise, planning, design, development, and project resources, payments are generally non-refundable once work has commenced." source={source} />,
});
