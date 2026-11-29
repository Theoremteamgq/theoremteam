import { describe, expect, it } from "vitest";
import { services } from "@/components/site-nav";
import { groups } from "@/components/site-footer";
import { serviceCards } from "@/components/services-section";

describe("Shopify Build navigation links", () => {
  it("points the Shopify Build service menu item at the Shopify Build page", () => {
    const item = services.find((s) => s.title === "SHOPIFY BUILD");
    expect(item?.page).toBe("/shopify-build");
  });

  it("points the footer Shopify Build item at the Shopify Build page", () => {
    const item = groups.find((g) => g.heading === "SERVICES")?.items.find((i) => i.label === "Shopify Build");
    expect(item?.page).toBe("/shopify-build");
    expect(item?.anchor).toBeUndefined();
  });

  it("gives every service menu item a dedicated page", () => {
    expect(services).toHaveLength(5);
    for (const service of services) expect(service.page).toBeDefined();
  });

  it("links the homepage Shopify Build card to the Shopify Build page", () => {
    const card = serviceCards.find((s) => s.title === "SHOPIFY BUILD");
    expect(card?.page).toBe("/shopify-build");
  });

  it("gives every homepage service card a dedicated page", () => {
    expect(serviceCards).toHaveLength(5);
    for (const service of serviceCards) expect(service.page).toBeDefined();
  });
});
