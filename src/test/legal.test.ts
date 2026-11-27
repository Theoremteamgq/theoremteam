import { describe, expect, it } from "vitest";
import { parseLegal } from "@/lib/legal";
import terms from "@/content/legal/terms.md?raw";
import privacy from "@/content/legal/privacy.md?raw";
import refund from "@/content/legal/refund.md?raw";

describe("legal documents", () => {
  it("keeps every supplied section", () => {
    expect(parseLegal(terms)).toHaveLength(21);
    expect(parseLegal(privacy)).toHaveLength(16);
    expect(parseLegal(refund)).toHaveLength(16);
  });
  it("uses only the supplied company details", () => {
    for (const doc of [terms, privacy, refund]) {
      expect(doc).toContain("RC: 8227250");
      expect(doc).toContain("info@theoremteam.net");
    }
  });
});
