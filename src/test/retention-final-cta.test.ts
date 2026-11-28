import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const route = readFileSync(resolve(process.cwd(), "src/routes/services/retention.tsx"), "utf8");

describe("Retention final call to action", () => {
  it("renders the Retention-specific closing panel directly after the FAQ", () => {
    expect(route).toMatch(/<div className="ret-faq"><FaqSection[^>]+\/><\/div>\s*<FinalCtaSection content=\{retentionFinalCtaContent\} \/>/);
  });
});
