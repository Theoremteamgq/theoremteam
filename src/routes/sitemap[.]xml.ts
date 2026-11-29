import { createFileRoute } from "@tanstack/react-router";
import { blogArticles } from "../components/blog-articles-data";

const base = "https://theoremteam.lovable.app";
const paths = ["/", "/about", "/contact", "/build-with-us", "/free-shopify-audit", "/awards", "/faq", "/roi-calculator", "/blog", ...blogArticles.map((article) => `/blog/${article.slug}`), "/case-studies", "/case-studies/bath-savvy-naturals", "/case-studies/2-kids-candy-store", "/case-studies/3-krazy-kats-diamond-art", "/case-studies/styleineveryspace", "/partners", "/find-review-us", "/pre-built-store", "/shopify-build", "/landing-pages", "/ai-ecom", "/services/retention", "/services/cro", "/terms-and-conditions", "/privacy-policy", "/refund-policy"];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () => new Response(
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map(p => `  <url><loc>${base}${p}</loc></url>`).join("\n")}\n</urlset>\n`,
        { headers: { "Content-Type": "application/xml" } },
      ),
    },
  },
});
