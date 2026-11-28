import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { aiEcomFaqItems } from "@/components/ai-ecom-faq-data";

const route = readFileSync(resolve(process.cwd(), "src/routes/ai-ecom.tsx"), "utf8");

describe("AI Ecom Common Questions section", () => {
  it("shows the six supplied questions in the supplied order", () => {
    expect(aiEcomFaqItems.map((item) => item.q)).toEqual([
      "What makes a Shopify landing page different from a normal Shopify page?",
      "Do you build landing pages for paid advertising?",
      "Can you build product landing pages?",
      "Can you build landing pages in Replo?",
      "Can you work with our existing Shopify store?",
      "How do you make sure the landing page converts?",
    ]);
  });

  it("keeps every answer from the approved landing-page wording", () => {
    expect(aiEcomFaqItems.map((item) => item.a)).toEqual([
      "A landing page is built around one audience, offer, and desired action. Unlike a general store page, it removes unnecessary distractions and focuses the message, proof, and CTA on a specific conversion goal.",
      "Yes. We can shape the page around the campaign message, audience intent, and offer so the experience feels consistent with the ad that brought the visitor there.",
      "Yes. Product landing pages can focus on benefits, product storytelling, social proof, objections, trust, and a clear path toward purchase.",
      "Yes, when it fits the project. We use Replo for flexible Shopify landing pages, custom sections, responsive layouts, and faster campaign iteration.",
      "Yes. We can build within your existing Shopify setup and keep the landing page aligned with your products, brand, storefront, and customer journey.",
      "Measure the action the page was built to earn, such as purchases, leads, sign-ups, or applications. Analytics can then be used to review conversion behavior and identify opportunities for iteration.",
    ]);
  });

  it("renders the section on the AI Ecom page with the Contact link", () => {
    expect(route).toContain("aiEcomFaqItems");
    expect(route).toContain("contactLink");
  });
});
