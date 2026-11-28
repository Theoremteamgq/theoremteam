import { describe, expect, it } from "vitest";
import { selectedWork } from "@/components/selected-work-data";
import { caseStudies } from "@/components/case-studies-data";

describe("Selected work links", () => {
  it("points every row at a published individual case study page", () => {
    const slugs = caseStudies.map((c) => c.slug);
    expect(selectedWork.map((p) => p.id)).toEqual(slugs);
    selectedWork.forEach((p) => expect(slugs).toContain(p.id));
  });
});

describe("Owner-supplied project results", () => {
  it("preserves Bath Savvy Naturals' 25% sales increase", () => {
    const project = selectedWork.find((item) => item.id === "bath-savvy-naturals");
    expect(project?.result).toBe(25);
    expect(project?.resultLabel).toBe("Increase in sales");
  });
  it("preserves 2 Kids Candy Store's 15% sales increase", () => {
    const project = selectedWork.find((item) => item.id === "2-kids-candy-store");
    expect(project?.result).toBe(15);
    expect(project?.resultLabel).toBe("Increase in sales");
  });
  it("preserves 3 Krazy Kats Diamond Art's 40% increase", () => {
    const project = selectedWork.find((item) => item.id === "3-krazy-kats-diamond-art");
    expect(project?.result).toBe(40);
    expect(project?.resultLabel).toBe("Increase");
  });
  it("keeps StyleInEverySpace's 10% result unspecified", () => {
    const project = selectedWork.find((item) => item.id === "styleineveryspace");
    expect(project?.result).toBe(10);
    expect(project?.resultLabel).toBe("Additional result");
  });
});