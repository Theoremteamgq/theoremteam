import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { retentionProblemContent } from "@/components/retention-problem-data";

const route = readFileSync(resolve(process.cwd(), "src/routes/services/retention.tsx"), "utf8");

describe("Retention problem section", () => {
  it("contains exactly the three supplied problem cards", () => {
    expect(retentionProblemContent.cards.map((card) => card.title)).toEqual([
      "YOU'RE SPENDING MORE TO GET THE SAME CUSTOMERS.",
      "YOU HAVE CUSTOMERS. BUT YOUR RETENTION SYSTEM ISN'T WORKING.",
      "THE FIRST PURCHASE HAPPENS. THE SECOND ONE DOESN'T.",
    ]);
    expect(retentionProblemContent.cards).toHaveLength(3);
  });

  it("uses the supplied acquisition and retention explanation", () => {
    expect(retentionProblemContent.intro).toBe("Acquisition gets the first purchase. Retention turns that purchase into a relationship. Here's where most ecommerce brands lose the customer.");
  });

  it("keeps the supplied closing statement", () => {
    expect(retentionProblemContent.statement).toEqual([
      "YOU DON'T NEED MORE CUSTOMERS.",
      "YOU NEED MORE VALUE FROM THE CUSTOMERS YOU ALREADY HAVE.",
    ]);
  });

  it("renders after the Retention trust strip", () => {
    expect(route.indexOf("<TrustStrip />")).toBeLessThan(route.indexOf("<RetentionProblemSection />"));
  });
});
