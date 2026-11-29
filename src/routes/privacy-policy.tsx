import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/legal-page";
import source from "@/content/legal/privacy.md?raw";
import { createSeoHead } from "@/lib/seo";

export const Route = createFileRoute("/privacy-policy")({
  head: () => createSeoHead({
    title: "Privacy Policy | Theorem Team",
    description: "Learn how Theorem Team collects, uses, protects, and manages personal information when you use our website or services.",
    path: "/privacy-policy",
    breadcrumbs: [{ name: "Home", path: "/" }, { name: "Privacy Policy", path: "/privacy-policy" }],
  }),
  component: () => <LegalPage title="Privacy Policy" intro="We respect your privacy. This policy explains what information we collect, why we collect it, how we use it, and the choices available to you." source={source} />,
});
