import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { services } from "@/components/site-nav";
import { groups } from "@/components/site-footer";
import { serviceCards } from "@/components/services-section";

const route = readFileSync(resolve(process.cwd(), "src/routes/ai-ecom.tsx"), "utf8");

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

  it("renders the shared site footer on the AI Ecom page", () => {
    expect(route).toContain("SiteFooter");
    expect(route).toContain("<SiteFooter />");
  });
});
