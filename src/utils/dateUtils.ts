import {
  formatDisplayDate,
  getDaysRemainingFromDate,
  getExpiryDate,
} from "../services/dateService";

export function formatDate(
  dateString?: string
) {
  return formatDisplayDate(dateString);
}

export function calculateExpiryDate(
  renewalDate: string,
  validityDays: number
) {
  return (
    getExpiryDate(renewalDate, validityDays) ??
    new Date()
  );
}

export function getDaysRemaining(
  expiryDate: Date
) {
  return getDaysRemainingFromDate(expiryDate);
}
