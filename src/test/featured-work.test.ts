import { describe, expect, it } from "vitest";
import { featuredWork, featuredWorkSlugs } from "@/components/featured-work-data";

describe("navigation featured work", () => {
  it("shows exactly two published case studies", () => {
    expect(featuredWorkSlugs).toHaveLength(2);
    expect(new Set(featuredWorkSlugs).size).toBe(2);
    expect(featuredWork.map((c) => c.slug)).toEqual([...featuredWorkSlugs]);
  });

  it("only features stories with a full published case study", () => {
    for (const study of featuredWork) {
      expect(study.approach.length).toBeGreaterThan(0);
      expect(study.resultText.length).toBeGreaterThan(0);
      expect(study.image.startsWith("/__l5e/assets-v1/")).toBe(true);
    }
  });
});
