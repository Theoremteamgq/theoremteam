import { describe, expect, it } from "vitest";
import { awardBadges } from "@/components/award-badges";
import { awardsArchive } from "@/components/awards-archive-data";

describe("supplied awards archive", () => {
  it("includes every supplied badge exactly once without substituting artwork", () => {
    expect(awardsArchive).toHaveLength(11);
    expect(awardsArchive.map(a => [a.id, a.imageUrl])).toEqual(awardBadges.map(a => [a.id, a.imageUrl]));
    expect(new Set(awardsArchive.map(a => a.id)).size).toBe(11);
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