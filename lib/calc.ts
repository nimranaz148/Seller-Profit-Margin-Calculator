export type CalcInput = {
  price: number;
  productCost: number;
  shipping: number;
  feePct: number;
  adSpend: number;
};

export type CalcResult = {
  totalCost: number;
  netProfit: number;
  /** Percentage, or null when price is 0 (margin is undefined). */
  margin: number | null;
  /** Price needed to cover all costs, or null when fee >= 100%. */
  breakEven: number | null;
  /** True when the platform fee is 100% or more. */
  feeInvalid: boolean;
};

/** Parses a raw input string. Empty, partial or invalid input becomes 0; negatives are clamped to 0. */
export function parseAmount(raw: string): number {
  const n = Number.parseFloat(raw);
  return Number.isFinite(n) && n > 0 ? n : 0;
}

export function calculate({ price, productCost, shipping, feePct, adSpend }: CalcInput): CalcResult {
  const fixedCosts = productCost + shipping + adSpend;
  const totalCost = fixedCosts + (price * feePct) / 100;
  const netProfit = price - totalCost;
  const feeInvalid = feePct >= 100;

  return {
    totalCost,
    netProfit,
    margin: price > 0 ? (netProfit / price) * 100 : null,
    breakEven: feeInvalid ? null : fixedCosts / (1 - feePct / 100),
    feeInvalid,
  };
}
