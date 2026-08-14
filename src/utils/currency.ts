export const CURRENCY_SYMBOL = "₹";

const LOCALE = "en-IN";

export function toAmount(value?: number | string | null) {
  const amount = Number(value ?? 0);

  return Number.isFinite(amount) ? amount : 0;
}

export function formatAmount(
  value?: number | string | null
) {
  return toAmount(value).toLocaleString(LOCALE);
}

export function formatCurrency(
  value?: number | string | null
) {
  return `${CURRENCY_SYMBOL}${formatAmount(value)}`;
}
