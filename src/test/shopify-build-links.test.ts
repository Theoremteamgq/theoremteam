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

  it("leaves the remaining service menu items pointing at the homepage services list", () => {
    const others = services.filter((s) => s.title !== "SHOPIFY BUILD" && s.title !== "LANDING PAGES" && s.title !== "AI ECOM" && s.title !== "RETENTION");
    expect(others).toHaveLength(1);
    for (const s of others) expect(s.page).toBeUndefined();
  });

  it("links the homepage Shopify Build card to the Shopify Build page", () => {
    const card = serviceCards.find((s) => s.title === "SHOPIFY BUILD");
    expect(card?.page).toBe("/shopify-build");
  });

  it("leaves the remaining homepage service cards opening the enquiry dialog", () => {
    const others = serviceCards.filter((s) => s.title !== "SHOPIFY BUILD" && s.title !== "LANDING PAGES" && s.title !== "AI ECOM" && s.title !== "RETENTION");
    expect(others).toHaveLength(1);
    for (const s of others) expect(s.page).toBeUndefined();
  });
});
