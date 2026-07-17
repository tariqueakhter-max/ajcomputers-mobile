// ==========================================
// AJCOMPUTERS ERP Business Rules
// Version 2.0
// ==========================================

// ---------- Timezone ----------

export const BUSINESS_TIMEZONE = "Asia/Kolkata";

// ---------- UI Formats ----------

export const UI_DATE_FORMAT = "DD-MM-YYYY";

export const UI_TIME_FORMAT = "HH:mm";

export const UI_DATETIME_FORMAT =
  "DD-MM-YYYY, HH:mm";

// ---------- Plan Timing ----------

// Every broadband plan starts at
// 00:00:00 IST

export const PLAN_START = {
  hour: 0,
  minute: 0,
  second: 0,
};

// Every broadband plan expires at
// 23:59:59 IST

export const PLAN_END = {
  hour: 23,
  minute: 59,
  second: 59,
};

// ---------- Billing ----------

export const DEFAULT_PLAN_VALIDITY = 30;

export const EXPIRY_WARNING_DAYS = 3;

// ---------- Customer Status ----------

export const CUSTOMER_STATUS = {
  ACTIVE: "active",
  EXPIRING: "expiring",
  EXPIRED: "expired",
  SUSPENDED: "suspended",
};

// ---------- Payment ----------

export const PAYMENT_STATUS = {
  PAID: "paid",
  PARTIAL: "partial",
  DUE: "due",
};

// ---------- Receipt ----------

export const RECEIPT_PREFIX = "RCP";