import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { aiEcomExploreDestination, aiEcomHeroLinks } from "@/components/ai-ecom-hero";
import { routeTree } from "@/routeTree.gen";

describe("AI Ecom hero", () => {
  it("has a matching AI Ecom page route", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes("/ai-ecom").at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("connects the primary action to Build With Us", () => {
    expect(aiEcomHeroLinks.primary).toBe("/build-with-us");
  });

  it("scrolls Explore AI Ecom down to the What We Build section", () => {
    const hero = readFileSync(resolve(process.cwd(), "src/components/ai-ecom-hero.tsx"), "utf8");
    const build = readFileSync(resolve(process.cwd(), "src/components/ai-ecom-what-we-build.tsx"), "utf8");
    expect(aiEcomExploreDestination).toBe("#what-we-build");
    expect(hero).toContain("href={aiEcomExploreDestination}");
    expect(hero).not.toContain("disabled>EXPLORE AI ECOM");
    expect(build).toContain('id="what-we-build"');
  });

  it("uses the approved Lovable destination", () => {
    expect(aiEcomHeroLinks.lovable).toBe("https://lovable.dev/");
  });
});
