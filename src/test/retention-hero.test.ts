import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import {
  retentionExploreDestination,
  retentionHeroExploreLabel,
  retentionHeroLinks,
  retentionHeroPrimaryLabel,
} from "@/components/retention-hero";

describe("Retention hero", () => {
  it("keeps the primary action pointed at Build With Us", () => {
    expect(retentionHeroLinks.primary).toBe("/build-with-us");
  });

  it("labels the primary action for retention", () => {
    expect(retentionHeroPrimaryLabel).toBe("BUILD RETENTION");
  });

  it("scrolls the explore action down to the What We Build section", () => {
    const hero = readFileSync(resolve(process.cwd(), "src/components/retention-hero.tsx"), "utf8");
    const build = readFileSync(resolve(process.cwd(), "src/components/retention-what-we-build.tsx"), "utf8");
    expect(retentionHeroExploreLabel).toBe("EXPLORE WHAT WE BUILD");
    expect(retentionExploreDestination).toBe("#ret-what-we-build");
    expect(hero).toContain("href={retentionExploreDestination}");
    expect(build).toContain('id="ret-what-we-build"');
  });
});
