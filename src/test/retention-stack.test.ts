import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, within } from "@testing-library/react";
import { createElement } from "react";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { retentionStackContent } from "@/components/retention-stack-data";
import { RetentionStack } from "@/components/retention-stack";

afterEach(cleanup);

const route = readFileSync(resolve(process.cwd(), "src/routes/services/retention.tsx"), "utf8");

describe("Retention platform stack", () => {
  it("contains only the ten supplied platforms in the supplied order", () => {
    expect(retentionStackContent.platforms.map((platform) => platform.name)).toEqual([
      "Shopify",
      "Klaviyo",
      "Omnisend",
      "Attentive",
      "Recharge",
      "Yotpo",
      "Gorgias",
      "Loox",
      "Loop",
      "Mailchimp",
    ]);
  });

  it("uses stored official artwork and a specific description for every platform", () => {
    for (const platform of retentionStackContent.platforms) {
      expect(platform.asset.url, platform.name).toMatch(/^\/__l5e\/assets-v1\//);
      expect(platform.description, platform.name).toMatch(/\.$/);
      expect(platform.badge.length, platform.name).toBeGreaterThan(3);
    }
  });

  it("renders three cards with the remaining eight platforms in the last card", () => {
    const { container } = render(createElement(RetentionStack));
    const cards = container.querySelectorAll(".sbk-grid > .sbk-card");
    expect(cards).toHaveLength(3);
    expect(within(cards[0] as HTMLElement).getByRole("heading").textContent).toBe("Shopify");
    expect(within(cards[1] as HTMLElement).getByRole("heading").textContent).toBe("Klaviyo");
    const lastCard = cards[2] as HTMLElement;
    expect(within(lastCard).getAllByRole("img").map((logo) => logo.getAttribute("alt"))).toEqual([
      "Omnisend logo",
      "Attentive logo",
      "Recharge logo",
      "Yotpo logo",
      "Gorgias logo",
      "Loox logo",
      "Loop logo",
      "Mailchimp logo",
    ]);
  });

  it("renders directly after What We Build", () => {
    expect(route.indexOf("<RetentionWhatWeBuild />")).toBeLessThan(route.indexOf("<RetentionStack />"));
  });
});
