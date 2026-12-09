"use client";

import { useState } from "react";
import { calculate, parseAmount } from "@/lib/calc";
import { currencySymbol, formatCurrency, formatPercent } from "@/lib/format";

type Field = "price" | "productCost" | "shipping" | "feePct" | "adSpend";

const FIELDS: { id: Field; label: string; unit: "currency" | "percent"; hint?: string }[] = [
  { id: "price", label: "Selling price", unit: "currency" },
  { id: "productCost", label: "Product cost", unit: "currency" },
  { id: "shipping", label: "Shipping / packaging", unit: "currency" },
  { id: "feePct", label: "Platform fee", unit: "percent", hint: "e.g. Etsy, Amazon, Shopify" },
  { id: "adSpend", label: "Ad spend per unit", unit: "currency" },
];

const EMPTY: Record<Field, string> = { price: "", productCost: "", shipping: "", feePct: "", adSpend: "" };

// Digits with an optional decimal point and up to 2 decimals. Rejects "-", "e", letters.
const VALID_INPUT = /^\d*\.?\d{0,2}$/;

// Round to cents so tiny float residue (e.g. -0.000001) doesn't flip the sign or show "-$0.00".
const toCents = (n: number) => Math.round(n * 100) / 100 || 0;

export default function ProfitCalculator() {
  const [values, setValues] = useState(EMPTY);

  const nums = {
    price: parseAmount(values.price),
    productCost: parseAmount(values.productCost),
    shipping: parseAmount(values.shipping),
    feePct: parseAmount(values.feePct),
    adSpend: parseAmount(values.adSpend),
  };
  const result = calculate(nums);
  const profit = toCents(result.netProfit);
  const feeAmount = (nums.price * nums.feePct) / 100;

  const profitColor =
    profit > 0 ? "text-emerald-600 dark:text-emerald-400" : profit < 0 ? "text-red-600 dark:text-red-400" : "text-foreground";

  function handleChange(field: Field, raw: string) {
    const next = raw.replace(",", ".").trim();
    if (VALID_INPUT.test(next)) setValues((v) => ({ ...v, [field]: next }));
  }

  return (
    <div className="grid overflow-hidden rounded-3xl border border-border bg-surface shadow-xl shadow-black/5 md:grid-cols-2">
      {/* Inputs */}
      <section aria-labelledby="inputs-heading" className="p-6 sm:p-8">
        <div className="mb-6 flex items-center justify-between">
          <h2 id="inputs-heading" className="text-lg font-semibold">
            Your numbers
          </h2>
          <button
            type="button"
            onClick={() => setValues(EMPTY)}
            className="rounded-lg px-3 py-1.5 text-sm font-medium text-muted transition hover:bg-subtle hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Reset
          </button>
        </div>

        <div className="space-y-5">
          {FIELDS.map(({ id, label, unit, hint }) => {
            const invalid = id === "feePct" && result.feeInvalid;
            const describedBy = invalid ? `${id}-error` : hint ? `${id}-hint` : undefined;
            return (
              <div key={id}>
                <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
                  {label}
                </label>
                <div
                  className={`flex items-center rounded-xl border bg-background transition focus-within:ring-2 ${
                    invalid
                      ? "border-red-500 focus-within:ring-red-500/30"
                      : "border-border focus-within:border-accent focus-within:ring-accent/25"
                  }`}
                >
                  {unit === "currency" && (
                    <span className="pl-4 text-muted" aria-hidden="true">
                      {currencySymbol}
                    </span>
                  )}
                  <input
                    id={id}
                    name={id}
                    type="text"
                    inputMode="decimal"
                    autoComplete="off"
                    placeholder="0"
                    value={values[id]}
                    onChange={(e) => handleChange(id, e.target.value)}
                    aria-invalid={invalid || undefined}
                    aria-describedby={describedBy}
                    className="w-full min-w-0 bg-transparent px-3 py-3 text-lg tabular-nums outline-none placeholder:text-muted/60"
                  />
                  {unit === "percent" && (
                    <span className="pr-4 text-muted" aria-hidden="true">
                      %
                    </span>
                  )}
                </div>
                {invalid ? (
                  <p id={`${id}-error`} role="alert" className="mt-1.5 text-sm text-red-600 dark:text-red-400">
                    Platform fee must be below 100%.
                  </p>
                ) : (
                  hint && (
                    <p id={`${id}-hint`} className="mt-1.5 text-xs text-muted">
                      {hint}
                    </p>
                  )
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Results */}
      <section
        aria-labelledby="results-heading"
        aria-live="polite"
        className="flex flex-col gap-4 border-t border-border bg-subtle p-6 sm:p-8 md:border-t-0 md:border-l"
      >
        <h2 id="results-heading" className="text-lg font-semibold">
          Results
        </h2>

        <div className="rounded-2xl bg-surface p-5 shadow-sm">
          <p className="text-sm font-medium text-muted">Net profit per unit</p>
          <p className={`mt-1 text-4xl font-bold tracking-tight tabular-nums sm:text-5xl ${profitColor}`}>
            {formatCurrency(profit)}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Tile label="Profit margin" value={formatPercent(result.margin === null ? null : toCents(result.margin))} valueClass={result.margin === null ? "text-muted" : profitColor} />
          <Tile
            label="Break-even price"
            value={result.breakEven === null ? "—" : formatCurrency(result.breakEven)}
            note={result.feeInvalid ? "Fee must be below 100%" : undefined}
          />
        </div>

        <div className="rounded-2xl bg-surface p-5 shadow-sm">
          <div className="flex items-baseline justify-between">
            <p className="text-sm font-medium text-muted">Total cost per unit</p>
            <p className="text-2xl font-semibold tabular-nums">{formatCurrency(result.totalCost)}</p>
          </div>
          <dl className="mt-3 space-y-1 border-t border-border pt-3 text-sm">
            <Row label="Product" value={nums.productCost} />
            <Row label="Shipping / packaging" value={nums.shipping} />
            <Row label={`Platform fee (${formatPercent(nums.feePct)})`} value={feeAmount} />
            <Row label="Ads" value={nums.adSpend} />
          </dl>
        </div>
      </section>
    </div>
  );
}

function Tile({ label, value, note, valueClass = "" }: { label: string; value: string; note?: string; valueClass?: string }) {
  return (
    <div className="rounded-2xl bg-surface p-5 shadow-sm">
      <p className="text-sm font-medium text-muted">{label}</p>
      <p className={`mt-1 text-2xl font-semibold tabular-nums ${valueClass}`}>{value}</p>
      <p className="mt-1 min-h-4 text-xs text-red-600 dark:text-red-400">{note}</p>
    </div>
  );
}

function Row({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex justify-between text-muted">
      <dt>{label}</dt>
      <dd className="tabular-nums">{formatCurrency(value)}</dd>
    </div>
  );
}
