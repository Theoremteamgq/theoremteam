import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { retentionComparisonContent } from "@/components/retention-comparison-data";

const route = readFileSync(resolve(process.cwd(), "src/routes/services/retention.tsx"), "utf8");

describe("Retention comparison", () => {
  it("contains exactly the six supplied comparison rows", () => {
    expect(retentionComparisonContent.rows.map((row) => row.label)).toEqual([
      "STRATEGY",
      "CUSTOMER JOURNEY",
      "SEGMENTATION",
      "AUTOMATION",
      "REPEAT PURCHASES",
      "AFTER LAUNCH",
    ]);
  });

  it("compares only DIY tools, a typical agency, and Theorem Team", () => {
    expect(retentionComparisonContent.columns).toEqual([
      "DIY RETENTION TOOLS",
      "TYPICAL AGENCY",
      "THEOREM TEAM",
    ]);
    for (const row of retentionComparisonContent.rows) {
      expect(row.diy.length).toBeGreaterThan(10);
      expect(row.agency.length).toBeGreaterThan(10);
      expect(row.theorem.length).toBeGreaterThan(10);
    }
  });

  it("renders directly after the platform stack", () => {
    expect(route.indexOf("<RetentionStack />")).toBeLessThan(route.indexOf("<RetentionComparison />"));
  });
});
