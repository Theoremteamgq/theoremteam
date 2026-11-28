import { useMemo, useState, type ChangeEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  calculateRoi,
  formatGroupedInput,
  getRoiValidationMessage,
  parseNumericInput,
  relativeIncrease,
  roiCurrencies,
  targetPrompt,
  toInputNumber,
  type RoiCurrency,
  type RoiField,
  type RoiFormValues,
  type RoiResults,
} from "@/lib/roi-calculator";

const initialValues: RoiFormValues = {
  sessions: "100000",
  currentConversionRate: "2",
  currentAov: "75",
  targetConversionRate: "",
  targetAov: "",
};

interface NumberFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  prefix?: string;
  suffix?: string;
  grouped?: boolean;
  integer?: boolean;
}

function NumberField({ id, label, value, onChange, placeholder, prefix, suffix, grouped = false, integer = false }: NumberFieldProps) {
  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const raw = event.target.value.replace(/,/g, "");
    if (/^\d*\.?\d*$/.test(raw)) onChange(integer ? raw.split(".")[0] ?? "" : raw);
  }

  return (
    <div className="roi-field">
      <label htmlFor={id}>{label}</label>
      <div className="roi-input-shell">
        {prefix && <span className="roi-input-affix" aria-hidden="true">{prefix}</span>}
        <input
          id={id}
          type="text"
          inputMode={integer ? "numeric" : "decimal"}
          autoComplete="off"
          placeholder={placeholder}
          value={grouped ? formatGroupedInput(value) : value}
          onChange={handleChange}
        />
        {suffix && <span className="roi-input-affix" aria-hidden="true">{suffix}</span>}
      </div>
    </div>
  );
}

interface QuickSelectProps {
  inputId: string;
  label: string;
  options: number[];
  onSelect: (percentage: number) => void;
  disabled: boolean;
}

function QuickSelect({ inputId, label, options, onSelect, disabled }: QuickSelectProps) {
  return (
    <div className="roi-quick-row" aria-label={label}>
      <div className="roi-quick-options">
        {options.map(option => (
          <button key={option} type="button" onClick={() => onSelect(option)} disabled={disabled}>+{option}%</button>
        ))}
      </div>
      <button className="roi-manual" type="button" onClick={() => document.getElementById(inputId)?.focus()}>Or enter your own target <ArrowRight aria-hidden="true" /></button>
    </div>
  );
}

function formatCurrency(value: number, currency: RoiCurrency): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    currencyDisplay: "narrowSymbol",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(value);
}

function formatSignedCurrency(value: number, currency: RoiCurrency): string {
  if (value === 0) return formatCurrency(0, currency);
  return `${value > 0 ? "+" : "−"}${formatCurrency(Math.abs(value), currency)}`;
}

function formatPercent(value: number): string {
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 }).format(Math.abs(value));
}

function formatSignedPercent(value: number): string {
  if (value === 0) return "0%";
  return `${value > 0 ? "+" : "−"}${formatPercent(value)}%`;
}

function potentialStatement(results: RoiResults): string {
  const percent = results.revenueIncreasePercent;
  if (percent === null) return "PERCENTAGE CHANGE UNAVAILABLE";
  if (percent === 0) return "0% REVENUE CHANGE";
  return `${formatPercent(percent)}% ${percent > 0 ? "MORE" : "LESS"} REVENUE`;
}

export function RoiCalculator() {
  const [currency, setCurrency] = useState<RoiCurrency>("USD");
  const [values, setValues] = useState<RoiFormValues>(initialValues);
  const validation = getRoiValidationMessage(values);
  const results = useMemo(() => {
    if (validation !== null) return null;
    return calculateRoi({
      sessions: parseNumericInput(values.sessions) ?? 0,
      currentConversionRate: parseNumericInput(values.currentConversionRate) ?? 0,
      currentAov: parseNumericInput(values.currentAov) ?? 0,
      targetConversionRate: parseNumericInput(values.targetConversionRate) ?? 0,
      targetAov: parseNumericInput(values.targetAov) ?? 0,
    });
  }, [validation, values]);

  const currencySymbol = useMemo(() => {
    const part = new Intl.NumberFormat("en-US", { style: "currency", currency, currencyDisplay: "narrowSymbol" })
      .formatToParts(0)
      .find(item => item.type === "currency");
    return part?.value ?? currency;
  }, [currency]);

  function update(field: RoiField, value: string) {
    setValues(current => ({ ...current, [field]: value }));
  }

  function applyRelativeTarget(field: "targetConversionRate" | "targetAov", percentage: number) {
    const sourceField = field === "targetConversionRate" ? "currentConversionRate" : "currentAov";
    const currentValue = parseNumericInput(values[sourceField]);
    if (currentValue === null) return;
    update(field, toInputNumber(relativeIncrease(currentValue, percentage)));
  }

  const resultRows = results ? [
    { key: "current-month", label: "CURRENT MONTHLY REVENUE", value: formatCurrency(results.currentMonthlyRevenue, currency), positive: false },
    { key: "target-month", label: "TARGET MONTHLY REVENUE", value: formatCurrency(results.targetMonthlyRevenue, currency), positive: false },
    { key: "additional-month", label: "ADDITIONAL MONTHLY REVENUE", value: formatSignedCurrency(results.additionalMonthlyRevenue, currency), positive: results.additionalMonthlyRevenue > 0 },
    { key: "current-year", label: "CURRENT ANNUAL REVENUE", value: formatCurrency(results.currentAnnualRevenue, currency), positive: false },
    { key: "target-year", label: "TARGET ANNUAL REVENUE", value: formatCurrency(results.targetAnnualRevenue, currency), positive: false },
    { key: "additional-year", label: "ADDITIONAL ANNUAL REVENUE", value: formatSignedCurrency(results.additionalAnnualRevenue, currency), positive: results.additionalAnnualRevenue > 0 },
    { key: "increase", label: "REVENUE INCREASE", value: results.revenueIncreasePercent === null ? "—" : formatSignedPercent(results.revenueIncreasePercent), positive: (results.revenueIncreasePercent ?? 0) > 0 },
  ] : [];

  return (
    <div className="roi-calculator-shell">
      <section className="roi-inputs" aria-labelledby="roi-current-heading">
        <div className="roi-panel-heading">
          <h2 id="roi-current-heading">YOUR CURRENT NUMBERS</h2>
          <label className="roi-currency">CURRENCY
            <select value={currency} onChange={event => setCurrency(event.target.value as RoiCurrency)} aria-label="Currency">
              {roiCurrencies.map(option => <option key={option} value={option}>{option}</option>)}
            </select>
          </label>
        </div>
        <NumberField id="monthly-sessions" label="MONTHLY WEBSITE SESSIONS" value={values.sessions} onChange={value => update("sessions", value)} placeholder="100,000" grouped integer />
        <NumberField id="current-conversion-rate" label="CURRENT CONVERSION RATE" value={values.currentConversionRate} onChange={value => update("currentConversionRate", value)} placeholder="2.0" suffix="%" />
        <NumberField id="current-aov" label="CURRENT AVERAGE ORDER VALUE" value={values.currentAov} onChange={value => update("currentAov", value)} placeholder="75" prefix={currencySymbol} grouped />

        <div className="roi-target-block">
          <h2>YOUR TARGET NUMBERS</h2>
          <div>
            <NumberField id="target-conversion-rate" label="TARGET CONVERSION RATE" value={values.targetConversionRate} onChange={value => update("targetConversionRate", value)} placeholder="3.0" suffix="%" />
            <QuickSelect inputId="target-conversion-rate" label="Target conversion rate quick select" options={[25, 50, 100]} onSelect={percentage => applyRelativeTarget("targetConversionRate", percentage)} disabled={parseNumericInput(values.currentConversionRate) === null} />
          </div>
          <div>
            <NumberField id="target-aov" label="TARGET AVERAGE ORDER VALUE" value={values.targetAov} onChange={value => update("targetAov", value)} placeholder="93.75" prefix={currencySymbol} grouped />
            <QuickSelect inputId="target-aov" label="Target average order value quick select" options={[10, 25, 50]} onSelect={percentage => applyRelativeTarget("targetAov", percentage)} disabled={parseNumericInput(values.currentAov) === null} />
          </div>
        </div>
      </section>

      <section className="roi-results" aria-labelledby="roi-results-heading">
        <h2 id="roi-results-heading">WHAT YOU COULD GAIN</h2>
        {validation !== null ? (
          <div className={`roi-empty${validation === targetPrompt ? "" : " is-validation"}`} role="status">
            <p>{validation}</p>
          </div>
        ) : results ? (
          <>
            <dl className="roi-result-list">
              {resultRows.map(row => (
                <div key={row.key} className="roi-result-row">
                  <dt>{row.label}</dt>
                  <dd className={row.positive ? "is-positive" : ""}>{row.value}</dd>
                </div>
              ))}
            </dl>
            <div className="roi-potential" aria-live="polite">
              <p>YOUR POTENTIAL</p>
              <strong>{potentialStatement(results)}</strong>
              <span>{results.revenueIncreasePercent === null ? "Current revenue is zero, so a percentage change cannot be calculated." : "Based on the numbers you entered and the target scenario selected above."}</span>
              <small>This is a projection, not a guarantee.</small>
            </div>
          </>
        ) : null}
        <div className="roi-results-cta">
          <p>WANT TO TURN THESE NUMBERS INTO REAL GROWTH?</p>
          <Button asChild variant="project"><Link to="/build-with-us">BUILD WITH US <ArrowRight aria-hidden="true" /></Link></Button>
        </div>
      </section>
    </div>
  );
}
