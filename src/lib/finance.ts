/**
 * VYRON deterministic real-estate finance engine.
 *
 * Every figure is calculated with plain arithmetic from validated inputs.
 * Missing or invalid inputs are reported, never guessed: any metric that
 * depends on them returns `value: null` together with the reason.
 *
 * Formulas (annual figures unless stated):
 *   Gross potential rent (GPR)  = monthly rent (total, all units) × 12
 *   Vacancy & credit loss       = GPR × vacancy rate
 *   Effective gross income (EGI)= GPR − vacancy loss + other income
 *   Net operating income (NOI)  = EGI − operating expenses
 *   Cap rate                    = NOI ÷ purchase price
 *   Gross rent multiplier (GRM) = purchase price ÷ GPR
 *   Expense ratio               = operating expenses ÷ EGI
 *   Loan amount                 = price × (1 − down payment %)
 *   Monthly debt service        = L·r ÷ (1 − (1 + r)^−n), r = annual rate ÷ 12, n = years × 12
 *                                 (L ÷ n when the rate is 0)
 *   Annual debt service (ADS)   = monthly payment × 12
 *   Cash flow before tax        = NOI − ADS
 *   Cash invested               = down payment + closing costs (price × closing %)
 *   Cash-on-cash return         = cash flow ÷ cash invested
 *   DSCR                        = NOI ÷ ADS
 */

export type PropertyInputs = {
  askingPrice: number | null;
  units: number | null;
  /** Total scheduled monthly rent across all units. */
  monthlyRent: number | null;
  /** Annual other income (parking, laundry…). null = not provided. */
  otherIncome: number | null;
  /** Annual operating expenses (excluding debt service). */
  operatingExpenses: number | null;
};

export type Assumptions = {
  vacancyRatePct: number;
  downPaymentPct: number;
  interestRatePct: number;
  amortizationYears: number;
  closingCostsPct: number;
};

export const DEFAULT_ASSUMPTIONS: Assumptions = {
  vacancyRatePct: 5,
  downPaymentPct: 25,
  interestRatePct: 6.5,
  amortizationYears: 30,
  closingCostsPct: 2,
};

export type InputKey = keyof PropertyInputs | keyof Assumptions;

export type Issue = { field: InputKey; message: string; severity: "error" | "warning" };

export type MetricKey =
  | "grossPotentialRent"
  | "vacancyLoss"
  | "effectiveGrossIncome"
  | "operatingExpenses"
  | "netOperatingIncome"
  | "capRate"
  | "grossRentMultiplier"
  | "expenseRatio"
  | "pricePerUnit"
  | "loanAmount"
  | "monthlyDebtService"
  | "annualDebtService"
  | "annualCashFlow"
  | "monthlyCashFlow"
  | "cashInvested"
  | "cashOnCash"
  | "dscr";

export type MetricFormat = "currency" | "percent" | "ratio" | "multiple";

export type Metric = {
  key: MetricKey;
  label: string;
  value: number | null;
  format: MetricFormat;
  formula: string;
  /** Inputs that were missing or invalid when value is null. */
  blockedBy: InputKey[];
};

export type FinanceResult = {
  metrics: Record<MetricKey, Metric>;
  issues: Issue[];
  /** Plain-language assumptions applied to this calculation. */
  assumptionNotes: string[];
};

export const INPUT_LABELS: Record<InputKey, string> = {
  askingPrice: "Asking price",
  units: "Number of units",
  monthlyRent: "Monthly rent (total)",
  otherIncome: "Other income (annual)",
  operatingExpenses: "Operating expenses (annual)",
  vacancyRatePct: "Vacancy rate",
  downPaymentPct: "Down payment",
  interestRatePct: "Interest rate",
  amortizationYears: "Amortization",
  closingCostsPct: "Closing costs",
};

type Rule = { min: number; max: number; integer?: boolean; minExclusive?: boolean };

const RULES: Record<InputKey, Rule> = {
  askingPrice: { min: 0, max: 5e9, minExclusive: true },
  units: { min: 1, max: 10000, integer: true },
  monthlyRent: { min: 0, max: 1e8 },
  otherIncome: { min: 0, max: 1e9 },
  operatingExpenses: { min: 0, max: 1e9 },
  vacancyRatePct: { min: 0, max: 100 },
  downPaymentPct: { min: 0, max: 100 },
  interestRatePct: { min: 0, max: 30 },
  amortizationYears: { min: 1, max: 40, integer: true },
  closingCostsPct: { min: 0, max: 15 },
};

/** Returns an error message if the value violates its rule, otherwise null. */
export function validateValue(field: InputKey, value: number): string | null {
  const r = RULES[field];
  const label = INPUT_LABELS[field];
  if (!Number.isFinite(value)) return `${label} must be a number.`;
  if (r.minExclusive ? value <= r.min : value < r.min)
    return `${label} must be ${r.minExclusive ? "greater than" : "at least"} ${r.min}.`;
  if (value > r.max) return `${label} must be at most ${r.max.toLocaleString("en-US")}.`;
  if (r.integer && !Number.isInteger(value)) return `${label} must be a whole number.`;
  return null;
}

/** Fixed-rate amortizing payment. Exported for testing. */
export function monthlyPayment(principal: number, annualRatePct: number, years: number) {
  const n = years * 12;
  if (principal === 0) return 0;
  const r = annualRatePct / 100 / 12;
  if (r === 0) return principal / n;
  return (principal * r) / (1 - Math.pow(1 + r, -n));
}

export function calculate(inputs: PropertyInputs, assumptions: Assumptions): FinanceResult {
  const issues: Issue[] = [];
  const ok = new Map<InputKey, number>();

  const check = (field: InputKey, value: number | null, required: boolean) => {
    if (value === null || value === undefined) {
      if (required) issues.push({ field, message: `${INPUT_LABELS[field]} is missing.`, severity: "error" });
      return;
    }
    const err = validateValue(field, value);
    if (err) issues.push({ field, message: err, severity: "error" });
    else ok.set(field, value);
  };

  check("askingPrice", inputs.askingPrice, true);
  check("units", inputs.units, false);
  check("monthlyRent", inputs.monthlyRent, true);
  check("otherIncome", inputs.otherIncome, false);
  check("operatingExpenses", inputs.operatingExpenses, true);
  (Object.keys(assumptions) as (keyof Assumptions)[]).forEach((k) => check(k, assumptions[k], true));

  const assumptionNotes: string[] = [];
  let otherIncome = ok.get("otherIncome");
  if (inputs.otherIncome === null) {
    otherIncome = 0;
    assumptionNotes.push("Other income was not provided and is treated as $0 (conservative).");
  }
  assumptionNotes.push(
    `Vacancy and credit loss of ${assumptions.vacancyRatePct}% of gross potential rent.`,
    `Financing: ${assumptions.downPaymentPct}% down, ${assumptions.interestRatePct}% fixed interest, ${assumptions.amortizationYears}-year amortization.`,
    `Closing costs of ${assumptions.closingCostsPct}% of the price are added to cash invested.`,
    "Figures are pre-tax and exclude capital expenditure reserves unless included in operating expenses.",
  );

  type Dep = InputKey;
  const metrics = {} as Record<MetricKey, Metric>;
  const def = (
    key: MetricKey,
    label: string,
    format: MetricFormat,
    formula: string,
    deps: Dep[],
    compute: (g: (k: Dep) => number) => number | null,
  ) => {
    const blockedBy = deps.filter((d) => !(d === "otherIncome" ? otherIncome !== undefined : ok.has(d)));
    let value: number | null = null;
    if (blockedBy.length === 0) {
      const v = compute((k) => (k === "otherIncome" ? (otherIncome as number) : (ok.get(k) as number)));
      value = v === null || !Number.isFinite(v) ? null : v;
    }
    metrics[key] = { key, label, format, formula, value, blockedBy };
  };

  const gpr = (g: (k: Dep) => number) => g("monthlyRent") * 12;
  const egi = (g: (k: Dep) => number) => gpr(g) * (1 - g("vacancyRatePct") / 100) + g("otherIncome");
  const noi = (g: (k: Dep) => number) => egi(g) - g("operatingExpenses");
  const loan = (g: (k: Dep) => number) => g("askingPrice") * (1 - g("downPaymentPct") / 100);
  const mds = (g: (k: Dep) => number) => monthlyPayment(loan(g), g("interestRatePct"), g("amortizationYears"));
  const ads = (g: (k: Dep) => number) => mds(g) * 12;
  const invested = (g: (k: Dep) => number) =>
    g("askingPrice") * (g("downPaymentPct") / 100) + g("askingPrice") * (g("closingCostsPct") / 100);

  const INC: Dep[] = ["monthlyRent", "vacancyRatePct", "otherIncome"];
  const NOI: Dep[] = [...INC, "operatingExpenses"];
  const DEBT: Dep[] = ["askingPrice", "downPaymentPct", "interestRatePct", "amortizationYears"];

  def("grossPotentialRent", "Gross potential rent (annual income)", "currency", "Monthly rent × 12", ["monthlyRent"], gpr);
  def("vacancyLoss", "Vacancy & credit loss", "currency", "GPR × vacancy rate", ["monthlyRent", "vacancyRatePct"], (g) => gpr(g) * (g("vacancyRatePct") / 100));
  def("effectiveGrossIncome", "Effective gross income", "currency", "GPR − vacancy + other income", INC, egi);
  def("operatingExpenses", "Operating expenses", "currency", "As provided (annual)", ["operatingExpenses"], (g) => g("operatingExpenses"));
  def("netOperatingIncome", "Net operating income (NOI)", "currency", "EGI − operating expenses", NOI, noi);
  def("capRate", "Cap rate", "percent", "NOI ÷ price", [...NOI, "askingPrice"], (g) => noi(g) / g("askingPrice"));
  def("grossRentMultiplier", "Gross rent multiplier", "multiple", "Price ÷ GPR", ["askingPrice", "monthlyRent"], (g) => (gpr(g) === 0 ? null : g("askingPrice") / gpr(g)));
  def("expenseRatio", "Expense ratio", "percent", "Operating expenses ÷ EGI", NOI, (g) => (egi(g) === 0 ? null : g("operatingExpenses") / egi(g)));
  def("pricePerUnit", "Price per unit", "currency", "Price ÷ units", ["askingPrice", "units"], (g) => g("askingPrice") / g("units"));
  def("loanAmount", "Loan amount", "currency", "Price × (1 − down payment)", ["askingPrice", "downPaymentPct"], loan);
  def("monthlyDebtService", "Monthly debt service", "currency", "Amortizing payment on the loan", DEBT, mds);
  def("annualDebtService", "Annual debt service", "currency", "Monthly debt service × 12", DEBT, ads);
  def("annualCashFlow", "Annual cash flow (pre-tax)", "currency", "NOI − annual debt service", [...NOI, ...DEBT], (g) => noi(g) - ads(g));
  def("monthlyCashFlow", "Monthly cash flow (pre-tax)", "currency", "Annual cash flow ÷ 12", [...NOI, ...DEBT], (g) => (noi(g) - ads(g)) / 12);
  def("cashInvested", "Cash invested", "currency", "Down payment + closing costs", ["askingPrice", "downPaymentPct", "closingCostsPct"], invested);
  def("cashOnCash", "Cash-on-cash return", "percent", "Annual cash flow ÷ cash invested", [...NOI, ...DEBT, "closingCostsPct"], (g) =>
    invested(g) === 0 ? null : (noi(g) - ads(g)) / invested(g),
  );
  def("dscr", "Debt service coverage (DSCR)", "ratio", "NOI ÷ annual debt service", [...NOI, ...DEBT], (g) => (ads(g) === 0 ? null : noi(g) / ads(g)));

  // Sanity warnings (do not block calculation).
  const egiV = metrics.effectiveGrossIncome.value;
  const opex = ok.get("operatingExpenses");
  if (egiV !== null && opex !== undefined && egiV > 0 && opex / egiV > 0.8)
    issues.push({ field: "operatingExpenses", message: "Operating expenses exceed 80% of effective gross income. Please verify.", severity: "warning" });
  const units = ok.get("units");
  const rent = ok.get("monthlyRent");
  if (units && rent !== undefined && rent / units < 100)
    issues.push({ field: "monthlyRent", message: "Average rent per unit is under $100/month. Check that the total monthly rent was entered.", severity: "warning" });

  return { metrics, issues, assumptionNotes };
}

export function formatMetric(value: number | null, format: MetricFormat) {
  if (value === null) return "—";
  switch (format) {
    case "currency":
      return value.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
    case "percent":
      return `${(value * 100).toFixed(2)}%`;
    case "ratio":
      return `${value.toFixed(2)}×`;
    case "multiple":
      return `${value.toFixed(2)}×`;
  }
}
