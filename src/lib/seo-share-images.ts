import about from "@/assets/share-about.jpg.asset.json";
import buildWithUs from "@/assets/share-build-with-us.jpg.asset.json";
import blog from "@/assets/share-blog.jpg.asset.json";
import shopifyBuild from "@/assets/share-shopify-build.png.asset.json";
import landingPages from "@/assets/share-landing-pages.png.asset.json";
import aiEcom from "@/assets/share-ai-ecom.png.asset.json";
import retention from "@/assets/share-retention.png.asset.json";
import cro from "@/assets/share-cro.png.asset.json";
import prebuiltStore from "@/assets/share-prebuilt-store.png.asset.json";
import caseStudies from "@/assets/share-case-studies.png.asset.json";
import awards from "@/assets/share-awards.png.asset.json";
import partners from "@/assets/share-partners.png.asset.json";
import findReviewUs from "@/assets/share-find-review-us.png.asset.json";
import bathSavvy from "@/assets/share-case-bath-savvy-naturals.png.asset.json";
import candyStore from "@/assets/share-case-2-kids-candy-store.png.asset.json";
import krazyKats from "@/assets/share-case-3-krazy-kats-diamond-art.jpg.asset.json";
import styleInEverySpace from "@/assets/share-case-styleineveryspace.png.asset.json";
import sitePreview from "@/assets/share-social-preview.png.asset.json";

export type ShareImage = {
  url: string;
  width: 1200;
  height: 630;
  alt: string;
};

const image = (asset: { url: string }, alt: string): ShareImage => ({ url: asset.url, width: 1200, height: 630, alt });

// The owner-supplied brand card shown whenever Theorem Team is shared.
export const siteShareImage: ShareImage = image(
  sitePreview,
  "Theorem Team — We don't just build stores. We build better commerce. Shopify Partner.",
);

// Page-specific 1200×630 renditions of meaningful imagery already shown on each page.
const pageShareImages: Record<string, ShareImage> = {
  "/": siteShareImage,
  "/about": image(about, "Remilekun Adeagbo, Founder and Team Lead of Theorem Team"),
  "/build-with-us": image(buildWithUs, "Remilekun Adeagbo, Founder and Team Lead of Theorem Team"),
  "/blog": image(blog, "Remilekun Adeagbo, Founder and Team Lead of Theorem Team"),
  "/shopify-build": image(shopifyBuild, "Haircare Shopify storefront designed by Theorem Team"),
  "/landing-pages": image(landingPages, "Shopify landing page design examples by Theorem Team"),
  "/ai-ecom": image(aiEcom, "Theorem Team AI ecommerce character"),
  "/services/retention": image(retention, "Ecommerce retention workflow dashboard"),
  "/services/cro": image(cro, "Returning customer rate and conversion analytics"),
  "/pre-built-store": image(prebuiltStore, "Pre-built Shopify storefronts displayed on two mobile phones"),
  "/case-studies": image(caseStudies, "Bath Savvy Naturals ecommerce case study"),
  "/awards": image(awards, "Theorem Team TechBehemoths 2024 E-Commerce Development award"),
  "/partners": image(partners, "Shopify Partner artwork"),
  "/find-review-us": image(findReviewUs, "Clutch logo"),
};

const caseStudyShareImages: Record<string, ShareImage> = {
  "bath-savvy-naturals": image(bathSavvy, "Bath Savvy Naturals product and ecommerce case study"),
  "2-kids-candy-store": image(candyStore, "2 Kids Candy Store products and landing page case study"),
  "3-krazy-kats-diamond-art": image(krazyKats, "3 Krazy Kats Diamond Art ecommerce case study"),
  "styleineveryspace": image(styleInEverySpace, "StyleInEverySpace ecommerce app case study"),
};

export function getPageShareImage(path: string): ShareImage | undefined {
  return pageShareImages[path];
}

export function getCaseStudyShareImage(slug: string): ShareImage | undefined {
  return caseStudyShareImages[slug];
}
