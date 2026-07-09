export function formatDate(date: any) {
  return formatDisplayDate(date);
}

export function formatTime(date: any) {
  return formatDisplayTime(date);
}

export function formatDateTime(date: any) {
  return `${formatDisplayDate(date)} • ${formatDisplayTime(date)}`;
}


export function calculateExpiryDate(
  startDate: string,
  days = 30
) {
  if (!startDate) return "";

  const [y, m, d] = startDate.split("-").map(Number);

  const date = new Date(y, m - 1, d);

  date.setDate(date.getDate() + days - 1);

  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");

  return `${yyyy}-${mm}-${dd}`;
}

export function getDaysRemaining(expiryDate?: string) {
  if (!expiryDate) return 0;

  const today = new Date();

  const startToday = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate(),
    0,
    0,
    0,
    0
  );

  const [y, m, d] = expiryDate.split("-").map(Number);

  const expiry = new Date(
    y,
    m - 1,
    d,
    23,
    59,
    59,
    999
  );

  const diff = expiry.getTime() - startToday.getTime();

  return Math.floor(
    diff / (1000 * 60 * 60 * 24)
  );
}

export function getStatus(expiryDate?: string) {
  if (!expiryDate) return "expired";

  const now = new Date();

  const [y, m, d] = expiryDate.split("-").map(Number);

  const expiry = new Date(
    y,
    m - 1,
    d,
    23,
    59,
    59,
    999
  );

  if (now > expiry) {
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

