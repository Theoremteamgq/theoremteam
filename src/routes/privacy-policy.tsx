import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/legal-page";
import source from "@/content/legal/privacy.md?raw";

const url = "https://theoremteam.lovable.app/privacy-policy";
export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | Theorem Team" },
      { name: "description", content: "Learn how Theorem Team collects, uses, protects, and manages personal information when you use our website or services." },
      { property: "og:title", content: "Privacy Policy | Theorem Team" },
      { property: "og:description", content: "Learn how Theorem Team collects, uses, protects, and manages personal information when you use our website or services." },
      { property: "og:url", content: url },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: url }],
  }),
  component: () => <LegalPage title="Privacy Policy" intro="We respect your privacy. This policy explains what information we collect, why we collect it, how we use it, and the choices available to you." source={source} />,
});
