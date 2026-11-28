import { describe, expect, it } from "vitest";
import { services } from "@/components/site-nav";
import { groups } from "@/components/site-footer";
import { serviceCards } from "@/components/services-section";

describe("AI Ecom navigation links", () => {
  it("points the AI Ecom service menu item at the AI Ecom page", () => {
    const item = services.find((s) => s.title === "AI ECOM");
    expect(item?.page).toBe("/ai-ecom");
  });

  it("points the footer AI Ecom item at the AI Ecom page", () => {
    const item = groups.find((g) => g.heading === "SERVICES")?.items.find((i) => i.label === "AI Ecom");
    expect(item?.page).toBe("/ai-ecom");
    expect(item?.anchor).toBeUndefined();
  });

  it("links the homepage AI Ecom card to the AI Ecom page", () => {
    const card = serviceCards.find((s) => s.title === "AI ECOM");
    expect(card?.page).toBe("/ai-ecom");
  });
});
