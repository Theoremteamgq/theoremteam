import { describe, expect, it } from "vitest";
import { awardBadges } from "@/components/award-badges";
import { awardsArchive, awardsByYear } from "@/components/awards-archive-data";

describe("supplied awards archive", () => {
  it("includes every supplied badge exactly once without substituting artwork", () => {
    expect(awardsArchive).toHaveLength(11);
    const pair = (a: { id: string; imageUrl: string }): [string, string] => [a.id, a.imageUrl];
    const sortById = (rows: [string, string][]) => [...rows].sort((a, b) => a[0].localeCompare(b[0]));
    expect(sortById(awardsArchive.map(pair))).toEqual(sortById(awardBadges.map(pair)));
    expect(new Set(awardsArchive.map(a => a.id)).size).toBe(11);
  });
  it("groups the archive by year, newest first, with every badge in exactly one group", () => {
    expect(awardsByYear.map(group => group.label)).toEqual(["2026", "2025", "2024", "Other Recognition"]);
    expect(awardsByYear.map(group => group.awards.map(a => a.year))).toEqual([
      [2026, 2026, 2026, 2026],
      [2025, 2025, 2025],
      [2024, 2024, 2024],
      [null],
    ]);
    expect(awardsByYear.flatMap(group => group.awards.map(a => a.id)).sort()).toEqual(
      awardBadges.map(a => a.id).sort(),
    );
  });
  it("keeps six separate TechBehemoths recognitions for the supplied years", () => {
    expect(awardsArchive.filter(a => a.metadata === "WINNER · 2024")).toHaveLength(3);
    expect(awardsArchive.filter(a => a.metadata === "WINNER · 2025")).toHaveLength(3);
  });
  it("uses only the approved official profiles and no guessed African Excellence URL", () => {
    expect(awardsArchive.filter(a => a.id.startsWith("clutch")).map(a => a.href)).toEqual(Array(4).fill("https://clutch.co/profile/theorem-team"));
    expect(awardsArchive.find(a => a.id === "african-excellence")?.href).toBeNull();
  });
  it("includes the supplied Nigeria Shopify company award", () => {
    expect(awardsArchive.find(a => a.id === "clutch-shopify-nigeria-2026")).toMatchObject({ name: "Clutch — Top Shopify Company Nigeria 2026", title: "Top Shopify Company Nigeria", metadata: "CLUTCH · 2026 · NIGERIA", width: 999, height: 1080 });
  });
  it("includes the supplied Shopify company award without adding a country", () => {
    expect(awardsArchive.find(a => a.id === "clutch-shopify-2026")).toMatchObject({ name: "Clutch — Top Shopify Company 2026", title: "Top Shopify Company", metadata: "CLUTCH · 2026", width: 999, height: 1080 });
  });
});