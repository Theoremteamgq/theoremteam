import { describe, expect, it } from "vitest";
import { officialPartners, toolkitTools } from "@/components/partners-data";

describe("Partners and toolkit classification", () => {
  it("contains exactly the nine owner-approved official partners", () => {
    expect(officialPartners.map((partner) => partner.name)).toEqual([
      "Shopify",
      "Replo",
      "GemPages",
      "Klaviyo",
      "Kommo",
      "Loox",
      "Lovable",
      "Grid & Pixel",
      "Debutify",
    ]);
  });

  it("keeps the six requested tools outside the official partner list", () => {
    expect(toolkitTools.map((tool) => tool.name)).toEqual([
      "Figma",
      "ChatGPT",
      "Claude",
      "Heatmap",
      "Meta",
      "Google",
    ]);
    const partnerNames = new Set(officialPartners.map((partner) => partner.name));
    expect(toolkitTools.every((tool) => !partnerNames.has(tool.name))).toBe(true);
  });

  it("uses the official website for every partner destination", () => {
    expect(Object.fromEntries(officialPartners.map((partner) => [partner.name, partner.href]))).toEqual({
      Shopify: "https://www.shopify.com/",
      Replo: "https://www.replo.app/",
      GemPages: "https://gempages.net/",
      Klaviyo: "https://www.klaviyo.com/",
      Kommo: "https://www.kommo.com/",
      Loox: "https://loox.app/",
      Lovable: "https://lovable.dev/",
      "Grid & Pixel": "https://www.gridandpixel.com/",
      Debutify: "https://debutify.com/?ref=theoremteam",
    });
  });
});
