export type AiEcomBuildItem = { n: string; title: string; body: string };

export const aiEcomBuildContent = {
  eyebrow: "WHAT WE BUILD",
  heading: ["AI SYSTEMS FOR THE NEXT", "GENERATION OF ECOMMERCE."],
  intro: "We build practical AI systems that help ecommerce brands sell smarter, automate repetitive work, and create better customer experiences.",
  items: [
    { n: "01", title: "AGENTIC COMMERCE", body: "AI-powered commerce experiences that help customers discover, compare, and buy products." },
    { n: "02", title: "CHATGPT ADS", body: "AI-powered advertising workflows for product discovery, creative generation, testing, and campaign growth." },
    { n: "03", title: "CUSTOM AI WORKFLOWS", body: "Custom AI systems that automate repetitive ecommerce tasks and connect the tools your team already uses." },
    { n: "04", title: "AI PAGE DESIGN", body: "AI-powered ecommerce pages and storefront experiences designed and built with modern tools like Lovable." },
  ],
} as const;
