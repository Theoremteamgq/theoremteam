import africanExcellence from "@/assets/african-excellence-wordmark.png.asset.json";
import clutchEcommerce2026 from "@/assets/clutch-top-e-commerce-developers-nigeria-2026.svg.asset.json";
import clutchWeb2026 from "@/assets/clutch-top-web-developers-nigeria-2026.svg.asset.json";
import clutchShopifyNigeria2026 from "@/assets/clutch-top-shopify-company-nigeria-2026.svg.asset.json";
import clutchShopify2026 from "@/assets/clutch-top-shopify-company-2026.svg.asset.json";
import tb2026Ecommerce from "@/assets/techbehemoths-2026-ecommerce-development.png.asset.json";
import tb2026WebDesign from "@/assets/techbehemoths-2026-web-design.png.asset.json";
import tb2026Wordpress from "@/assets/techbehemoths-2026-wordpress.png.asset.json";
import tb2024Ecommerce from "@/assets/techbehemoths-2024-ecommerce-development.webp.asset.json";
import tb2024WebDesign from "@/assets/techbehemoths-2024-web-design.webp.asset.json";
import tb2024Wordpress from "@/assets/techbehemoths-2024-wordpress.webp.asset.json";
import tb2025Ecommerce from "@/assets/techbehemoths-2025-ecommerce-development.webp.asset.json";
import tb2025WebDesign from "@/assets/techbehemoths-2025-web-design.webp.asset.json";
import tb2025Wordpress from "@/assets/techbehemoths-2025-wordpress.webp.asset.json";

export type RecognitionAward = {
  id: string;
  name: string;
  imageUrl: string;
  width: number;
  height: number;
};

export const awardBadges: readonly RecognitionAward[] = [
  {
    id: "techbehemoths-2026-ecommerce",
    name: "TechBehemoths Awards 2026 Winner — E-Commerce Development",
    imageUrl: tb2026Ecommerce.url,
    width: 970,
    height: 763,
  },
  {
    id: "techbehemoths-2026-web-design",
    name: "TechBehemoths Awards 2026 Winner — Web Design",
    imageUrl: tb2026WebDesign.url,
    width: 970,
    height: 763,
  },
  {
    id: "techbehemoths-2026-wordpress",
    name: "TechBehemoths Awards 2026 Winner — WordPress",
    imageUrl: tb2026Wordpress.url,
    width: 970,
    height: 763,
  },
  {
    id: "clutch-shopify-nigeria-2026",
    name: "Clutch — Top Shopify Company Nigeria 2026",
    imageUrl: clutchShopifyNigeria2026.url,
    width: 999,
    height: 1080,
  },
  {
    id: "clutch-shopify-2026",
    name: "Clutch — Top Shopify Company 2026",
    imageUrl: clutchShopify2026.url,
    width: 999,
    height: 1080,
  },
  {
    id: "clutch-web-2026",
    name: "Clutch — Top Web Developers Nigeria 2026",
    imageUrl: clutchWeb2026.url,
    width: 999,
    height: 1080,
  },
  {
    id: "techbehemoths-2025-ecommerce",
    name: "TechBehemoths Awards 2025 Winner — E-Commerce Development",
    imageUrl: tb2025Ecommerce.url,
    width: 997,
    height: 1009,
  },
  {
    id: "african-excellence",
    name: "African Excellence",
    imageUrl: africanExcellence.url,
    width: 443,
    height: 277,
  },
  {
    id: "techbehemoths-2024-wordpress",
    name: "TechBehemoths Awards 2024 Winner — WordPress",
    imageUrl: tb2024Wordpress.url,
    width: 997,
    height: 1009,
  },
  {
    id: "clutch-ecommerce-2026",
    name: "Clutch — Top E-Commerce Developers Nigeria 2026",
    imageUrl: clutchEcommerce2026.url,
    width: 999,
    height: 1080,
  },
  {
    id: "techbehemoths-2025-web-design",
    name: "TechBehemoths Awards 2025 Winner — Web Design",
    imageUrl: tb2025WebDesign.url,
    width: 997,
    height: 1009,
  },
  {
    id: "techbehemoths-2024-ecommerce",
    name: "TechBehemoths Awards 2024 Winner — E-Commerce Development",
    imageUrl: tb2024Ecommerce.url,
    width: 997,
    height: 1009,
  },
  {
    id: "techbehemoths-2025-wordpress",
    name: "TechBehemoths Awards 2025 Winner — WordPress",
    imageUrl: tb2025Wordpress.url,
    width: 997,
    height: 1009,
  },
  {
    id: "techbehemoths-2024-web-design",
    name: "TechBehemoths Awards 2024 Winner — Web Design",
    imageUrl: tb2024WebDesign.url,
    width: 997,
    height: 1009,
  },
];
