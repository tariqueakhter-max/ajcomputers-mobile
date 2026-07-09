
export function formatDate(
  dateString?: string
) {
  if (!dateString) return "-";

  return new Date(dateString)
    .toLocaleDateString("en-GB")
    .replace(/\//g, "-");
}

export function calculateExpiryDate(
  renewalDate: string,
  validityDays: number
) {
  const [y, m, d] =
    renewalDate.split("-").map(Number);

  const date = new Date(
    y,
    m - 1,
    d
  );

  date.setDate(
    date.getDate() +
      Number(validityDays || 30) -
      1
  );

  return date;
}

export function getDaysRemaining(
  expiryDate: Date
) {
  return Math.ceil(
    (expiryDate.getTime() -
      new Date().getTime()) /
      (1000 * 60 * 60 * 24)
  );
}