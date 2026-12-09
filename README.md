# E-commerce Profit Calculator

**Live demo:** https://seller-profit-margin-calculator.vercel.app/

[![Profit Calculator preview](https://seller-profit-margin-calculator.vercel.app/opengraph-image)](https://seller-profit-margin-calculator.vercel.app/)

A fast, single-page profit calculator for online sellers. Built with Next.js (App Router), TypeScript and Tailwind CSS. Everything runs client-side: no backend and no runtime dependencies beyond Next/React.

## Features

- **Instant results** that update as you type, with no submit button
- Net profit, profit margin, total cost (with a breakdown) and break-even price per unit
- Profit is shown in **green** when positive and **red** when negative
- Mobile-first layout: stacked on phones, two columns (inputs | results) on desktop
- `inputMode="decimal"` brings up the numeric keyboard on mobile; currency formatting via `Intl.NumberFormat`
- Distinctive "profit receipt" design: dark ink canvas, results printed on a paper receipt with a profit/loss stamp, margin meter and torn edge (pure CSS, no images or UI libraries)
- SEO metadata, Open Graph/Twitter tags and a generated OG image
- Accessible: labelled inputs, `aria-live` results, `aria-invalid` on validation errors

## Formulas

| Output | Formula |
|---|---|
| Total cost | `product + shipping + (price × fee% / 100) + ad spend` |
| Net profit | `price − total cost` |
| Profit margin | `net profit ÷ price × 100` |
| Break-even price | `(product + shipping + ad spend) ÷ (1 − fee% / 100)` |

Example: price 50, product 15, shipping 5, fee 10%, ads 4 → total cost **29**, profit **21**, margin **42%**, break-even **26.67**.

## Edge cases

- Empty or partial inputs (e.g. `""`, `"."`) count as **0**.
- **Price = 0**: margin shows "—" (no divide-by-zero).
- **Fee ≥ 100%**: a validation message is shown instead of a break-even price.
- **Negative values** can't be entered. Input is restricted to digits and one decimal point.

## Getting started

Requires Node.js 22.18+ (tests use Node's built-in TypeScript support).

```bash
npm install
npm run dev      # http://localhost:3000
npm test         # unit tests for the calculation logic (node:test)
npm run build && npm start   # production build
```

On Vercel, OG image URLs automatically use the production domain. Elsewhere, set `NEXT_PUBLIC_SITE_URL` (e.g. `https://example.com`).

## Project structure

```
app/
  layout.tsx                 # metadata, OG/Twitter tags, fonts
  page.tsx                   # page shell (server component)
  opengraph-image.tsx        # generated 1200×630 OG image
  components/ProfitCalculator.tsx  # interactive calculator (client component)
lib/
  calc.ts                    # pure calculation + input parsing
  calc.test.mts              # unit tests
  format.ts                  # currency / percent formatting (change currency here)
```
