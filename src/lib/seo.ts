import theoremLogo from "@/assets/theorem-team-logo.png.asset.json";
import founderPortrait from "@/assets/remilekun-editorial-halftone.png.asset.json";
import { reviewPlatforms } from "@/components/review-platforms-data";
import { socialProfiles } from "@/components/social-profiles-data";
import { getPageShareImage, siteShareImage, type ShareImage } from "@/lib/seo-share-images";

export const SITE_URL = "https://www.theoremteam.net";
export const SITE_NAME = "Theorem Team";
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const FOUNDER_ID = `${SITE_URL}/about#remilekun-adeagbo`;

type JsonLd = Record<string, unknown>;
export type SeoImage = { url: string; width: number; height: number; alt: string };
export type SeoBreadcrumb = { name: string; path: string };

export type SeoOptions = {
  title: string;
  description: string;
  path: string;
  image?: SeoImage;
  type?: "website" | "article";
  robots?: string;
  webPageType?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
  breadcrumbs?: readonly SeoBreadcrumb[];
  schemas?: readonly JsonLd[];
  mainEntityId?: string;
  publishedTime?: string;
  modifiedTime?: string;
};

export function absoluteSiteUrl(value: string): string {
  if (/^https?:\/\//.test(value)) return value;
  return `${SITE_URL}${value.startsWith("/") ? value : `/${value}`}`;
}

export function createImageObject(image: SeoImage): JsonLd {
  const url = absoluteSiteUrl(image.url);
  return {
    "@type": "ImageObject",
    "@id": `${url}#image`,
    "url": url,
    "contentUrl": url,
    "caption": image.alt,
    "width": image.width,
    "height": image.height,
  };
}

export function createSeoHead(options: SeoOptions) {
  const {
    title,
    description,
    path,
    type = "website",
    robots = "index, follow",
    webPageType = "WebPage",
    schemas = [],
    publishedTime,
    modifiedTime,
  } = options;
  const canonical = absoluteSiteUrl(path);
  const image = options.image ?? getPageShareImage(path) ?? siteShareImage;
  const pageId = `${canonical}#webpage`;
  const breadcrumbs = options.breadcrumbs ?? (path === "/" ? [] : [
    { name: "Home", path: "/" },
    { name: title, path },
  ]);
  const meta: Record<string, string>[] = [
    { title },
    { name: "description", content: description },
    { name: "robots", content: robots },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: canonical },
    { property: "og:type", content: type },
    { property: "og:site_name", content: SITE_NAME },
    { name: "twitter:card", content: image ? "summary_large_image" : "summary" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
  ];
  if (image) {
    const imageUrl = absoluteSiteUrl(image.url);
    meta.push(
      { property: "og:image", content: imageUrl },
      { property: "og:image:secure_url", content: imageUrl },
      { property: "og:image:width", content: String(image.width) },
      { property: "og:image:height", content: String(image.height) },
      { property: "og:image:alt", content: image.alt },
      { name: "twitter:image", content: imageUrl },
      { name: "twitter:image:alt", content: image.alt },
    );
  }
  if (publishedTime) meta.push({ property: "article:published_time", content: publishedTime });
  if (modifiedTime) meta.push({ property: "article:modified_time", content: modifiedTime });

  const graph: JsonLd[] = [{
    "@type": webPageType,
    "@id": pageId,
    "url": canonical,
    "name": title,
    "description": description,
    "inLanguage": "en",
    "isPartOf": { "@id": WEBSITE_ID },
    "about": { "@id": ORGANIZATION_ID },
    ...(image ? { "primaryImageOfPage": createImageObject(image) } : {}),
    ...(breadcrumbs.length > 1 ? { "breadcrumb": { "@id": `${canonical}#breadcrumb` } } : {}),
    ...(options.mainEntityId ? { "mainEntity": { "@id": options.mainEntityId } } : {}),
  }];
  if (breadcrumbs.length > 1) {
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${canonical}#breadcrumb`,
      "itemListElement": breadcrumbs.map((item, index) => ({
        "@type": "ListItem",
        "position": index + 1,
        "name": item.name,
        "item": absoluteSiteUrl(item.path),
      })),
    });
  }
  graph.push(...schemas);

  return {
    meta,
    links: [{ rel: "canonical", href: canonical }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }) }],
  };
}

export function createServiceSchema(input: { name: string; description: string; path: string }): JsonLd {
  const url = absoluteSiteUrl(input.path);
  return {
    "@type": "Service",
    "@id": `${url}#service`,
    "name": input.name,
    "description": input.description,
    "url": url,
    "serviceType": input.name,
    "provider": { "@id": ORGANIZATION_ID },
    "areaServed": [
      { "@type": "Country", "name": "Nigeria" },
      { "@type": "Place", "name": "Africa" },
      { "@type": "Place", "name": "Worldwide" },
    ],
  };
}

export function createBlogPostingSchema(input: {
  title: string;
  description: string;
  path: string;
  image: SeoImage;
  author: string;
  authorId?: string;
  publishedDate: string;
  modifiedDate?: string;
  section: string;
  tags: readonly string[];
  wordCount: number;
}): JsonLd {
  const url = absoluteSiteUrl(input.path);
  return {
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    "headline": input.title,
    "description": input.description,
    "url": url,
    "image": { "@id": `${absoluteSiteUrl(input.image.url)}#image` },
    "author": input.authorId
      ? { "@type": "Person", "name": input.author, "@id": input.authorId }
      : { "@type": "Organization", "name": input.author, "@id": ORGANIZATION_ID },
    "publisher": { "@id": ORGANIZATION_ID },
    "datePublished": input.publishedDate,
    ...(input.modifiedDate ? { "dateModified": input.modifiedDate } : {}),
    "mainEntityOfPage": { "@id": `${url}#webpage` },
    "articleSection": input.section,
    "keywords": input.tags.join(", "),
    "wordCount": input.wordCount,
    "inLanguage": "en",
  };
}

export function createCaseStudySchema(input: {
  title: string;
  description: string;
  path: string;
  image?: SeoImage;
  clientName: string;
  serviceName: string;
  servicePath: string;
}): JsonLd {
  const url = absoluteSiteUrl(input.path);
  return {
    "@type": "Article",
    "@id": `${url}#article`,
    "headline": input.title,
    "description": input.description,
    "url": url,
    ...(input.image ? { "image": { "@id": `${absoluteSiteUrl(input.image.url)}#image` } } : {}),
    "author": { "@id": ORGANIZATION_ID },
    "publisher": { "@id": ORGANIZATION_ID },
    "mainEntityOfPage": { "@id": `${url}#webpage` },
    "articleSection": input.serviceName,
    "about": { "@type": "Organization", "name": input.clientName },
    "mentions": {
      "@type": "Service",
      "name": input.serviceName,
      "url": absoluteSiteUrl(input.servicePath),
      "provider": { "@id": ORGANIZATION_ID },
    },
    "inLanguage": "en",
  };
}

const organizationSameAs = [
  ...Object.values(socialProfiles),
  ...reviewPlatforms.map((platform) => platform.profileHref),
];

export const globalStructuredDataScript = {
  type: "application/ld+json",
  children: JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORGANIZATION_ID,
        "name": SITE_NAME,
        "legalName": "THEOREM TEAM LTD",
        "url": `${SITE_URL}/`,
        "description": "Theorem Team is a Shopify-focused ecommerce agency helping ambitious brands design, build, and optimize better digital experiences.",
        "logo": createImageObject({ url: theoremLogo.url, width: 379, height: 128, alt: "Theorem Team logo" }),
        "email": "info@theoremteam.net",
        "foundingDate": "2022",
        "founder": { "@id": FOUNDER_ID },
        "contactPoint": {
          "@type": "ContactPoint",
          "contactType": "Customer enquiries",
          "email": "info@theoremteam.net",
          "url": absoluteSiteUrl("/contact"),
        },
        "sameAs": organizationSameAs,
        "areaServed": [
          { "@type": "Country", "name": "Nigeria" },
          { "@type": "Place", "name": "Africa" },
          { "@type": "Place", "name": "Worldwide" },
        ],
        "knowsAbout": [
          "Shopify design",
          "Shopify development",
          "Ecommerce conversion optimization",
          "Shopify landing pages",
          "Retention marketing",
          "AI ecommerce",
        ],
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        "name": SITE_NAME,
        "url": `${SITE_URL}/`,
        "publisher": { "@id": ORGANIZATION_ID },
        "inLanguage": "en",
      },
      {
        "@type": "Person",
        "@id": FOUNDER_ID,
        "name": "Remilekun Adeagbo",
        "jobTitle": "Founder & Team Lead",
        "url": absoluteSiteUrl("/about"),
        "image": absoluteSiteUrl(founderPortrait.url),
        "worksFor": { "@id": ORGANIZATION_ID },
        "sameAs": ["https://x.com/CaptainTheorem", "https://www.linkedin.com/in/captaintheorem/"],
      },
    ],
  }),
};
