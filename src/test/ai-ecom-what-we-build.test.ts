import { describe, expect, it } from "vitest";
import { aiEcomBuildContent } from "@/components/ai-ecom-build-data";

describe("AI Ecom What We Build section", () => {
  it("shows the supplied eyebrow, heading and intro", () => {
    expect(aiEcomBuildContent.eyebrow).toBe("WHAT WE BUILD");
    expect(aiEcomBuildContent.heading.join(" ")).toBe("AI SYSTEMS FOR THE NEXT GENERATION OF ECOMMERCE.");
    expect(aiEcomBuildContent.intro).toBe("We build practical AI systems that help ecommerce brands sell smarter, automate repetitive work, and create better customer experiences.");
  });

  it("lists exactly the four supplied systems in the supplied order", () => {
    expect(aiEcomBuildContent.items.map((item) => item.n)).toEqual(["01", "02", "03", "04"]);
    expect(aiEcomBuildContent.items.map((item) => item.title)).toEqual([
      "AGENTIC COMMERCE",
      "CHATGPT ADS",
      "CUSTOM AI WORKFLOWS",
      "AI PAGE DESIGN",
    ]);
  });

  it("keeps every supplied card description", () => {
    expect(aiEcomBuildContent.items.map((item) => item.body)).toEqual([
      "AI-powered commerce experiences that help customers discover, compare, and buy products.",
      "AI-powered advertising workflows for product discovery, creative generation, testing, and campaign growth.",
      "Custom AI systems that automate repetitive ecommerce tasks and connect the tools your team already uses.",
      "AI-powered ecommerce pages and storefront experiences designed and built with modern tools like Lovable.",
    ]);
  });
});
