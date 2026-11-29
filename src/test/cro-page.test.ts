import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { croHeroLinks } from "@/components/cro-hero";
import { serviceCards } from "@/components/services-section";
import { groups } from "@/components/site-footer";
import { services } from "@/components/site-nav";

describe("CRO service page", () => {
  it("connects the free CRO audit action to the existing audit page", () => {
    expect(croHeroLinks.audit).toBe("/free-shopify-audit");
  });

  it("connects the CRO sprint action to Build With Us", () => {
    expect(croHeroLinks.sprint).toBe("/build-with-us");
  });

  it("links the Services menu and homepage card to the CRO page", () => {
    expect(services.find((service) => service.title === "CRO")?.page).toBe("/services/cro");
    expect(serviceCards.find((service) => service.title === "CRO")?.page).toBe("/services/cro");
  });

  it("links the footer CRO item to the same page instead of the homepage", () => {
    const item = groups.find((group) => group.heading === "SERVICES")?.items.find((entry) => entry.label === "CRO");
    expect(item?.page).toBe("/services/cro");
    expect(item?.anchor).toBeUndefined();
  });

  it("renders the hero and shared footer on the CRO route", () => {
    const route = readFileSync(resolve(process.cwd(), "src/routes/services/cro.tsx"), "utf8");
    expect(route).toContain("<CroHero />");
    expect(route).toContain("<SiteFooter />");
  });

  it("keeps the floating labels and conversion-path row out of the hero", () => {
    const hero = readFileSync(resolve(process.cwd(), "src/components/cro-hero.tsx"), "utf8");
    expect(hero).not.toContain("cro-annotation");
    expect(hero).not.toContain("cro-flow");
    expect(hero).not.toContain("ADD-TO-CART");
    expect(hero).not.toContain("CHECKOUT");
    expect(hero).not.toContain("A / B TEST");

    const styles = readFileSync(resolve(process.cwd(), "src/styles.css"), "utf8");
    expect(styles).not.toContain(".cro-annotation");
    expect(styles).not.toContain(".cro-flow");
  });
});
