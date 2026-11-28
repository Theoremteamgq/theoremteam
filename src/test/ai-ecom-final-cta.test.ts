import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { defaultFinalCtaContent } from "@/components/final-cta-section";
import { credibilityFigures } from "@/components/final-cta-data";
import { aiEcomFinalCtaContent } from "@/components/ai-ecom-final-cta-data";

const route = readFileSync(resolve(process.cwd(), "src/routes/ai-ecom.tsx"), "utf8");

describe("AI Ecom final call to action", () => {
  it("keeps the owner-supplied wording verbatim", () => {
    expect(defaultFinalCtaContent.eyebrow).toBe("GET STARTED");
    expect(defaultFinalCtaContent.heading).toBe("Ready To Build A Shopify Store That Actually Performs?");
    expect(defaultFinalCtaContent.copy).toBe("We’ll look at your store, identify the biggest opportunities, and show you what we’d fix first.");
    expect(defaultFinalCtaContent.primaryLabel).toBe("BUILD WITH US");
  });

  it("shows only the owner-supplied proof figures", () => {
    expect(credibilityFigures).toEqual({ rating: 4.9, pagesAudited: 150, brands: 50 });
  });

  it("renders the section as the last thing on the AI Ecom page", () => {
    expect(route).toContain("FinalCtaSection");
    expect(route.indexOf("<FinalCtaSection")).toBeGreaterThan(route.indexOf("<FaqSection"));
  });

  it("uses AI Ecom wording in the closing panel instead of the Shopify wording", () => {
    expect(aiEcomFinalCtaContent.eyebrow).toBe("GET STARTED");
    expect(aiEcomFinalCtaContent.heading).toBe("Ready To Build AI Systems That Actually Perform?");
    expect(aiEcomFinalCtaContent.copy).toBe(
      "We’ll look at your store, identify where AI can save your team time and lift revenue, and show you what we’d build first.",
    );
    expect(aiEcomFinalCtaContent.primaryLabel).toBe("BUILD WITH US");
    expect(aiEcomFinalCtaContent.heading).not.toContain("Shopify");
    expect(aiEcomFinalCtaContent.copy).not.toContain("fix");
  });

  it("supplies the AI Ecom panel content from the route without changing other pages", () => {
    expect(route).toContain("aiEcomFinalCtaContent");
    expect(route).toContain("<FinalCtaSection content={aiEcomFinalCtaContent}");
    expect(defaultFinalCtaContent.heading).toBe("Ready To Build A Shopify Store That Actually Performs?");
  });
});
