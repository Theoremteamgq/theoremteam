import { describe, expect, it } from "vitest";
import { heroTools } from "@/components/ai-ecom-hero";

describe("AI Ecom hero tool strip", () => {
  it("shows exactly the ten owner-supplied marks in order", () => {
    expect(heroTools.map((tool) => tool.name)).toEqual([
      "Muse",
      "Grok",
      "ChatGPT",
      "Gemini",
      "Comet",
      "Copilot",
      "Alexa",
      "Claude Duet",
      "Manus",
      "Shopify Sidekick",
    ]);
  });

  it("uses the owner-supplied Shopify Sidekick and Claude Duet artwork", () => {
    const sidekick = heroTools.find((tool) => tool.name === "Shopify Sidekick");
    const duet = heroTools.find((tool) => tool.name === "Claude Duet");
    expect(sidekick?.asset.url).toContain("tool-shopify-sidekick");
    expect(duet?.asset.url).toContain("tool-claude-duet");
  });

  it("gives every entry its own logo file", () => {
    const urls = heroTools.map((tool) => tool.asset.url);
    expect(new Set(urls).size).toBe(heroTools.length);
    expect(urls.every((url) => url.startsWith("/__l5e/assets-v1/"))).toBe(true);
  });
});
