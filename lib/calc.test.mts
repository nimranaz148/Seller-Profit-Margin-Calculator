import { test } from "node:test";
import assert from "node:assert/strict";
import { calculate, parseAmount } from "./calc.ts";

const close = (actual: number | null, expected: number, eps = 0.005) =>
  assert.ok(actual !== null && Math.abs(actual - expected) < eps, `expected ${actual} ≈ ${expected}`);

test("spec example: 50 / 15 / 5 / 10% / 4", () => {
  const r = calculate({ price: 50, productCost: 15, shipping: 5, feePct: 10, adSpend: 4 });
  close(r.totalCost, 29);
  close(r.netProfit, 21);
  close(r.margin, 42);
  close(r.breakEven, 26.67);
  assert.equal(r.feeInvalid, false);
});

test("price 0 gives null margin and no NaN/Infinity", () => {
  const r = calculate({ price: 0, productCost: 10, shipping: 2, feePct: 10, adSpend: 1 });
  assert.equal(r.margin, null);
  close(r.totalCost, 13);
  close(r.netProfit, -13);
  for (const v of [r.totalCost, r.netProfit, r.breakEven]) assert.ok(Number.isFinite(v));
});

test("fee >= 100 invalidates break-even", () => {
  for (const feePct of [100, 150]) {
    const r = calculate({ price: 50, productCost: 15, shipping: 5, feePct, adSpend: 4 });
    assert.equal(r.breakEven, null);
    assert.equal(r.feeInvalid, true);
  }
});

test("all zeros", () => {
  const r = calculate({ price: 0, productCost: 0, shipping: 0, feePct: 0, adSpend: 0 });
  assert.deepEqual(r, { totalCost: 0, netProfit: 0, margin: null, breakEven: 0, feeInvalid: false });
});

test("loss case yields negative profit and margin", () => {
  const r = calculate({ price: 20, productCost: 15, shipping: 5, feePct: 10, adSpend: 4 });
  close(r.netProfit, -6);
  close(r.margin, -30);
});

test("parseAmount", () => {
  assert.equal(parseAmount(""), 0);
  assert.equal(parseAmount("."), 0);
  assert.equal(parseAmount("abc"), 0);
  assert.equal(parseAmount("12.5"), 12.5);
  assert.equal(parseAmount("12."), 12);
  assert.equal(parseAmount("-5"), 0);
});
