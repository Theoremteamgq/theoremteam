import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const css = readFileSync(resolve(process.cwd(), "src/styles.css"), "utf8");
const block = css.slice(css.indexOf("/* Shopify Build: store strip */"), css.indexOf("/* Shopify Build: tech stack */"));

describe("Shopify Build store strip motion", () => {
  it("keeps the strip scrolling on its own with no hover pause", () => {
    expect(block).toContain("animation: sbs-scroll 60s linear infinite");
    expect(block).not.toContain("animation-play-state");
    expect(block).not.toMatch(/:hover/);
  });

  it("keeps swipe and drag scrolling switched off", () => {
    expect(block).toMatch(/\.sbs \{[^}]*overflow: hidden/);
    expect(block).not.toContain("overflow-x: auto");
    expect(block).not.toContain("scroll-snap");
    expect(block).not.toContain("prefers-reduced-motion");
  });
});
