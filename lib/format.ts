// Change the locale/currency here to localize the calculator.
const LOCALE = "en-US";
const CURRENCY = "USD";

const currencyFmt = new Intl.NumberFormat(LOCALE, { style: "currency", currency: CURRENCY });
const percentFmt = new Intl.NumberFormat(LOCALE, { minimumFractionDigits: 1, maximumFractionDigits: 1 });

export const currencySymbol =
  currencyFmt.formatToParts(0).find((p) => p.type === "currency")?.value ?? "$";

export const formatCurrency = (n: number) => currencyFmt.format(n);

export const formatPercent = (n: number | null) => (n === null ? "—" : `${percentFmt.format(n)}%`);
