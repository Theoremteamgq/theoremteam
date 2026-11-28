import { describe, expect, it } from "vitest";
import { caseStudies, filterCaseStudies } from "@/components/case-studies-data";

describe("case studies", () => {
  it("keeps the four owner-supplied results", () => {
    expect(caseStudies.map((c) => [c.slug, c.result])).toEqual([
      ["bath-savvy-naturals", "+25% Increase In Sales"],
      ["2-kids-candy-store", "+15% Increase In Sales"],
      ["3-krazy-kats-diamond-art", "+40% Increase In Sales"],
      ["styleineveryspace", "+10% Additional Result"],
    ]);
  });
  it("filters by service and leaves CRO empty", () => {
    expect(filterCaseStudies("ALL")).toHaveLength(4);
    expect(filterCaseStudies("RETENTION").map((c) => c.slug)).toEqual(["bath-savvy-naturals"]);
    expect(filterCaseStudies("CRO")).toHaveLength(0);
  });
});

describe("case study pages", () => {
  it("resolves slugs with previous/next only where they exist and rejects unknown ones", async () => {
    const { getCaseStudy } = await import("@/components/case-studies-data");
    const first = getCaseStudy("bath-savvy-naturals");
    expect(first?.previous).toBeUndefined();
    expect(getCaseStudy("styleineveryspace")?.next).toBeUndefined();
    expect(first?.next?.slug).toBe("2-kids-candy-store");
    expect(getCaseStudy("rest")).toBeUndefined();
  });
});
