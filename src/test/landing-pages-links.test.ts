import { describe, expect, it } from "vitest";
import { services } from "@/components/site-nav";
import { groups } from "@/components/site-footer";
import { serviceCards } from "@/components/services-section";

describe("Landing Pages navigation links", () => {
  it("points the Landing Pages service menu item at the Landing Pages page", () => {
    const item = services.find((s) => s.title === "LANDING PAGES");
    expect(item?.page).toBe("/landing-pages");
  });

  it("points the footer Landing Pages item at the Landing Pages page", () => {
    const item = groups.find((g) => g.heading === "SERVICES")?.items.find((i) => i.label === "Landing Pages");
    expect(item?.page).toBe("/landing-pages");
    expect(item?.anchor).toBeUndefined();
  });

  it("links the homepage Landing Pages card to the Landing Pages page", () => {
    const card = serviceCards.find((s) => s.title === "LANDING PAGES");
    expect(card?.page).toBe("/landing-pages");
  });
});
