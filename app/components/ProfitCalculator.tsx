"use client";

import { useState } from "react";
import { calculate, parseAmount } from "@/lib/calc";
import { currencySymbol, formatCurrency, formatPercent } from "@/lib/format";

type Field = "price" | "productCost" | "shipping" | "feePct" | "adSpend";

const FIELDS: { id: Field; label: string; unit: "currency" | "percent"; hint: string }[] = [
  { id: "price", label: "Selling price", unit: "currency", hint: "What the customer pays" },
  { id: "productCost", label: "Product cost", unit: "currency", hint: "Cost of goods per unit" },
  { id: "shipping", label: "Shipping & packaging", unit: "currency", hint: "Postage, boxes, labels" },
  { id: "feePct", label: "Platform fee", unit: "percent", hint: "Etsy, Amazon, Shopify, Stripe…" },
  { id: "adSpend", label: "Ad spend per unit", unit: "currency", hint: "Marketing cost per sale" },
];

const EMPTY: Record<Field, string> = { price: "", productCost: "", shipping: "", feePct: "", adSpend: "" };
const EXAMPLE: Record<Field, string> = { price: "50", productCost: "15", shipping: "5", feePct: "10", adSpend: "4" };

// Digits with an optional decimal point and up to 2 decimals. Rejects "-", "e", letters.
const VALID_INPUT = /^\d*\.?\d{0,2}$/;

// Round to cents so tiny float residue (e.g. -0.000001) doesn't flip the sign or show "-$0.00".
const toCents = (n: number) => Math.round(n * 100) / 100 || 0;

type Tone = "idle" | "profit" | "loss" | "even";

const TONE = {
  idle: { text: "text-paper-ink", stamp: null },
  profit: { text: "text-green-700", stamp: { label: "Profitable", cls: "border-green-700 text-green-700" } },
  loss: { text: "text-red-600", stamp: { label: "Loss", cls: "border-red-600 text-red-600" } },
  even: { text: "text-paper-ink", stamp: { label: "Break-even", cls: "border-amber-600 text-amber-700" } },
} as const;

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
  const margin = result.margin === null ? null : toCents(result.margin);
  const feeAmount = (nums.price * nums.feePct) / 100;
  const tone: Tone = nums.price === 0 && result.totalCost === 0 ? "idle" : profit > 0 ? "profit" : profit < 0 ? "loss" : "even";
  const t = TONE[tone];

  function handleChange(field: Field, raw: string) {
    const next = raw.replace(",", ".").trim();
    if (VALID_INPUT.test(next)) setValues((v) => ({ ...v, [field]: next }));
  }

  const pct = (v: number) => (nums.price > 0 ? formatPercent((v / nums.price) * 100) : "");

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[1fr_minmax(0,26rem)] lg:gap-12">
      {/* ---------- Inputs ---------- */}
      <section
        aria-labelledby="inputs-heading"
        className="rounded-3xl border border-line bg-panel p-5 shadow-2xl shadow-black/40 backdrop-blur-sm sm:p-8"
      >
        <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
          <h2 id="inputs-heading" className="text-lg font-semibold">
            Your numbers <span className="font-mono text-sm font-normal text-muted">/ per unit</span>
          </h2>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setValues(EXAMPLE)}
              className="rounded-full bg-lime px-4 py-2 text-sm font-semibold text-ink transition hover:brightness-110 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
            >
              Load example
            </button>
            <button
              type="button"
              onClick={() => setValues(EMPTY)}
              className="rounded-full border border-line px-4 py-2 text-sm font-medium text-muted transition hover:border-white/30 hover:text-foreground active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime"
            >
              Clear
            </button>
          </div>
        </div>

        <div className="grid gap-x-5 gap-y-6 sm:grid-cols-2">
          {FIELDS.map(({ id, label, unit, hint }, i) => {
            const invalid = id === "feePct" && result.feeInvalid;
            const showFeeAmount = id === "feePct" && !invalid && nums.feePct > 0 && nums.price > 0;
            return (
              <div key={id} className={i === 0 ? "sm:col-span-2" : undefined}>
                <label htmlFor={id} className="mb-2 flex items-baseline gap-2 text-sm font-medium">
                  <span className="font-mono text-xs text-lime" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {label}
                </label>
                <div
                  className={`flex items-center rounded-2xl border bg-ink/60 transition focus-within:ring-4 ${
                    invalid
                      ? "border-red-400 focus-within:ring-red-400/20"
                      : "border-line hover:border-white/20 focus-within:border-lime focus-within:ring-lime/15"
                  }`}
                >
                  {unit === "currency" && (
                    <span className="pl-4 font-mono text-lg text-muted" aria-hidden="true">
                      {currencySymbol}
                    </span>
                  )}
                  <input
                    id={id}
                    name={id}
                    type="text"
                    inputMode="decimal"
                    autoComplete="off"
                    placeholder="0.00"
                    value={values[id]}
                    onChange={(e) => handleChange(id, e.target.value)}
                    aria-invalid={invalid || undefined}
                    aria-describedby={`${id}-desc`}
                    className={`w-full min-w-0 bg-transparent px-3 font-mono tabular-nums outline-none placeholder:text-white/20 ${
                      i === 0 ? "py-4 text-3xl" : "py-3 text-xl"
                    }`}
                  />
                  {unit === "percent" && (
                    <span className="pr-4 font-mono text-lg text-muted" aria-hidden="true">
                      %
                    </span>
                  )}
                </div>
                <p
                  id={`${id}-desc`}
                  role={invalid ? "alert" : undefined}
                  className={`mt-2 text-xs ${invalid ? "font-medium text-red-400" : showFeeAmount ? "font-mono text-lime" : "text-muted"}`}
                >
                  {invalid ? "Platform fee must be below 100%." : showFeeAmount ? `= ${formatCurrency(feeAmount)} per sale` : hint}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ---------- Receipt ---------- */}
      <section aria-labelledby="results-heading" className="print-in lg:sticky lg:top-8">
        <div className="drop-shadow-[0_30px_40px_rgb(0_0_0/0.45)]">
          <div className="receipt-edge relative rounded-t-2xl bg-paper px-6 pt-7 pb-12 font-mono text-paper-ink sm:px-8">
            <div className="text-center">
              <h2 id="results-heading" className="text-sm font-bold tracking-[0.25em] uppercase">
                Profit Receipt
              </h2>
              <p className="mt-1 text-[11px] tracking-widest text-paper-muted uppercase">Per unit sold</p>
            </div>

            {t.stamp && (
              <span
                className={`pointer-events-none absolute top-20 right-5 -rotate-12 rounded-md border-[3px] px-2.5 py-0.5 text-sm font-bold tracking-widest uppercase opacity-80 mix-blend-multiply ${t.stamp.cls}`}
              >
                {t.stamp.label}
              </span>
            )}

            <Divider />

            <div aria-live="polite">
              <dl className="space-y-2 text-sm">
                <Line label="Selling price" value={formatCurrency(nums.price)} bold />
                <Line label="Product cost" value={`−${formatCurrency(nums.productCost)}`} pct={pct(nums.productCost)} />
                <Line label="Shipping & pack." value={`−${formatCurrency(nums.shipping)}`} pct={pct(nums.shipping)} />
                <Line label={`Fee (${formatPercent(nums.feePct)})`} value={`−${formatCurrency(feeAmount)}`} pct={pct(feeAmount)} />
                <Line label="Ad spend" value={`−${formatCurrency(nums.adSpend)}`} pct={pct(nums.adSpend)} />
              </dl>

              <Divider />

              <dl className="text-sm">
                <Line label="Total cost" value={formatCurrency(result.totalCost)} bold />
              </dl>

              <Divider double />

              <p className="text-xs tracking-[0.2em] text-paper-muted uppercase">Net profit</p>
              <p className={`mt-1 text-5xl font-bold tracking-tight tabular-nums sm:text-6xl ${t.text}`}>
                {formatCurrency(profit)}
              </p>

              <div className="mt-6 grid grid-cols-2 gap-4 border-t border-dashed border-paper-ink/25 pt-5">
                <div>
                  <p className="text-[11px] tracking-[0.2em] text-paper-muted uppercase">Margin</p>
                  <p className={`mt-1 text-2xl font-bold tabular-nums ${margin === null ? "text-paper-muted" : t.text}`}>
                    {formatPercent(margin)}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] tracking-[0.2em] text-paper-muted uppercase">Break-even</p>
                  <p className="mt-1 text-2xl font-bold tabular-nums">
                    {result.breakEven === null ? "—" : formatCurrency(result.breakEven)}
                  </p>
                  {result.feeInvalid && <p className="mt-1 text-[11px] font-semibold text-red-600">Fee must be &lt; 100%</p>}
                </div>
              </div>

              <MarginMeter margin={margin} />
            </div>

            <Divider />

            <div className="barcode mx-auto h-10 w-48" aria-hidden="true" />
            <p className="mt-2 text-center text-[11px] tracking-[0.3em] text-paper-muted uppercase">Thank you · Sell smart</p>
          </div>
        </div>
      </section>
    </div>
  );
}

function Line({ label, value, pct, bold }: { label: string; value: string; pct?: string; bold?: boolean }) {
  return (
    <div className={`flex items-baseline gap-2 ${bold ? "font-bold" : ""}`}>
      <dt className="flex min-w-0 flex-1 items-baseline gap-2">
        <span className="shrink-0">{label}</span>
        <span className="min-w-4 flex-1 translate-y-[-3px] border-b border-dotted border-paper-ink/30" aria-hidden="true" />
      </dt>
      <dd className="flex shrink-0 items-baseline gap-2 tabular-nums">
        {pct ? <span className="w-12 text-right text-[11px] text-paper-muted">{pct}</span> : null}
        {value}
      </dd>
    </div>
  );
}

function Divider({ double }: { double?: boolean }) {
  return (
    <div
      className={`my-5 border-paper-ink/30 ${double ? "h-1 border-y border-dashed" : "border-t border-dashed"}`}
      aria-hidden="true"
    />
  );
}

const CELLS = 20;

function MarginMeter({ margin }: { margin: number | null }) {
  const fill = margin === null ? 0 : Math.round((Math.min(Math.max(margin, 0), 100) / 100) * CELLS);
  const tier =
    margin === null ? "Add a selling price" : margin < 0 ? "Negative margin" : margin < 10 ? "Low margin" : margin < 30 ? "Okay margin" : "Healthy margin";
  const color = margin === null ? "bg-paper-muted" : margin < 10 ? "bg-red-600" : margin < 30 ? "bg-amber-500" : "bg-green-700";

  return (
    <div className="mt-5">
      <div className="flex gap-[3px]" role="meter" aria-label="Profit margin" aria-valuemin={0} aria-valuemax={100} aria-valuenow={margin === null ? 0 : Math.min(Math.max(margin, 0), 100)}>
        {Array.from({ length: CELLS }, (_, i) => (
          <span key={i} className={`h-3 flex-1 rounded-[2px] transition-colors duration-300 ${i < fill ? color : "bg-paper-ink/10"}`} />
        ))}
      </div>
      <p className="mt-2 flex justify-between text-[11px] tracking-widest text-paper-muted uppercase">
        <span>{tier}</span>
        <span>0 — 100%</span>
      </p>
    </div>
  );
}
