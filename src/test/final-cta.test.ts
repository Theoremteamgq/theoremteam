import { describe, expect, it } from "vitest";
import { credibilityFigures } from "@/components/final-cta-data";

describe("Owner-supplied credibility figures", () => {
  it("uses the supplied 4.9 rating", () => {
    expect(credibilityFigures.rating).toBe(4.9);
  });
  it("uses 150 as the audited-pages lower bound, not a review count", () => {
    expect(credibilityFigures.pagesAudited).toBe(150);
  });
  it("uses 50 as the brand-count lower bound", () => {
    expect(credibilityFigures.brands).toBe(50);
  });
});