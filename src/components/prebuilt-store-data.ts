import dualMobile from "@/assets/prebuilt-store-dual-mobile.png.asset.json";
import fashionMobile from "@/assets/prebuilt-store-fashion-mobile.png.asset.json";
import primePulseMobile from "@/assets/prebuilt-store-prime-pulse-mobile.png.asset.json";

export interface PrebuiltStoreImage {
  id: string;
  src: string;
  alt: string;
  label: string;
  width: number;
  height: number;
}

export interface PrebuiltPackage {
  id: string;
  name: string;
  description: string;
  price: number;
  previousPrice: number | null;
  features: readonly string[];
}

export const prebuiltHero = {
  eyebrow: "PRE-BUILT SHOPIFY STORE",
  title: "Launch Your Shopify Store Without Starting From Scratch.",
  description: "A professionally designed Shopify store, ready to customize, launch, and start selling — without spending weeks building everything from zero.",
  trust: ["Built for Shopify", "Conversion-focused design", "Mobile optimized", "Ready to customize"],
} as const;

export const prebuiltStoreImages: [PrebuiltStoreImage, ...PrebuiltStoreImage[]] = [
  {
    id: "dual-mobile",
    src: dualMobile.url,
    alt: "YourFashionDiva and PrimePulseX Shopify storefronts displayed on two mobile phones",
    label: "Dual mobile storefront preview",
    width: 940,
    height: 788,
  },
  {
    id: "fashion-mobile",
    src: fashionMobile.url,
    alt: "YourFashionDiva mobile Shopify storefront",
    label: "YourFashionDiva mobile storefront",
    width: 300,
    height: 685,
  },
  {
    id: "prime-pulse-mobile",
    src: primePulseMobile.url,
    alt: "PrimePulseX mobile Shopify storefront",
    label: "PrimePulseX mobile storefront",
    width: 305,
    height: 625,
  },
];

export const prebuiltPackages: [PrebuiltPackage, ...PrebuiltPackage[]] = [
  {
    id: "one-product",
    name: "ONE PRODUCT STORE",
    description: "For brands selling one primary product.",
    price: 350,
    previousPrice: null,
    features: ["Shopify storefront", "Homepage", "Product page", "Mobile optimization", "Basic conversion setup", "Ready to customize"],
  },
  {
    id: "twenty-five-products",
    name: "25 PRODUCT STORE",
    description: "For brands launching a larger catalog.",
    price: 499,
    previousPrice: null,
    features: ["Shopify storefront", "Up to 25 products", "Homepage", "Collection structure", "Product page templates", "Mobile optimization", "Conversion-focused UX"],
  },
  {
    id: "hundred-products",
    name: "100 PRODUCT STORE",
    description: "For larger catalogs.",
    price: 799,
    previousPrice: null,
    features: ["Shopify storefront", "Up to 100 products", "Homepage", "Collection structure", "Product page templates", "Mobile optimization", "Conversion-focused UX"],
  },
];

export const prebuiltNiches = [
  "Beauty & Skincare",
  "Fashion",
  "Health & Wellness",
  "Home & Lifestyle",
  "Jewelry",
  "Food & Beverage",
  "Fitness",
  "Pet",
  "Other",
] as const;

export const prebuiltCheckout = {
  url: null as string | null,
  label: "GET YOUR STORE",
  note: "Secure checkout is coming soon. No payment is taken on this page yet.",
} as const;

export const prebuiltIncluded = [
  { title: "Shopify Store Setup", description: "A professionally structured Shopify storefront ready for customization." },
  { title: "Conversion-Focused Design", description: "Layouts designed around clear product presentation, trust, and purchase intent." },
  { title: "Mobile Optimization", description: "A responsive experience designed for customers shopping on phones." },
  { title: "Product Pages", description: "High-converting product page structure built around the information customers need." },
  { title: "Homepage", description: "A polished storefront homepage designed to communicate the brand and offer clearly." },
  { title: "Store Structure", description: "Collections, navigation, sections, and supporting storefront structure organized for growth." },
  { title: "Basic Performance Setup", description: "A lightweight storefront foundation designed with speed and usability in mind." },
  { title: "Launch Guidance", description: "Clear guidance for customizing and preparing the store for launch." },
] as const;

export const prebuiltSteps = [
  { number: "01", title: "CHOOSE YOUR STORE", description: "Select the store package and niche that fits your business." },
  { number: "02", title: "CUSTOMIZE YOUR BRAND", description: "We adapt the store around your branding, products, content, and visual direction." },
  { number: "03", title: "LAUNCH & SELL", description: "Your Shopify store is prepared for launch so you can start selling." },
] as const;

export const prebuiltReasons = [
  { number: "01", title: "START FASTER", description: "Skip the blank canvas and start with a professionally designed foundation." },
  { number: "02", title: "SPEND LESS", description: "Avoid the cost and time involved in building every storefront component from scratch." },
  { number: "03", title: "CUSTOMIZE YOUR WAY", description: "Your store is a starting point, not a limitation. Adapt the design, products, colors, content, and structure around your brand." },
] as const;

export interface PrebuiltFaq {
  id: string;
  question: string;
  answer: string;
  link?: { label: string; href: "/refund-policy" };
}

export const prebuiltFaqs: [PrebuiltFaq, ...PrebuiltFaq[]] = [
  { id: "complete-store", question: "Is this a complete Shopify store?", answer: "Yes. Each package provides a professionally structured Shopify storefront with the pages and store structure listed in your selected package. Product capacity and supporting templates vary by package." },
  { id: "branding", question: "Can I change the colors and branding?", answer: "Yes. The store is ready to customize around your branding, colors, content, products, and visual direction." },
  { id: "own-products", question: "Can I add my own products?", answer: "Yes. Your products and content can be added within the scope of your chosen package, and the catalog can grow afterward." },
  { id: "choose-niche", question: "Can I choose my niche?", answer: "Yes. Choose the closest niche in the store configurator. If your business does not fit a listed category, choose Other and discuss the direction with the team." },
  { id: "shopify-required", question: "Do I need Shopify before purchasing?", answer: "You can begin the conversation before your Shopify account is ready. A Shopify account will be needed for your store to launch, and the team can guide you through the next steps." },
  { id: "shopify-included", question: "Is Shopify included in the price?", answer: "No. Shopify subscription fees and other third-party costs are separate from the store package price unless expressly included in a written agreement." },
  { id: "customization", question: "Can you customize the store for my brand?", answer: "Yes. Customization around your branding, products, content, and visual direction is part of the pre-built store process. Any work beyond the selected package scope should be agreed before it begins." },
  { id: "timeline", question: "How long does customization take?", answer: "Timing depends on the selected package, number of products, content readiness, customization scope, and feedback. Theorem Team will confirm a realistic timeline after reviewing your requirements rather than promise an arbitrary date." },
  { id: "more-products", question: "Can I add more products later?", answer: "Yes. You can expand your catalog after launch. Work outside the selected package's included scope may require a separate quote." },
  { id: "additional-pages", question: "Can I request additional pages?", answer: "Yes. Additional pages can be discussed with the team and included in an agreed scope and quote where they go beyond your selected package." },
  { id: "responsive", question: "Is the store mobile responsive?", answer: "Yes. Mobile optimization is included in every package, with layouts designed for customers shopping on phones as well as larger screens." },
  { id: "domain", question: "Can I use my own domain?", answer: "Yes. Your own domain can be connected to your Shopify store. Domain registration and related third-party fees are separate." },
  { id: "support", question: "Do you provide support after purchase?", answer: "Launch guidance is included. Any ongoing support beyond the agreed package scope should be confirmed with Theorem Team in writing so expectations stay clear." },
  {
    id: "refund",
    question: "Can I request a refund?",
    answer: "Refund requests are governed by Theorem Team's Refund Policy. Digital products are generally non-refundable after access or delivery, and service payments are generally non-refundable once work has commenced, subject to the policy's limited circumstances and applicable law. Requests should be made within 7 days; submitting a request does not guarantee a refund.",
    link: { label: "READ THE REFUND POLICY", href: "/refund-policy" },
  },
];

export const prebuiltSections = {
  included: { eyebrow: "WHAT YOU GET", title: "Everything You Need To Start Selling." },
  how: { eyebrow: "HOW IT WORKS", title: "From Store Template To Live Store In Three Steps." },
  why: {
    eyebrow: "WHY PRE-BUILT",
    title: "Why Spend Weeks Building What You Can Start With?",
    description: "Starting a Shopify store from a blank canvas can take time, money, and countless design decisions. A pre-built store gives you a proven starting point — so you can focus more of your energy on your products, customers, and growth.",
  },
  showcase: {
    eyebrow: "INSIDE THE STORE",
    title: "Designed To Look Like A Real Brand.",
    description: "Real supplied storefront imagery, presented without invented analytics or unsupported performance claims.",
  },
  faq: {
    eyebrow: "COMMON QUESTIONS",
    title: "Everything You Need To Know Before You Buy.",
    description: "Clear answers about customization, Shopify, products, domains, support, and refunds.",
  },
  labels: {
    chooseStore: "Choose Your Store",
    chooseNiche: "Choose Your Niche",
    buyCaption: "Shopify-ready · Built for customization",
    secureCheckout: "Secure checkout coming soon",
    shopifyCompatible: "Shopify compatible",
    mobileOptimized: "Mobile optimized",
    conversionFocused: "Conversion-focused",
  },
} as const;

export const prebuiltFinalCta = {
  eyebrow: "READY TO LAUNCH?",
  title: "Your Shopify Store Doesn't Have To Start From Zero.",
  description: "Start with a professionally built foundation, customize it around your brand, and get closer to launch without the usual weeks of design and development.",
  primaryLabel: "GET YOUR STORE",
  secondaryLabel: "TALK TO THE TEAM",
} as const;

export function formatPrebuiltPrice(price: number) {
  return `$${price.toLocaleString("en-US")}`;
}
