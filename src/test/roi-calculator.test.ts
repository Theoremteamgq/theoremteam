import { describe, expect, it } from "vitest";
import {
  calculateRoi,
  getRoiValidationMessage,
  parseNumericInput,
  relativeIncrease,
  targetPrompt,
  type RoiFormValues,
  type RoiNumericValues,
} from "@/lib/roi-calculator";

const scenario: RoiNumericValues = {
  sessions: 100000,
  currentConversionRate: 2,
  currentAov: 75,
  targetConversionRate: 3,
  targetAov: 93.75,
};

const formValues: RoiFormValues = {
  sessions: "100000",
  currentConversionRate: "2",
  currentAov: "75",
  targetConversionRate: "3",
  targetAov: "93.75",
};

describe("ROI calculations", () => {
  it("calculates current monthly revenue from sessions, conversion rate and AOV", () => {
    expect(calculateRoi(scenario).currentMonthlyRevenue).toBe(150000);
  });
  it("calculates target monthly revenue from the target scenario", () => {
    expect(calculateRoi(scenario).targetMonthlyRevenue).toBe(281250);
  });
  it("calculates additional monthly revenue", () => {
    expect(calculateRoi(scenario).additionalMonthlyRevenue).toBe(131250);
  });
  it("calculates current annual revenue", () => {
    expect(calculateRoi(scenario).currentAnnualRevenue).toBe(1800000);
  });
  it("calculates target annual revenue", () => {
    expect(calculateRoi(scenario).targetAnnualRevenue).toBe(3375000);
  });
  it("calculates additional annual revenue", () => {
    expect(calculateRoi(scenario).additionalAnnualRevenue).toBe(1575000);
  });
  it("calculates the revenue increase percentage", () => {
    expect(calculateRoi(scenario).revenueIncreasePercent).toBe(87.5);
  });
  it("treats the conversion quick select as a relative increase", () => {
    expect(relativeIncrease(2, 50)).toBe(3);
  });
  it("treats the AOV quick select as a relative increase", () => {
    expect(relativeIncrease(75, 25)).toBe(93.75);
  });
  it("calculates lower targets accurately without forcing a positive result", () => {
    const results = calculateRoi({ ...scenario, targetConversionRate: 1, targetAov: 50 });
    expect(results.additionalMonthlyRevenue).toBe(-100000);
    expect(results.revenueIncreasePercent).toBeCloseTo(-66.6667, 4);
  });
  it("handles zero current revenue without NaN or Infinity", () => {
    const results = calculateRoi({ ...scenario, currentConversionRate: 0 });
    expect(results.revenueIncreasePercent).toBeNull();
    expect(results.additionalMonthlyRevenue).toBe(281250);
    expect(Number.isFinite(results.targetAnnualRevenue)).toBe(true);
  });
});

describe("ROI input validation", () => {
  it("parses comma-formatted numbers", () => {
    expect(parseNumericInput("100,000")).toBe(100000);
  });
  it("requests monthly sessions when empty", () => {
    expect(getRoiValidationMessage({ ...formValues, sessions: "" })).toBe("Enter your monthly sessions.");
  });
  it("requests the current conversion rate when empty", () => {
    expect(getRoiValidationMessage({ ...formValues, currentConversionRate: "" })).toBe("Enter your current conversion rate.");
  });
  it("requests the current AOV when empty", () => {
    expect(getRoiValidationMessage({ ...formValues, currentAov: "" })).toBe("Enter your current average order value.");
  });
  it("requests both targets before showing a projection", () => {
    expect(getRoiValidationMessage({ ...formValues, targetConversionRate: "", targetAov: "" })).toBe(targetPrompt);
  });
  it("accepts valid targets", () => {
    expect(getRoiValidationMessage(formValues)).toBeNull();
  });
});
