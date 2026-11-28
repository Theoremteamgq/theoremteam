import { awardBadges } from "./award-badges";

const descriptions: Record<string, string> = {
  "E-Commerce Development": "TechBehemoths recognition for Theorem Team’s ecommerce development work. This category highlights the creation and development of online shopping experiences.",
  "WordPress": "TechBehemoths recognition for Theorem Team’s WordPress work. This category focuses on websites built using the WordPress platform.",
  "Web Design": "TechBehemoths recognition for Theorem Team’s web design work. This category highlights the design of digital interfaces and website experiences.",
};
export const awardsArchive = awardBadges.map(badge => {
  if (badge.id.startsWith("techbehemoths")) {
    const category = badge.name.split(" — ")[1] ?? "";
    const year = badge.id.includes("2025") ? "2025" : "2024";
    return { ...badge, title: `TechBehemoths — ${category}`, metadata: `WINNER · ${year}`, description: descriptions[category] ?? "TechBehemoths industry recognition for Theorem Team.", href: "https://techbehemoths.com/company/theorem-team" };
  }
  if (badge.id.startsWith("clutch")) {
    if (badge.id.includes("shopify")) {
      const nigeria = badge.id.includes("nigeria");
      return { ...badge, title: nigeria ? "Top Shopify Company Nigeria" : "Top Shopify Company", metadata: nigeria ? "CLUTCH · 2026 · NIGERIA" : "CLUTCH · 2026", description: nigeria ? "Clutch recognition for Theorem Team as a Top Shopify Company in Nigeria for 2026." : "Clutch recognition for Theorem Team as a Top Shopify Company for 2026.", href: "https://clutch.co/profile/theorem-team" };
    }
    const ecommerce = badge.id.includes("ecommerce");
    return { ...badge, title: ecommerce ? "Top E-Commerce Developers Nigeria" : "Top Web Developers Nigeria", metadata: "CLUTCH · 2026 · NIGERIA", description: ecommerce ? "Clutch recognition highlighting Theorem Team in its Nigeria ecommerce development category. The badge identifies the company’s focus on developing online commerce experiences." : "Clutch recognition highlighting Theorem Team in its Nigeria web development category. The badge identifies the company’s work building websites and digital experiences.", href: "https://clutch.co/profile/theorem-team" };
  }
  return { ...badge, title: "African Excellence", metadata: "INDUSTRY RECOGNITION", description: "African Excellence recognition for Theorem Team.", href: null };
});