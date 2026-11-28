import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { retentionStackContent } from "@/components/retention-stack-data";

const route = readFileSync(resolve(process.cwd(), "src/routes/services/retention.tsx"), "utf8");

describe("Retention platform stack", () => {
  it("contains only the ten supplied platforms in the supplied order", () => {
    expect(retentionStackContent.platforms.map((platform) => platform.name)).toEqual([
      "Shopify",
      "Klaviyo",
      "Omnisend",
      "Attentive",
      "Recharge",
      "Yotpo",
      "Gorgias",
      "Loox",
      "Loop",
      "Mailchimp",
    ]);
  });

  it("uses stored official artwork and a specific description for every platform", () => {
    for (const platform of retentionStackContent.platforms) {
      expect(platform.asset.url, platform.name).toMatch(/^\/__l5e\/assets-v1\//);
      expect(platform.description, platform.name).toMatch(/\.$/);
      expect(platform.badge.length, platform.name).toBeGreaterThan(3);
    }
  });

  it("renders directly after What We Build", () => {
    expect(route.indexOf("<RetentionWhatWeBuild />")).toBeLessThan(route.indexOf("<RetentionStack />"));
  });
});
