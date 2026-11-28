import bathSavvy from "@/assets/case-bath-savvy-product.png.asset.json";
import candyStore from "@/assets/case-2-kids-candy-product.png.asset.json";
import krazyKats from "@/assets/work-3-krazy-kats.jpg.asset.json";
import styleInEverySpace from "@/assets/work-style-in-every-space.png.asset.json";
import bathSavvyLogo from "@/assets/client-bath-savvy-naturals-mono.png.asset.json";
import candyLogo from "@/assets/client-2-kids-candy-store-mono.png.asset.json";
import krazyLogo from "@/assets/client-3-krazy-kats-mono.png.asset.json";
import styleLogo from "@/assets/client-style-in-every-space-mono.png.asset.json";

export const caseStudyFilters = ["ALL", "SHOPIFY", "CRO", "LANDING PAGES", "RETENTION", "APP DEVELOPMENT"] as const;
export type CaseStudyFilter = (typeof caseStudyFilters)[number];
export type CaseStudyService = Exclude<CaseStudyFilter, "ALL">;

export type CaseStudy = {
  slug: string; name: string; logo: string; image: string; category: string;
  service: CaseStudyService; result: string; title: string; description: string; location: string;
  serviceLabel: string; metrics: { value: string; label: string }[];
};

// Owner-supplied projects and results only; never add invented work or metrics.
export const caseStudies: CaseStudy[] = [
  { slug: "bath-savvy-naturals", serviceLabel: "Retention Marketing", metrics: [{ value: "+25%", label: "Increase in sales" }], name: "Bath Savvy Naturals", logo: bathSavvyLogo.url, image: bathSavvy.url, category: "Home & Lifestyle", service: "RETENTION", result: "+25% Increase In Sales", title: "How We Drove A +25% Increase In Sales For Bath Savvy Naturals", description: "Retention-focused ecommerce work designed to increase repeat sales and improve customer value.", location: "Ferndale, Michigan" },
  { slug: "2-kids-candy-store", serviceLabel: "Landing Page Revamp", metrics: [{ value: "+15%", label: "Increase in sales" }], name: "2 Kids Candy Store", logo: candyLogo.url, image: candyStore.url, category: "Food & Beverage", service: "LANDING PAGES", result: "+15% Increase In Sales", title: "How We Drove A +15% Increase In Sales For 2 Kids Candy Store", description: "A focused landing page revamp designed to improve the customer journey and turn more traffic into sales.", location: "Newport, OR" },
  { slug: "3-krazy-kats-diamond-art", serviceLabel: "DTC Website", metrics: [{ value: "+40%", label: "Increase" }], name: "3 Krazy Kats Diamond Art", logo: krazyLogo.url, image: krazyKats.url, category: "Arts & Crafts", service: "SHOPIFY", result: "+40% Increase", title: "How We Delivered A +40% Increase For 3 Krazy Kats Diamond Art", description: "A conversion-focused DTC ecommerce experience designed to improve the storefront and customer journey.", location: "USA" },
  { slug: "styleineveryspace", serviceLabel: "App Development", metrics: [{ value: "+10%", label: "Additional result" }], name: "StyleInEverySpace", logo: styleLogo.url, image: styleInEverySpace.url, category: "Home & Lifestyle", service: "APP DEVELOPMENT", result: "+10% Additional Result", title: "How We Delivered A +10% Additional Result For StyleInEverySpace", description: "A custom ecommerce technology project focused on improving the customer experience and functionality.", location: "UK" },
];

export function filterCaseStudies(filter: CaseStudyFilter, list: CaseStudy[] = caseStudies) {
  return filter === "ALL" ? list : list.filter((c) => c.service === filter);
}

export function getCaseStudy(slug: string) {
  const i = caseStudies.findIndex((c) => c.slug === slug);
  if (i < 0) return undefined;
  const n = caseStudies.length;
  return { study: caseStudies[i]!, previous: caseStudies[(i - 1 + n) % n]!, next: caseStudies[(i + 1) % n]! };
}
