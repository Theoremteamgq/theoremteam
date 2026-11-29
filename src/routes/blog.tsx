import { createFileRoute } from "@tanstack/react-router";
import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { BlogHero } from "@/components/blog-hero";
import { BlogListing } from "@/components/blog-listing";

const title = "Blog — Ideas For Building Better Ecommerce | Theorem Team";
const description = "Practical insights on Shopify, CRO, retention, AI ecommerce, and the systems behind high-performing online stores.";
export const Route = createFileRoute("/blog")({
  head: () => ({ meta: [{ title }, { name: "description", content: description }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "website" }], links: [{ rel: "canonical", href: "https://theoremteam.lovable.app/blog" }] }),
  component: BlogPage,
});
function BlogPage() {
  return <div className="theorem-page"><SiteNav /><main><BlogHero /><BlogListing /></main><SiteFooter /></div>;
}
