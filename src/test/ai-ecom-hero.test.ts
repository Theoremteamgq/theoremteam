import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";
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

  it("keeps Explore AI Ecom inactive until later sections are available", () => {
    expect(aiEcomExploreDestination).toBeNull();
  });

  it("uses the approved Lovable destination", () => {
    expect(aiEcomHeroLinks.lovable).toBe("https://lovable.dev/");
  });
});
