import Logger from "./logger";

const DEFAULT_MESSAGE =
  "Something went wrong. Please try again.";

export function getErrorMessage(
  error: any,
  fallback: string = DEFAULT_MESSAGE
): string {
  if (!error) return fallback;

  if (typeof error === "string") return error;

  if (error.name === "AbortError") {
    return "The request timed out. Check your connection and try again.";
  }

  // Razorpay surfaces the reason in `description`,
  // Supabase in `message` (with extra context in `details`).
  const message =
    error.description ||
    error.message ||
    error.error_description;

  if (!message) return fallback;

  return error.details
    ? `${message} (${error.details})`
    : message;
}

export function handleError(
  tag: string,
  error: any,
  fallback: string = DEFAULT_MESSAGE
): string {
  Logger.error(tag, error);

  return getErrorMessage(error, fallback);
}
