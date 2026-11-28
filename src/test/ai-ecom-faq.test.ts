import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { aiEcomFaqItems } from "@/components/ai-ecom-faq-data";

const route = readFileSync(resolve(process.cwd(), "src/routes/ai-ecom.tsx"), "utf8");

describe("AI Ecom Common Questions section", () => {
  it("shows the six supplied questions in the supplied order", () => {
    expect(aiEcomFaqItems.map((item) => item.q)).toEqual([
      "What can you build with AI for my ecommerce business?",
      "What is Agentic Commerce and how can it help my store?",
      "Can you build custom AI workflows for my ecommerce team?",
      "Can you build AI-powered pages and storefronts with Lovable?",
      "Can you help us use ChatGPT for ecommerce advertising?",
      "Can you connect AI to our existing ecommerce tools and workflows?",
    ]);
  });

  it("keeps every answer in the owner-supplied wording", () => {
    expect(aiEcomFaqItems.map((item) => item.a)).toEqual([
      "We build practical AI systems around real ecommerce needs — including agentic commerce experiences, AI-powered advertising, custom workflows, and AI-built storefront experiences.",
      "Agentic commerce uses AI to help customers discover products, compare options, get recommendations, and move closer to purchase. We build these experiences around your products, customers, and ecommerce goals.",
      "Yes. We can automate repetitive tasks such as product research, content workflows, reporting, customer operations, and other processes using AI and the tools your team already uses.",
      "Yes. We use modern AI development tools such as Lovable to design and build custom ecommerce experiences, internal tools, landing pages, and storefront interfaces faster.",
      "Yes. We can build AI-powered advertising workflows around product research, creative concepts, ad copy, campaign workflows, and testing — helping your team move faster without replacing your existing advertising strategy.",
      "Yes. We can connect AI systems to the tools and workflows your business already uses, creating a more connected system instead of forcing your team to work from another disconnected platform.",
    ]);
  });

  it("renders the section on the AI Ecom page with the Contact link", () => {
    expect(route).toContain("aiEcomFaqItems");
    expect(route).toContain("contactLink");
  });
});
