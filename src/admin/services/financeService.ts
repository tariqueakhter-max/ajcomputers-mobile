import { supabase } from "../../lib/supabase";

export interface FinanceSummary {
  totalRevenue: number;
  totalDue: number;
  totalCollectedToday: number;
  totalCollectedThisMonth: number;

  customerCount: number;
  dueCustomerCount: number;

  averageCollection: number;
  collectionRate: number;
}

export async function getFinanceSummary(): Promise<FinanceSummary> {
  const { data: customers, error: customerError } =
    await supabase
      .from("billing_customers")
      .select("total_due_amount");

  if (customerError) throw customerError;

  const { data: payments, error: paymentError } =
    await supabase
      .from("billing_payments")
      .select("amount,payment_date");

  if (paymentError) throw paymentError;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const month = today.getMonth();
  const year = today.getFullYear();

  let totalRevenue = 0;
  let totalCollectedToday = 0;
  let totalCollectedThisMonth = 0;

  for (const payment of payments ?? []) {
    const amount = Number(payment.amount || 0);
    const date = new Date(payment.payment_date);

    totalRevenue += amount;

    if (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    ) {
      totalCollectedToday += amount;
    }

    if (
      date.getMonth() === month &&
      date.getFullYear() === year
    ) {
      totalCollectedThisMonth += amount;
    }
  }

  let totalDue = 0;
  let dueCustomerCount = 0;
let averageCollection = 0;
let collectionRate = 0;
const customerCount = customers?.length ?? 0;

  for (const customer of customers ?? []) {

    const due = Number(customer.total_due_amount || 0);

    totalDue += due;

    if (due > 0) dueCustomerCount++;
  }


averageCollection =
  payments?.length
    ? totalRevenue / payments.length
    : 0;

collectionRate =
  customerCount === 0
    ? 0
    : ((customerCount - dueCustomerCount) /
        customerCount) *
      100;

return {

    totalRevenue,
    totalDue,
    totalCollectedToday,
    totalCollectedThisMonth,
    customerCount,
dueCustomerCount,

averageCollection,
collectionRate,
  };
}