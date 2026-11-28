import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { retentionFaqItems } from "@/components/retention-faq-data";

const route = readFileSync(resolve(process.cwd(), "src/routes/services/retention.tsx"), "utf8");

describe("Retention FAQ section", () => {
  it("contains all twenty supplied questions exactly once", () => {
    expect(retentionFaqItems).toHaveLength(20);
    expect(new Set(retentionFaqItems.map((item) => item.q)).size).toBe(20);
  });

  it("renders directly after recognition with the Contact link", () => {
    expect(route).toMatch(/<RecognitionSection \/>\s*<div className="ret-faq"><FaqSection items=\{retentionFaqItems\} contactLink id="retention-faq" \/><\/div>/);
  });
});
