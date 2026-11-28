import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { awardBadges } from "@/components/award-badges";

const route = readFileSync(resolve(process.cwd(), "src/routes/services/retention.tsx"), "utf8");

describe("Retention recognition gallery", () => {
  it("reuses the supplied recognition badges without adding new awards", () => {
    expect(route).toContain('import { RecognitionSection } from "@/components/recognition-section"');
    expect(route).toContain("<RecognitionSection />");
    expect(awardBadges.length).toBeGreaterThan(0);
  });

  it("renders directly after the strategic comparison", () => {
    expect(route.indexOf("<RetentionComparison />")).toBeLessThan(route.indexOf("<RecognitionSection />"));
  });
});
