export function formatDate(date?: string | Date | null) {
  if (!date) return "-";

  const d = new Date(date);

  const day = String(d.getDate()).padStart(2, "0");
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const year = d.getFullYear();

  return `${day}-${month}-${year}`;
}

export function formatTime(date?: string | Date | null) {
  if (!date) return "-";

  const d = new Date(date);

  const hh = String(d.getHours()).padStart(2, "0");
  const mm = String(d.getMinutes()).padStart(2, "0");
  const ss = String(d.getSeconds()).padStart(2, "0");

  return `${hh}:${mm}:${ss}`;
}

export function formatDateTime(
  date?: string | Date | null
) {
  if (!date) return "-";

  return `${formatDate(date)}, ${formatTime(date)}`;
}

export function formatExpiryDate(
  expiryDate?: string
) {
  if (!expiryDate) return "-";

  return `${formatDate(expiryDate)} 23:59:59 IST`;
}

export function formatPlanStart(
  startDate?: string
) {
  if (!startDate) return "-";

  return `${formatDate(startDate)} 00:00:00 IST`;
}

export function calculateExpiryDate(
  startDate: string,
  validityDays = 30
) {
  const [y, m, d] =
    startDate.split("-").map(Number);

  const date = new Date(
    y,
    m - 1,
    d
  );

  date.setDate(
    date.getDate() +
      validityDays -
      1
  );

  const yyyy = date.getFullYear();
  const mm = String(
    date.getMonth() + 1
  ).padStart(2, "0");
  const dd = String(
    date.getDate()
  ).padStart(2, "0");

  return `${yyyy}-${mm}-${dd}`;
}

export function getDaysRemaining(
  expiryDate?: string
) {
  if (!expiryDate) return 0;

  const now = new Date();

  const today = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate(),
    0,
    0,
    0,
    0
  );

  const [y, m, d] =
    expiryDate.split("-").map(Number);

  const expiry = new Date(
    y,
    m - 1,
    d,
    23,
    59,
    59,
    999
  );

  return Math.floor(
    (expiry.getTime() -
      today.getTime()) /
      (1000 * 60 * 60 * 24)
  );
}

export function getStatus(
  expiryDate?: string
) {
  if (!expiryDate) return "expired";

  const now = new Date();

  const [y, m, d] =
    expiryDate.split("-").map(Number);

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

  const days =
    getDaysRemaining(expiryDate);

  if (days <= 3) {
    return "expiring";
  }

  return "active";
}

export function getCustomerStatus(
  expiryDate?: string,
  totalDue = 0
) {
  if (!expiryDate) {
    return {
      status: "Expired",
      color: "#DC2626",
    };
  }

  const now = new Date();

  const expiry = new Date(
    expiryDate + "T23:59:59"
  );

  if (now > expiry) {
    return {
      status: "Expired",
      color: "#DC2626",
    };
  }

  if (Number(totalDue) > 0) {
    return {
      status: "Due",
      color: "#F59E0B",
    };
  }

  return {
    status: "Active",
    color: "#16A34A",
  };
}

export function getServiceStatus(
  expiryDate?: string
) {
  if (!expiryDate) {
    return {
      text: "Expired",
      color: "#DC2626",
    };
  }

  const now = new Date();
  const expiry = new Date(expiryDate + "T23:59:59");

  if (now > expiry) {
    return {
      text: "Expired",
      color: "#DC2626",
    };
  }

  return {
    text: "Active",
    color: "#16A34A",
  };
}

export function getBillingStatus(
  totalDue = 0
) {
  if (Number(totalDue) > 0) {
    return {
      text: `Due ₹${Number(totalDue).toFixed(0)}`,
      color: "#F59E0B",
    };
  }

  return {
    text: "No Due",
    color: "#16A34A",
  };
}
