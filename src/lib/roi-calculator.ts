export const roiCurrencies = ["USD", "GBP", "EUR", "CAD", "AUD", "NGN"] as const;
export type RoiCurrency = (typeof roiCurrencies)[number];

export type RoiField = "sessions" | "currentConversionRate" | "currentAov" | "targetConversionRate" | "targetAov";
export type RoiFormValues = Record<RoiField, string>;

export interface RoiNumericValues {
  sessions: number;
  currentConversionRate: number;
  currentAov: number;
  targetConversionRate: number;
  targetAov: number;
}

export interface RoiResults {
  currentMonthlyRevenue: number;
  targetMonthlyRevenue: number;
  additionalMonthlyRevenue: number;
  currentAnnualRevenue: number;
  targetAnnualRevenue: number;
  additionalAnnualRevenue: number;
  revenueIncreasePercent: number | null;
}

export const targetPrompt = "Enter your target numbers to see your potential impact.";

export function parseNumericInput(value: string): number | null {
  const normalized = value.replace(/,/g, "").trim();
  if (!normalized) return null;
  const parsed = Number(normalized);
  return Number.isFinite(parsed) ? parsed : null;
}

export function formatGroupedInput(value: string): string {
  if (!value) return "";
  const [integer = "", decimal] = value.split(".");
  const grouped = integer.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return decimal === undefined ? grouped : `${grouped}.${decimal}`;
}

export function relativeIncrease(value: number, percentage: number): number {
  return value * (1 + percentage / 100);
}

export function toInputNumber(value: number): string {
  return String(Math.round((value + Number.EPSILON) * 10000) / 10000);
}

export function calculateRoi(values: RoiNumericValues): RoiResults {
  const currentMonthlyRevenue = values.sessions * (values.currentConversionRate / 100) * values.currentAov;
  const targetMonthlyRevenue = values.sessions * (values.targetConversionRate / 100) * values.targetAov;
  const additionalMonthlyRevenue = targetMonthlyRevenue - currentMonthlyRevenue;
  const currentAnnualRevenue = currentMonthlyRevenue * 12;
  const targetAnnualRevenue = targetMonthlyRevenue * 12;
  const additionalAnnualRevenue = additionalMonthlyRevenue * 12;
  const revenueIncreasePercent = currentMonthlyRevenue === 0
    ? null
    : (additionalMonthlyRevenue / currentMonthlyRevenue) * 100;

  return {
    currentMonthlyRevenue,
    targetMonthlyRevenue,
    additionalMonthlyRevenue,
    currentAnnualRevenue,
    targetAnnualRevenue,
    additionalAnnualRevenue,
    revenueIncreasePercent,
  };
}

export function getRoiValidationMessage(values: RoiFormValues): string | null {
  if (!values.sessions.trim()) return "Enter your monthly sessions.";
  if (!values.currentConversionRate.trim()) return "Enter your current conversion rate.";
  if (!values.currentAov.trim()) return "Enter your current average order value.";

  const sessions = parseNumericInput(values.sessions);
  const currentConversionRate = parseNumericInput(values.currentConversionRate);
  const currentAov = parseNumericInput(values.currentAov);
  if (sessions === null || currentConversionRate === null || currentAov === null) return "Enter valid current numbers.";
  if (sessions < 0) return "Monthly sessions cannot be negative.";
  if (currentConversionRate < 0 || currentConversionRate > 100) return "Current conversion rate must be between 0 and 100.";
  if (currentAov < 0) return "Current average order value cannot be negative.";

  if (!values.targetConversionRate.trim() || !values.targetAov.trim()) return targetPrompt;
  const targetConversionRate = parseNumericInput(values.targetConversionRate);
  const targetAov = parseNumericInput(values.targetAov);
  if (targetConversionRate === null || targetAov === null) return "Enter valid target numbers.";
  if (targetConversionRate < 0 || targetConversionRate > 100) return "Target conversion rate must be between 0 and 100.";
  if (targetAov < 0) return "Target average order value cannot be negative.";
  return null;
}
