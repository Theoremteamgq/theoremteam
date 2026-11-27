import { describe, expect, it } from "vitest";
import { aboutStats } from "@/components/about-hero-data";

describe("About page figures", () => {
  it("shows the owner-supplied figures in order", () => {
    expect(aboutStats.map((s) => `${s.value} ${s.label}`)).toEqual([
      "150+ Pages Optimized", "50+ Brands Worldwide", "5+ Team Members", "10+ Awards",
    ]);
  });
});
