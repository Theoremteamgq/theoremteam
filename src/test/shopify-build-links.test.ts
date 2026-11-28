import { describe, expect, it } from "vitest";
import { services } from "@/components/site-nav";
import { groups } from "@/components/site-footer";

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

  it("leaves the other service menu items pointing at the homepage services list", () => {
    const others = services.filter((s) => s.title !== "SHOPIFY BUILD");
    expect(others).toHaveLength(4);
    for (const s of others) expect(s.page).toBeUndefined();
  });
});
