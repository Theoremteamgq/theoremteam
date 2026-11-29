import { describe, expect, it } from "vitest";
import { croResults } from "@/components/cro-results-data";
import { wrapResultsPosition } from "@/components/cro-results-showcase";

describe("CRO result evidence", () => {
  it("uses the seven genuine screenshots without the repeated layout reference", () => {
    expect(croResults).toHaveLength(7);
    expect(croResults.every((result) => !result.src.includes("122525"))).toBe(true);
    expect(new Set(croResults.map((result) => result.src)).size).toBe(7);
  });
  it("continues into the identical middle segment at the right seam", () => {
    expect(wrapResultsPosition(5321, 2660)).toBe(2661);
  });
  it("continues into the identical middle segment when dragged left", () => {
    expect(wrapResultsPosition(2659, 2660)).toBe(5319);
    expect(wrapResultsPosition(-1, 2660)).toBe(5319);
  });
  it("keeps the position unchanged before a sequence is measured", () => {
    expect(wrapResultsPosition(140, 0)).toBe(140);
  });
});