import { describe, expect, it } from "vitest";
import { companyOrigin } from "@/components/about-theorem-data";

describe("Company origin", () => {
  it("uses the owner-supplied 2022 founding year", () => {
    expect(companyOrigin.founded).toBe(2022);
  });
  it("credits Remilekun Adeagbo as the founder", () => {
    expect(companyOrigin.founder).toBe("Remilekun Adeagbo");
  });
});