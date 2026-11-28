import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { retentionWhatWeBuildContent } from "@/components/retention-what-we-build-data";

const route = readFileSync(resolve(process.cwd(), "src/routes/services/retention.tsx"), "utf8");

describe("Retention What We Build section", () => {
  it("contains exactly the six supplied retention systems", () => {
    expect(retentionWhatWeBuildContent.cards.map((card) => card.category)).toEqual([
      "CUSTOMER JOURNEYS",
      "EMAIL & AUTOMATION",
      "WIN-BACK",
      "REPEAT PURCHASES",
      "SEGMENTATION",
      "RETENTION ANALYTICS",
    ]);
    expect(retentionWhatWeBuildContent.cards).toHaveLength(6);
  });

  it("gives every card its supplied test idea", () => {
    for (const card of retentionWhatWeBuildContent.cards) {
      expect(card.testIdea.length).toBeGreaterThan(20);
    }
    expect(retentionWhatWeBuildContent.cards[0]?.testIdea).toBe("A post-purchase journey built around what the customer actually bought.");
    expect(retentionWhatWeBuildContent.cards[5]?.testIdea).toBe("A retention dashboard focused on revenue, not vanity metrics.");
  });

  it("renders directly after the Problem section", () => {
    expect(route.indexOf("<RetentionProblemSection />")).toBeLessThan(route.indexOf("<RetentionWhatWeBuild />"));
  });
});
