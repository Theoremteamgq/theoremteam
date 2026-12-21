import { createFileRoute } from "@tanstack/react-router";
import { allBlogArticles } from "../components/blog-posts-data";
import { caseStudies } from "../components/case-studies-data";
import { SITE_URL } from "../lib/seo";

const base = SITE_URL;
export const staticPaths = [
  "/", "/about", "/contact", "/build-with-us", "/free-shopify-audit", "/awards", "/faq", "/roi-calculator",
  "/blog", "/case-studies", "/partners", "/find-review-us", "/pre-built-store", "/shopify-build", "/landing-pages",
  "/ai-ecom", "/services/retention", "/services/cro", "/terms-and-conditions", "/privacy-policy", "/refund-policy",
];

const escapeXml = (value: string) => value
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;")
  .replaceAll("'", "&apos;");

const absoluteUrl = (path: string) => `${base}${path.startsWith("/") ? path : `/${path}`}`;
const imageEntry = (image: { url: string; alt: string } | undefined) => image
  ? `\n    <image:image><image:loc>${escapeXml(absoluteUrl(image.url))}</image:loc><image:caption>${escapeXml(image.alt)}</image:caption></image:image>`
  : "";

type SitemapEntry = { path: string; image?: { url: string; alt: string } };

const entries: SitemapEntry[] = [
  ...staticPaths.map((path) => ({ path })),
  ...allBlogArticles.map((article) => ({
    path: `/blog/${article.slug}`,
    image: { url: article.featuredImage.src, alt: article.featuredImage.alt },
  })),
  ...caseStudies.map((study) => ({
    path: `/case-studies/${study.slug}`,
    image: { url: study.image, alt: study.imageAlt },
  })),
];

export function buildSitemapXml(): string {
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${entries.map(({ path, image }) => `  <url><loc>${escapeXml(absoluteUrl(path))}</loc>${imageEntry(image)}\n  </url>`).join("\n")}\n</urlset>\n`;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () => new Response(buildSitemapXml(), {
        headers: { "Content-Type": "application/xml" },
      }),
    },
  },
});
