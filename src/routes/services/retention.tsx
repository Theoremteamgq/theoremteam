import { createFileRoute } from "@tanstack/react-router";
import { SiteNav } from "@/components/site-nav";
import { RetentionHero } from "@/components/retention-hero";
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
    ],
    links: [{ rel: "canonical", href: "https://theoremteam.lovable.app/services/retention" }],
  }),
  component: RetentionPage,
});

function RetentionPage() {
  return (
    <div className="theorem-page">
      <SiteNav />
      <main className="aie-page"><RetentionHero /></main><SiteFooter />
    </div>
  );
}
