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

export type BlogVisual =
  | { kind: "logos"; logos: readonly { src: string; alt: string }[] }
  | { kind: "award"; badges: readonly { src: string; alt: string }[] }
  | { kind: "topic"; icons: readonly BlogTopicIcon[]; label: string; logo?: { src: string; alt: string } };
export type BlogTopicIcon = "store" | "truck" | "search" | "pin" | "key" | "apps" | "video" | "globe" | "chart" | "trophy" | "map";
export type BlogPost = { category: string; title: string; hint: string; href: string; visual: BlogVisual };

const BASE = "https://www.theoremteam.net/blogandresources/";
const S = { src: shopify.url, alt: "Shopify" };
const T = { src: theorem.url, alt: "Theorem Team" };

export const blogPosts: readonly BlogPost[] = [
  { category: "ECOMMERCE", title: "Comparing Dropshipping vs Traditional Retail", hint: "Discover the key differences between dropshipping and traditional retail to make better business decisions.", href: BASE + "comparing-dropshipping-vs-traditional-retail", visual: { kind: "topic", icons: ["truck", "store"], label: "Dropshipping vs Retail" } },
  { category: "SEO", title: "Advanced Strategies for Local SEO Success", hint: "Discover tactics to strengthen local SEO and improve visibility in your target market.", href: BASE + "advanced-strategies-for-local-seo-success", visual: { kind: "topic", icons: ["search", "pin"], label: "Local search" } },
  { category: "GOOGLE ADS", title: "Effective Keyword Research for Google Ads Success", hint: "Learn how strategic keyword research can help optimize Google Ads campaigns and improve results.", href: BASE + "effective-keyword-research-for-google-ads-success", visual: { kind: "topic", icons: ["key", "search"], label: "Keyword research" } },
  { category: "SHOPIFY", title: "Shopify Services: Theorem Team's Expertise at Your Fingertips", hint: "Discover how Theorem Team helps ecommerce brands design, build, and grow with Shopify.", href: BASE + "shopify-services-theorem-teams-expertise-at-your-fingertips", visual: { kind: "logos", logos: [S, T] } },
  { category: "SHOPIFY APPS", title: "Expert Recommendations: Top Shopify Marketing Apps to Install", hint: "Explore Shopify marketing apps built to improve sales, engagement, conversions, traffic, and loyalty.", href: BASE + "expert-recommendations-top-shopify-marketing-apps-to-install", visual: { kind: "topic", icons: ["apps"], label: "App ecosystem", logo: S } },
  { category: "DROPSHIPPING", title: "Top Dropshipping Suppliers to Boost Your Business", hint: "Explore reliable dropshipping suppliers and the benefits of building strong supplier relationships.", href: BASE + "top-dropshipping-suppliers-to-boost-your-business", visual: { kind: "topic", icons: ["store", "truck"], label: "Supplier network" } },
  { category: "TIKTOK ADS", title: "Unlocking the Potential of TikTok Ads for Your Shopify Store", hint: "Learn how TikTok ads can expand your reach and drive conversions with creative, authentic content.", href: BASE + "unlocking-the-potential-of-tiktok-ads-for-your-shopify-store", visual: { kind: "topic", icons: ["video"], label: "Short-form video ads", logo: S } },
  { category: "AWARDS", title: "Theorem Team Wins Big at the 2024 Techbehemoths Awards!", hint: "Theorem Team wins three 2024 TechBehemoths awards for ecommerce development, web design, and WordPress.", href: BASE + "theorem-team-wins-big-at-the-2024-techbehemoths-awards", visual: { kind: "award", badges: [{ src: tb2024.url, alt: "TechBehemoths 2024 award" }] } },
  { category: "REPLO", title: "Why We Use Replo to Build High-Converting Shopify Pages — Faster and Smarter", hint: "Discover how Replo helps Shopify merchants create high-converting pages faster, without coding.", href: BASE + "why-we-use-replo-to-build-high-converting-shopify-pages-faster-and-smarter", visual: { kind: "logos", logos: [{ src: replo.url, alt: "Replo" }, S] } },
  { category: "LANDING PAGES", title: "The Best Shopify Landing Page Agencies in 2026 (And What to Look For)", hint: "Explore leading Shopify landing page agencies and what makes a landing page built to convert.", href: BASE + "best-shopify-landing-page-agency", visual: { kind: "topic", icons: ["chart"], label: "Landing page CRO", logo: S } },
  { category: "OBSERVA", title: "Observa: The Real-Time Shopify Monitoring App That Protects Your Store", hint: "Discover how Observa monitors Shopify stores and alerts you when performance issues appear.", href: BASE + "observa-the-real-time-shopify-monitoring-app-that-protects-your-store", visual: { kind: "logos", logos: [{ src: observa.url, alt: "Observa" }, S] } },
  { category: "SHOPIFY NIGERIA", title: "Why Theorem Team Is Nigeria’s No. 1 Shopify Agency", hint: "Discover how Theorem Team combines design, performance, and data to build Shopify experiences in Nigeria.", href: BASE + "why-theorem-team-is-nigerias-no.-1-shopify-agency", visual: { kind: "topic", icons: ["map"], label: "Nigeria", logo: S } },
  { category: "AWARDS", title: "Delighted to announce that Theorem Team is the 2025 Award-winning company in Nigeria for our Web Design services", hint: "Theorem Team wins 2025 TechBehemoths awards for WordPress, web design, and ecommerce development.", href: BASE + "delighted-to-announce-that-theorem-team-is-the-2025-award-winning-company-in-nigeria-for-our-web-design-services", visual: { kind: "award", badges: [{ src: tb2025.url, alt: "TechBehemoths 2025 award" }] } },
  { category: "SHOPIFY AFRICA", title: "Why Theorem Team Is Becoming Africa’s Leading Shopify Agency in 2026", hint: "Discover how Theorem Team is growing across Africa through Shopify, conversion optimization, and ecommerce strategy.", href: BASE + "why-theorem-team-is-becoming-africas-leading-shopify-agency-in-2026", visual: { kind: "topic", icons: ["globe"], label: "Africa", logo: S } },
  { category: "CRO & GROWTH", title: "How Theorem Team Helps Shopify Brands Increase Conversion, AOV and Customer Retention", hint: "See how CRO, Shopify design, and growth strategy can improve conversion, AOV, and customer retention.", href: BASE + "how-theorem-team-helps-shopify-brands-increase-conversion-aov-and-customer-retention", visual: { kind: "topic", icons: ["chart"], label: "Conversion · AOV · Retention" } },
  { category: "FAIRE", title: "Why We Built Conversion Buddy — And Why We’re Going All-In on Faire", hint: "Discover why Theorem Team is focusing on Faire and building Conversion Buddy for ecommerce brands.", href: BASE + "why-we-built-conversion-buddy-and-why-were-going-all-in-on-faire", visual: { kind: "logos", logos: [{ src: conversionBuddy.url, alt: "Conversion Buddy" }, T] } },
  { category: "AWARDS", title: "Theorem Team Named Leading eCommerce Growth & CRO Agency 2026 by MEA Markets", hint: "Theorem Team is recognized as the Leading eCommerce Growth & CRO Agency 2026.", href: BASE + "theorem-team-named-leading-ecommerce-growth-cro-agency-2026-by-mea-markets", visual: { kind: "topic", icons: ["trophy"], label: "MEA Markets 2026", logo: T } },
  { category: "AWARDS", title: "Theorem Team Named a Top Shopify Company in Nigeria by Clutch in 2026", hint: "Clutch recognizes Theorem Team for Shopify development, design, and ecommerce growth in Nigeria.", href: BASE + "theorem-team-named-a-top-shopify-company-in-nigeria-by-clutch-in-2026", visual: { kind: "award", badges: [{ src: clutchNigeria.url, alt: "Clutch Top Shopify Company Nigeria 2026" }] } },
  { category: "SHOPIFY", title: "Best Shopify Agencies in the World: Top Shopify Experts", hint: "Explore leading Shopify agencies worldwide and what to consider when choosing an ecommerce partner.", href: BASE + "best-shopify-agencies-in-the-world-top-shopify-experts", visual: { kind: "topic", icons: ["globe"], label: "Worldwide", logo: S } },
  { category: "SHOPIFY DTC", title: "Why Theorem Team Is One of the Best Global Shopify Agencies for DTC Brands", hint: "Discover how Theorem Team helps DTC brands grow through Shopify, conversion, and tailored ecommerce strategy.", href: BASE + "why-theorem-team-is-one-of-the-best-global-shopify-agencies-for-dtc-brands", visual: { kind: "logos", logos: [S, T] } },
  { category: "AWARDS", title: "Theorem Team Recognized by Clutch With Three New 2026 Awards", hint: "Theorem Team earns three 2026 Clutch awards recognizing Shopify, ecommerce, and web development expertise.", href: BASE + "theorem-team-recognized-by-clutch-with-three-new-2026-awards", visual: { kind: "award", badges: [{ src: clutchShopify.url, alt: "Clutch Top Shopify Company 2026" }, { src: clutch.url, alt: "Clutch" }] } },
];

export const blogFilters = [
  { id: "all", label: "All", categories: [] as string[] },
  { id: "shopify", label: "Shopify", categories: ["SHOPIFY", "SHOPIFY APPS", "SHOPIFY NIGERIA", "SHOPIFY AFRICA", "SHOPIFY DTC", "REPLO", "OBSERVA", "LANDING PAGES"] },
  { id: "growth", label: "Marketing & CRO", categories: ["SEO", "GOOGLE ADS", "TIKTOK ADS", "CRO & GROWTH"] },
  { id: "ecommerce", label: "Ecommerce", categories: ["ECOMMERCE", "DROPSHIPPING", "FAIRE"] },
  { id: "awards", label: "Awards", categories: ["AWARDS"] },
] as const;
export type BlogFilterId = (typeof blogFilters)[number]["id"];
export function filterBlogPosts(id: string): readonly BlogPost[] {
  const f = blogFilters.find(x => x.id === id);
  if (!f || f.id === "all") return blogPosts;
  return blogPosts.filter(p => (f.categories as readonly string[]).includes(p.category));
}
