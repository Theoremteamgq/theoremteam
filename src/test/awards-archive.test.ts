import { describe, expect, it } from "vitest";
import { awardBadges } from "@/components/award-badges";
import { awardsArchive, awardsByYear } from "@/components/awards-archive-data";

describe("supplied awards archive", () => {
  it("includes every supplied badge exactly once without substituting artwork", () => {
    expect(awardsArchive).toHaveLength(14);
    const pair = (a: { id: string; imageUrl: string }): [string, string] => [a.id, a.imageUrl];
    const sortById = (rows: [string, string][]) => [...rows].sort((a, b) => a[0].localeCompare(b[0]));
    expect(sortById(awardsArchive.map(pair))).toEqual(sortById(awardBadges.map(pair)));
    expect(new Set(awardsArchive.map(a => a.id)).size).toBe(14);
  });
  it("groups the archive by year, newest first, with every badge in exactly one group", () => {
    expect(awardsByYear.map(group => group.label)).toEqual(["2026", "2025", "2024", "Other Recognition"]);
    expect(awardsByYear.map(group => group.awards.map(a => a.year))).toEqual([
      [2026, 2026, 2026, 2026, 2026, 2026, 2026],
      [2025, 2025, 2025],
      [2024, 2024, 2024],
      [null],
    ]);
    expect(awardsByYear.flatMap(group => group.awards.map(a => a.id)).sort()).toEqual(
      awardBadges.map(a => a.id).sort(),
    );
  });
  it("keeps nine separate TechBehemoths recognitions for the supplied years", () => {
    expect(awardsArchive.filter(a => a.metadata === "WINNER · 2024")).toHaveLength(3);
    expect(awardsArchive.filter(a => a.metadata === "WINNER · 2025")).toHaveLength(3);
    expect(awardsArchive.filter(a => a.metadata === "WINNER · 2026")).toHaveLength(3);
  });
  it("includes the three supplied 2026 TechBehemoths badges with their exact categories", () => {
    expect(awardsArchive.filter(a => a.id.startsWith("techbehemoths-2026")).map(a => ({
      id: a.id,
      title: a.title,
      metadata: a.metadata,
      href: a.href,
      width: a.width,
      height: a.height,
    }))).toEqual([
      { id: "techbehemoths-2026-ecommerce", title: "TechBehemoths — E-Commerce Development", metadata: "WINNER · 2026", href: "https://techbehemoths.com/company/theorem-team", width: 970, height: 763 },
      { id: "techbehemoths-2026-web-design", title: "TechBehemoths — Web Design", metadata: "WINNER · 2026", href: "https://techbehemoths.com/company/theorem-team", width: 970, height: 763 },
      { id: "techbehemoths-2026-wordpress", title: "TechBehemoths — WordPress", metadata: "WINNER · 2026", href: "https://techbehemoths.com/company/theorem-team", width: 970, height: 763 },
    ]);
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