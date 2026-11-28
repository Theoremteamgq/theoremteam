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

  it("gives every entry its own logo file", () => {
    const urls = heroTools.map((tool) => tool.asset.url);
    expect(new Set(urls).size).toBe(heroTools.length);
    expect(urls.every((url) => url.startsWith("/__l5e/assets-v1/"))).toBe(true);
  });
});
