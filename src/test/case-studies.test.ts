import { describe, expect, it } from "vitest";
import { caseStudies, filterCaseStudies } from "@/components/case-studies-data";

describe("case studies", () => {
  it("keeps the four owner-supplied results", () => {
    expect(caseStudies.map((c) => [c.slug, c.result])).toEqual([
      ["bath-savvy-naturals", "+25% Increase In Sales"],
      ["2-kids-candy-store", "+15% Increase In Sales"],
      ["3-krazy-kats-diamond-art", "+40% Increase"],
      ["styleineveryspace", "+10% Additional Result"],
    ]);
  });
  it("filters by service and leaves CRO empty", () => {
    expect(filterCaseStudies("ALL")).toHaveLength(4);
    expect(filterCaseStudies("RETENTION").map((c) => c.slug)).toEqual(["bath-savvy-naturals"]);
    expect(filterCaseStudies("CRO")).toHaveLength(0);
  });
});
