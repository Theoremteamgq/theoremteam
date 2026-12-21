import shopify from "@/assets/platform-shopify.webp.asset.json";
import replo from "@/assets/platform-replo.svg.asset.json";
import theorem from "@/assets/theorem-team-logo.png.asset.json";
import observa from "@/assets/observa-logo.png.asset.json";
import conversionBuddy from "@/assets/conversion-buddy-logo.png.asset.json";
import clutch from "@/assets/trust-clutch.png.asset.json";
import clutchNigeria from "@/assets/clutch-top-shopify-company-nigeria-2026.svg.asset.json";
import clutchShopify from "@/assets/clutch-top-shopify-company-2026.svg.asset.json";
import tb2024 from "@/assets/techbehemoths-2024-ecommerce-development.webp.asset.json";
import tb2025 from "@/assets/techbehemoths-2025-web-design.webp.asset.json";
import tb2026Ecommerce from "@/assets/techbehemoths-2026-ecommerce-development.png.asset.json";
import tb2026WebDesign from "@/assets/techbehemoths-2026-web-design.png.asset.json";
import tb2026Wordpress from "@/assets/techbehemoths-2026-wordpress.png.asset.json";
import { blogArticles } from "./blog-articles-data";
import { authoredBlogArticles, type AuthoredBlogArticle } from "./blog-authored-articles";

export type BlogVisual =
  | { kind: "logos"; logos: readonly { src: string; alt: string }[] }
  | { kind: "award"; badges: readonly { src: string; alt: string }[] }
  | { kind: "topic"; icons: readonly BlogTopicIcon[]; label: string; logo?: { src: string; alt: string } };
export type BlogTopicIcon = "store" | "truck" | "search" | "pin" | "key" | "apps" | "video" | "globe" | "chart" | "trophy" | "map";
type AuthoredOnly = Pick<AuthoredBlogArticle, "authorRole" | "heroLabel" | "intro" | "section" | "cta" | "relatedSlugs">;
export type BlogPost = Omit<AuthoredBlogArticle, keyof AuthoredOnly> & Partial<AuthoredOnly> & { category: string; visual: BlogVisual };
type CardDetails = { category: string; visual: BlogVisual };

const S = { src: shopify.url, alt: "Shopify" };
const T = { src: theorem.url, alt: "Theorem Team" };
const blogCardDetails: Record<string, CardDetails> = {
  "comparing-dropshipping-vs-traditional-retail": { category: "ECOMMERCE", visual: { kind: "topic", icons: ["truck", "store"], label: "Dropshipping vs Retail" } },
  "advanced-strategies-for-local-seo-success": { category: "SEO", visual: { kind: "topic", icons: ["search", "pin"], label: "Local search" } },
  "effective-keyword-research-for-google-ads-success": { category: "GOOGLE ADS", visual: { kind: "topic", icons: ["key", "search"], label: "Keyword research" } },
  "shopify-services-theorem-teams-expertise-at-your-fingertips": { category: "SHOPIFY", visual: { kind: "logos", logos: [S, T] } },
  "expert-recommendations-top-shopify-marketing-apps-to-install": { category: "SHOPIFY APPS", visual: { kind: "topic", icons: ["apps"], label: "App ecosystem", logo: S } },
  "top-dropshipping-suppliers-to-boost-your-business": { category: "DROPSHIPPING", visual: { kind: "topic", icons: ["store", "truck"], label: "Supplier network" } },
  "unlocking-the-potential-of-tiktok-ads-for-your-shopify-store": { category: "TIKTOK ADS", visual: { kind: "topic", icons: ["video"], label: "Short-form video ads", logo: S } },
  "theorem-team-wins-big-at-the-2024-techbehemoths-awards": { category: "AWARDS", visual: { kind: "award", badges: [{ src: tb2024.url, alt: "TechBehemoths 2024 award" }] } },
  "why-we-use-replo-to-build-high-converting-shopify-pages-faster-and-smarter": { category: "REPLO", visual: { kind: "logos", logos: [{ src: replo.url, alt: "Replo" }, S] } },
  "best-shopify-landing-page-agency": { category: "LANDING PAGES", visual: { kind: "topic", icons: ["chart"], label: "Landing page CRO", logo: S } },
  "observa-the-real-time-shopify-monitoring-app-that-protects-your-store": { category: "OBSERVA", visual: { kind: "logos", logos: [{ src: observa.url, alt: "Observa" }, S] } },
  "why-theorem-team-is-nigerias-no.-1-shopify-agency": { category: "SHOPIFY NIGERIA", visual: { kind: "topic", icons: ["map"], label: "Nigeria", logo: S } },
  "delighted-to-announce-that-theorem-team-is-the-2025-award-winning-company-in-nigeria-for-our-web-design-services": { category: "AWARDS", visual: { kind: "award", badges: [{ src: tb2025.url, alt: "TechBehemoths 2025 award" }] } },
  "why-theorem-team-is-becoming-africas-leading-shopify-agency-in-2026": { category: "SHOPIFY AFRICA", visual: { kind: "topic", icons: ["globe"], label: "Africa", logo: S } },
  "how-theorem-team-helps-shopify-brands-increase-conversion-aov-and-customer-retention": { category: "CRO & GROWTH", visual: { kind: "topic", icons: ["chart"], label: "Conversion · AOV · Retention" } },
  "why-we-built-conversion-buddy-and-why-were-going-all-in-on-faire": { category: "FAIRE", visual: { kind: "logos", logos: [{ src: conversionBuddy.url, alt: "Conversion Buddy" }, T] } },
  "theorem-team-named-leading-ecommerce-growth-cro-agency-2026-by-mea-markets": { category: "AWARDS", visual: { kind: "topic", icons: ["trophy"], label: "MEA Markets 2026", logo: T } },
  "theorem-team-named-a-top-shopify-company-in-nigeria-by-clutch-in-2026": { category: "AWARDS", visual: { kind: "award", badges: [{ src: clutchNigeria.url, alt: "Clutch Top Shopify Company Nigeria 2026" }] } },
  "best-shopify-agencies-in-the-world-top-shopify-experts": { category: "SHOPIFY", visual: { kind: "topic", icons: ["globe"], label: "Worldwide", logo: S } },
  "why-theorem-team-is-one-of-the-best-global-shopify-agencies-for-dtc-brands": { category: "SHOPIFY DTC", visual: { kind: "logos", logos: [S, T] } },
  "theorem-team-techbehemoths-awards-third-consecutive-year-2026": { category: "AWARDS", visual: { kind: "award", badges: [
    { src: tb2026Ecommerce.url, alt: "TechBehemoths 2026 E-Commerce Development award" },
    { src: tb2026WebDesign.url, alt: "TechBehemoths 2026 Web Design award" },
    { src: tb2026Wordpress.url, alt: "TechBehemoths 2026 WordPress award" },
  ] } },
  "theorem-team-recognized-by-clutch-with-three-new-2026-awards": { category: "AWARDS", visual: { kind: "award", badges: [{ src: clutchShopify.url, alt: "Clutch Top Shopify Company 2026" }, { src: clutch.url, alt: "Clutch" }] } },
};

// Articles written for this site lead the list, newest first, ahead of the migrated archive.
export const allBlogArticles: readonly Omit<BlogPost, "category" | "visual">[] = [...[...authoredBlogArticles].reverse(), ...[...blogArticles].reverse()];
export const blogPosts: readonly BlogPost[] = allBlogArticles.map((article) => {
  const details = blogCardDetails[article.slug];
  if (!details) throw new Error(`Missing blog card details for ${article.slug}`);
  return { ...article, ...details };
});

export const blogFilters = [
  { id: "all", label: "All", categories: [] as string[] },
  { id: "shopify", label: "Shopify", categories: ["SHOPIFY", "SHOPIFY APPS", "SHOPIFY NIGERIA", "SHOPIFY AFRICA", "SHOPIFY DTC", "REPLO", "OBSERVA", "LANDING PAGES"] },
  { id: "growth", label: "Marketing & CRO", categories: ["SEO", "GOOGLE ADS", "TIKTOK ADS", "CRO & GROWTH"] },
  { id: "ecommerce", label: "Ecommerce", categories: ["ECOMMERCE", "DROPSHIPPING", "FAIRE"] },
  { id: "awards", label: "Awards", categories: ["AWARDS"] },
] as const;
export type BlogFilterId = (typeof blogFilters)[number]["id"];
export function filterBlogPosts(id: string): readonly BlogPost[] {
  const filter = blogFilters.find((item) => item.id === id);
  if (!filter || filter.id === "all") return blogPosts;
  return blogPosts.filter((post) => (filter.categories as readonly string[]).includes(post.category));
}
export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}
export function relatedBlogPosts(post: BlogPost): readonly BlogPost[] {
  const topic = blogFilters.find((filter) => filter.id !== "all" && (filter.categories as readonly string[]).includes(post.category));
  const pool = [
    ...(post.relatedSlugs ?? []).flatMap((slug) => blogPosts.filter((candidate) => candidate.slug === slug && candidate.slug !== post.slug)),
    ...blogPosts.filter((candidate) => candidate.slug !== post.slug && candidate.category === post.category),
    ...(topic ? filterBlogPosts(topic.id).filter((candidate) => candidate.slug !== post.slug) : []),
    ...blogPosts.filter((candidate) => candidate.slug !== post.slug),
  ];
  return pool.filter((candidate, index) => pool.findIndex((item) => item.slug === candidate.slug) === index).slice(0, 3);
}
