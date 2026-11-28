import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { retentionPlatforms } from "@/components/retention-platforms-data";

const hero = readFileSync(resolve(process.cwd(), "src/components/retention-hero.tsx"), "utf8");

describe("Retention platform marks", () => {
  it("shows the nine supplied platforms in the supplied order", () => {
    expect(retentionPlatforms.map((platform) => platform.name)).toEqual([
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

  it("uses a stored artwork file for every mark", () => {
    for (const platform of retentionPlatforms) {
      expect(platform.asset.url, platform.name).toMatch(/^\/__l5e\/assets-v1\/.+\/retention-platform-.+\.(svg|png)$/);
    }
  });

  it("renders the marks inside the Retention hero", () => {
    expect(hero).toContain("RetentionPlatforms");
    expect(hero).toContain("<RetentionPlatforms />");
  });

  it("shows the supplied workflow artwork instead of the coded visual", () => {
    expect(hero).toContain("retention-workflow-dashboard.png.asset.json");
    expect(hero).toContain('className="ret-workflow"');
    expect(hero).not.toContain("ret-system");
    expect(hero).not.toContain("ret-journey");
  });
});
