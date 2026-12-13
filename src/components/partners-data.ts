import shopify from "@/assets/platform-shopify.webp.asset.json";
import replo from "@/assets/platform-replo.svg.asset.json";
import gemPages from "@/assets/platform-gempages.svg.asset.json";
import klaviyo from "@/assets/platform-klaviyo.svg.asset.json";
import kommo from "@/assets/platform-kommo.svg.asset.json";
import loox from "@/assets/platform-loox.svg.asset.json";
import lovable from "@/assets/platform-lovable.svg.asset.json";
import gridPixel from "@/assets/platform-gridpixel.webp.asset.json";
import debutify from "@/assets/platform-debutify.svg.asset.json";
import figma from "@/assets/platform-figma.svg.asset.json";
import chatGPT from "@/assets/platform-chatgpt.svg.asset.json";
import claude from "@/assets/platform-claude.svg.asset.json";
import heatmap from "@/assets/platform-heatmap.svg.asset.json";
import meta from "@/assets/platform-meta.svg.asset.json";
import google from "@/assets/trust-google.svg.asset.json";

export type Partner = {
  id: string;
  name: string;
  category: string;
  description: string;
  href: string;
  logo: string;
};

export const officialPartners: Partner[] = [
  {
    id: "shopify",
    name: "Shopify",
    category: "ECOMMERCE",
    description: "The commerce platform at the center of our work. We design, build, optimize, and develop ecommerce experiences for Shopify brands.",
    href: "https://www.shopify.com/",
    logo: shopify.url,
  },
  {
    id: "replo",
    name: "Replo",
    category: "LANDING PAGES",
    description: "A visual development platform we use to create high-converting Shopify landing pages and storefront experiences.",
    href: "https://www.replo.app/",
    logo: replo.url,
  },
  {
    id: "gempages",
    name: "GemPages",
    category: "PAGE BUILDER",
    description: "A Shopify page-building platform we use for flexible landing pages, product experiences, and storefront optimization.",
    href: "https://gempages.net/",
    logo: gemPages.url,
  },
  {
    id: "klaviyo",
    name: "Klaviyo",
    category: "RETENTION",
    description: "A customer engagement platform used across ecommerce retention, lifecycle marketing, and customer communication.",
    href: "https://www.klaviyo.com/",
    logo: klaviyo.url,
  },
  {
    id: "kommo",
    name: "Kommo",
    category: "CRM",
    description: "A CRM and sales automation platform that supports customer relationship management and growth workflows.",
    href: "https://www.kommo.com/",
    logo: kommo.url,
  },
  {
    id: "loox",
    name: "Loox",
    category: "SOCIAL PROOF",
    description: "A Shopify-focused review platform used to help ecommerce brands showcase customer experiences and social proof.",
    href: "https://loox.app/",
    logo: loox.url,
  },
  {
    id: "lovable",
    name: "Lovable",
    category: "AI DEVELOPMENT",
    description: "An AI-powered development platform we use to rapidly prototype and build modern digital products and ecommerce systems.",
    href: "https://lovable.dev/",
    logo: lovable.url,
  },
  {
    id: "grid-pixel",
    name: "Grid & Pixel",
    category: "ECOMMERCE",
    description: "A commerce-focused technology partner within our broader ecommerce ecosystem.",
    href: "https://www.gridandpixel.com/",
    logo: gridPixel.url,
  },
  {
    id: "debutify",
    name: "Debutify",
    category: "SHOPIFY THEME",
    description: "A conversion-focused Shopify theme platform we use to build fast, high-performing storefronts.",
    href: "https://debutify.com/?ref=theoremteam",
    logo: debutify.url,
  },
];

export type ToolkitTool = {
  id: string;
  name: string;
  category: string;
  logo: string;
};

export const toolkitTools: ToolkitTool[] = [
  { id: "figma", name: "Figma", category: "Design", logo: figma.url },
  { id: "chatgpt", name: "ChatGPT", category: "AI", logo: chatGPT.url },
  { id: "claude", name: "Claude", category: "AI", logo: claude.url },
  { id: "heatmap", name: "Heatmap", category: "Analytics", logo: heatmap.url },
  { id: "meta", name: "Meta", category: "Advertising", logo: meta.url },
  { id: "google", name: "Google", category: "Search & Analytics", logo: google.url },
];
