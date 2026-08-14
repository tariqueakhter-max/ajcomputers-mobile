const MS_PER_DAY = 1000 * 60 * 60 * 24;

export function formatDate(date: any) {
  return formatDisplayDate(date);
}

export function formatTime(date: any) {
  return formatDisplayTime(date);
}

export function formatDateTime(date: any) {
  return `${formatDisplayDate(date)} • ${formatDisplayTime(date)}`;
}

function parseDateOnly(value: string) {
  const [y, m, d] = value.split("-").map(Number);

  return { y, m, d };
}

function startOfDay(date: Date) {
  return new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate(),
    0,
    0,
    0,
    0
  );
}

function endOfDay(date: Date) {
  return new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate(),
    23,
    59,
    59,
    999
  );
}

export function getExpiryDate(
  startDate?: string,
  days: number = 30
) {
  if (!startDate) return null;

  const { y, m, d } = parseDateOnly(startDate);

  const date = new Date(y, m - 1, d);

  date.setDate(
    date.getDate() + Number(days || 30) - 1
  );

  return date;
}

export function toDateOnlyString(date: Date) {
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");

  return `${yyyy}-${mm}-${dd}`;
}

export function calculateExpiryDate(
  startDate: string,
  days = 30
) {
  const expiry = getExpiryDate(startDate, days);

  return expiry ? toDateOnlyString(expiry) : "";
}

export function getDaysRemainingFromDate(
  expiryDate: Date
) {
  const diff =
    endOfDay(expiryDate).getTime() -
    startOfDay(new Date()).getTime();

  return Math.floor(diff / MS_PER_DAY);
}

export function getDaysRemaining(expiryDate?: string) {
  if (!expiryDate) return 0;

  const { y, m, d } = parseDateOnly(expiryDate);

  return getDaysRemainingFromDate(
    new Date(y, m - 1, d)
  );
}

export function getStatus(expiryDate?: string) {
  if (!expiryDate) return "expired";

  const { y, m, d } = parseDateOnly(expiryDate);

  if (new Date() > endOfDay(new Date(y, m - 1, d))) {
    return "expired";
  }

  const days = getDaysRemaining(expiryDate);

  if (days <= 3) {
    return "expiring";
  }

  return "active";
}

export function formatDisplayDate(date: any) {
  if (!date) return "-";

  const d = new Date(date);

  const day = String(d.getDate()).padStart(2, "0");
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const year = d.getFullYear();

  return `${day}-${month}-${year}`;
}

export function formatDisplayTime(date: any) {
  if (!date) return "-";

  const d = new Date(date);

  const hh = String(d.getHours()).padStart(2, "0");
  const mm = String(d.getMinutes()).padStart(2, "0");
  const ss = String(d.getSeconds()).padStart(2, "0");

  return `${hh}:${mm}:${ss}`;
}
