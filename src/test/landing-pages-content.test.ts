import { describe, expect, it } from "vitest";
import { landingComparison, landingFaqItems, landingFinalCta, landingHero, landingOffers, landingProcess, landingStack } from "@/components/landing-pages-data";

describe("Landing Pages service content", () => {
  it("uses the real published landing-page project in the hero", () => {
    expect(landingHero.visual.caseStudySlug).toBe("2-kids-candy-store");
  });

  it("keeps the four-step process", () => {
    expect(landingProcess.steps.map((step) => step.n)).toEqual(["01", "02", "03", "04"]);
  });

  it("contains the six requested landing-page build types", () => {
    expect(landingOffers.map((offer) => offer.cat)).toEqual([
      "CAMPAIGN PAGES",
      "PRODUCT LANDING PAGES",
      "OFFER PAGES",
      "COLLECTION LANDING PAGES",
      "LEAD GENERATION PAGES",
      "REPLO LANDING PAGES",
    ]);
  });

  it("limits the stack to Shopify, Figma and Replo", () => {
    expect(landingStack.map((tool) => tool.name)).toEqual(["Shopify", "Figma", "Replo"]);
  });

  it("uses the five requested comparison rows with Template Builder first", () => {
    expect(landingComparison.firstColumn).toBe("Template Builder");
    expect(landingComparison.rows.map((row) => row.label)).toEqual(["What gets built", "How it's structured", "Design", "Mobile", "After launch"]);
  });

  it("contains 15 unique landing-page questions", () => {
    expect(landingFaqItems).toHaveLength(15);
    expect(new Set(landingFaqItems.map((item) => item.q)).size).toBe(15);
  });

  it("uses the owner-supplied discovery scheduler", () => {
    expect(landingFinalCta.secondary.href).toBe("https://meetings-eu1.hubspot.com/theorem");
  });
});
