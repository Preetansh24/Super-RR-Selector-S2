/**
 * Format helper functions enforcing the competition rules:
 * - Scores: 3 decimals with explicit sign (+0.080, -0.001)
 * - Strike Rates: whole number (180, 155)
 * - Economies: 2 decimals (5.56, 10.52)
 * - Percentages: whole percent (28%, 98%)
 * - Null / undefined: quiet em-dash ("—"), NEVER 0
 */

export function formatScore(val: number | null | undefined): string {
  if (val === null || val === undefined || isNaN(val)) return "—";
  const formatted = val.toFixed(3);
  return val > 0 ? `+${formatted}` : formatted;
}

export function formatStrikeRate(val: number | null | undefined): string {
  if (val === null || val === undefined || isNaN(val)) return "—";
  return Math.round(val).toString();
}

export function formatEconomy(val: number | null | undefined): string {
  if (val === null || val === undefined || isNaN(val)) return "—";
  return val.toFixed(2);
}

export function formatPercent(val: number | null | undefined): string {
  if (val === null || val === undefined || isNaN(val)) return "—";
  // If value is between 0 and 1, convert to 0-100%
  const pct = val <= 1 && val >= 0 ? val * 100 : val;
  return `${Math.round(pct)}%`;
}

export function formatDecimals(val: number | null | undefined, digits = 2): string {
  if (val === null || val === undefined || isNaN(val)) return "—";
  return val.toFixed(digits);
}

export function formatNumber(val: number | null | undefined): string {
  if (val === null || val === undefined || isNaN(val)) return "—";
  return new Intl.NumberFormat("en-IN").format(val);
}

