import { supabase } from "../../lib/supabase";

export interface DashboardStats {
inactiveCustomers: number;
  totalCustomers: number;
  activeCustomers: number;
  dueCustomers: number;
  expiredCustomers: number;
  expiringToday: number;
  expiringTomorrow: number;
  expiredYesterday: number;
  expiringNext7Days: number;
  totalDue: number;
  totalRevenue: number;
  todayCollection: number;
  yesterdayCollection: number;
  renewedToday: number;
  renewedYesterday: number;
  renewedThisMonth: number;
  renewedLastMonth: number;
expiringNext3Days: number;
expiredLast7Days: number;
expiredThisMonth: number;
expiredLastMonth: number;
}



export async function getDashboardStats(): Promise<DashboardStats> {
const today = new Date();
today.setHours(0,0,0,0);


let expiringToday = 0;
let expiringTomorrow = 0;
let expiredYesterday = 0;
let expiringNext7Days = 0;
let expiringNext3Days = 0;
let expiredLast7Days = 0;
let expiredThisMonth = 0;
let expiredLastMonth = 0;
let inactiveCustomers = 0;

const tomorrow = new Date(today);
tomorrow.setDate(today.getDate() + 1);

const yesterday = new Date(today);
yesterday.setDate(today.getDate() - 1);

const next7Days = new Date(today);
next7Days.setDate(today.getDate() + 7);


  const { data: customers, error } = await supabase
    .from("billing_customers")
    .select("*");

  if (error) throw error;

  const list = customers ?? [];
  const totalCustomers = list.length;

  let activeCustomers = 0;
  let dueCustomers = 0;
  let expiredCustomers = 0;
  let totalDue = 0;
let renewedToday = 0;
let renewedYesterday = 0;
let renewedThisMonth = 0;
let renewedLastMonth = 0;

const next3Days = new Date(today);
next3Days.setDate(today.getDate() + 3);

const last7Days = new Date(today);
last7Days.setDate(today.getDate() - 7);


  for (const customer of list) {

if (customer.renewal_date) {

  const renewal = new Date(customer.renewal_date);

  const now = new Date();

  // Today
  if (
    renewal.toDateString() ===
    now.toDateString()
  ) {
    renewedToday++;
  }

  // Yesterday
  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);

  if (
    renewal.toDateString() ===
    yesterday.toDateString()
  ) {
    renewedYesterday++;
  }

  // This Month
  if (
    renewal.getMonth() === now.getMonth() &&
    renewal.getFullYear() === now.getFullYear()
  ) {
    renewedThisMonth++;
  }

  // Last Month
  const lastMonth = new Date(now);
  lastMonth.setMonth(now.getMonth() - 1);

  if (
    renewal.getMonth() === lastMonth.getMonth() &&
    renewal.getFullYear() === lastMonth.getFullYear()
  ) {
    renewedLastMonth++;
  }

}

    const due = Number(customer.total_due_amount || 0);

    totalDue += due;

    if (due > 0) {
      dueCustomers++;
    }

    if (!customer.renewal_date) {
  inactiveCustomers++;
  expiredCustomers++;
  continue;
}


const renewal = new Date(customer.renewal_date);

const validity = Number(customer.plan_validity || 30);

const expiryDate = new Date(renewal);

expiryDate.setDate(
  expiryDate.getDate() + validity - 1
);

expiryDate.setHours(0,0,0,0);

expiryDate.setHours(0, 0, 0, 0);

const tomorrow = new Date(today);
tomorrow.setDate(today.getDate() + 1);

const yesterday = new Date(today);
yesterday.setDate(today.getDate() - 1);

const next7Days = new Date(today);
next7Days.setDate(today.getDate() + 7);

if (expiryDate.getTime() < today.getTime()) {

  expiredCustomers++;
  inactiveCustomers++;

  if (
    expiryDate.getMonth() === today.getMonth() &&
    expiryDate.getFullYear() === today.getFullYear()
  ) {
    expiredThisMonth++;
  }

  const lastMonth = new Date(today);
  lastMonth.setMonth(lastMonth.getMonth() - 1);

  if (
    expiryDate.getMonth() === lastMonth.getMonth() &&
    expiryDate.getFullYear() === lastMonth.getFullYear()
  ) {
    expiredLastMonth++;
  }

} else {

  activeCustomers++;

}


if (expiryDate.getTime() === today.getTime()) {
  expiringToday++;
}

if (expiryDate.getTime() === tomorrow.getTime()) {
  expiringTomorrow++;
}

if (expiryDate.getTime() === yesterday.getTime()) {
  expiredYesterday++;
}


if (
  expiryDate >= today &&
  expiryDate <= next3Days
) {

  expiringNext3Days++;
}


if (
  expiryDate >= last7Days &&
  expiryDate < today
) {
  expiredLast7Days++;
}

if (
  expiryDate >= today &&
  expiryDate <= next7Days
) {
  expiringNext7Days++;
}

}

  const { data: payments, error: paymentError } = await supabase
    .from("billing_payments")
    .select("*");

  if (paymentError) throw paymentError;

let totalRevenue = 0;
let todayCollection = 0;
let yesterdayCollection = 0;

  for (const payment of payments ?? []) {
    const amount = Number(payment.amount || 0);

    totalRevenue += amount;

const paymentTime = new Date(payment.payment_date);

// Today
const startOfToday = new Date(today);
startOfToday.setHours(0, 0, 0, 0);

const endOfToday = new Date(today);
endOfToday.setHours(23, 59, 59, 999);

if (
  paymentTime >= startOfToday &&
  paymentTime <= endOfToday
) {
  todayCollection += amount;
}

// Yesterday
const startOfYesterday = new Date(yesterday);
startOfYesterday.setHours(0, 0, 0, 0);

const endOfYesterday = new Date(yesterday);
endOfYesterday.setHours(23, 59, 59, 999);

if (
  paymentTime >= startOfYesterday &&
  paymentTime <= endOfYesterday
) {
  yesterdayCollection += amount;
}


  }


return {
  totalCustomers,
  activeCustomers,
  dueCustomers,
  expiredCustomers,
  inactiveCustomers,
  totalDue,
  totalRevenue,
  todayCollection,
  yesterdayCollection,
  renewedToday,
  renewedYesterday,
  renewedThisMonth,
  renewedLastMonth,
  expiringToday,
  expiringTomorrow,
  expiringNext3Days,
  expiringNext7Days,
  expiredYesterday,
  expiredLast7Days,
expiredThisMonth,
expiredLastMonth,
};



}

export async function getLatestCustomers(limit = 5) {
  const { data, error } = await supabase
    .from("billing_customers")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error) throw error;

  return data ?? [];
}

export async function getLatestPayments(limit = 5) {
  const { data, error } = await supabase
    .from("billing_payments")
    .select(`
      *,
      billing_customers (
        customer_name,
        customer_id,
        mobile_number
      )
    `)
    .order("payment_date", { ascending: false })
    .limit(limit);

  if (error) throw error;

  return data ?? [];
}
