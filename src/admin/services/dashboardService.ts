import { supabase } from "../../lib/supabase";

function toNumber(
  value: unknown,
  fallback = 0
)

{
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
}

function customersQuery() {
  return supabase.from("billing_customers");
}

function paymentsQuery() {
  return supabase.from("billing_payments");
}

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


const [
  customerResult,
  paymentResult,
] = await Promise.all([

  customersQuery().select(`
    renewal_date,
    plan_validity,
    total_due_amount
  `),

  paymentsQuery().select(`
    amount,
    payment_date
  `),

]);

if (customerResult.error) throw customerResult.error;
if (paymentResult.error) throw paymentResult.error;

const customers = customerResult.data ?? [];
const payments = paymentResult.data ?? [];

  const list = customers;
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

const now = new Date();

const lastMonth = new Date(now);
lastMonth.setMonth(now.getMonth() - 1);

const renewalYesterday = new Date(now);
renewalYesterday.setDate(now.getDate() - 1);

const expiryLastMonth = new Date(today);
expiryLastMonth.setMonth(today.getMonth() - 1);


  for (const customer of list) {

if (customer.renewal_date) {

  const renewal = new Date(customer.renewal_date);


  // Today
  if (
    renewal.toDateString() ===
    now.toDateString()
  ) {
    renewedToday++;
  }

  // Yesterday
  if (
  renewal.toDateString() ===
  renewalYesterday.toDateString()
)

{
    renewedYesterday++;
  }

  // This Month
  if (
    renewal.getMonth() === now.getMonth() &&
    renewal.getFullYear() === now.getFullYear()
  ) {
    renewedThisMonth++;
  }

  if (
    renewal.getMonth() === lastMonth.getMonth() &&
    renewal.getFullYear() === lastMonth.getFullYear()
  ) {
    renewedLastMonth++;
  }

}

const due = toNumber(
  customer.total_due_amount
);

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

expiryDate.setHours(0, 0, 0, 0);

if (expiryDate.getTime() < today.getTime()) {

  expiredCustomers++;
  inactiveCustomers++;

  if (
    expiryDate.getMonth() === today.getMonth() &&
    expiryDate.getFullYear() === today.getFullYear()
  ) {
    expiredThisMonth++;
  }

  if (
  expiryDate.getMonth() === expiryLastMonth.getMonth() &&
  expiryDate.getFullYear() === expiryLastMonth.getFullYear()
)

{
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


let totalRevenue = 0;
let todayCollection = 0;
let yesterdayCollection = 0;

const startOfToday = new Date(today);
startOfToday.setHours(0, 0, 0, 0);

const endOfToday = new Date(today);
endOfToday.setHours(23, 59, 59, 999);

const startOfYesterday = new Date(yesterday);
startOfYesterday.setHours(0, 0, 0, 0);

const endOfYesterday = new Date(yesterday);
endOfYesterday.setHours(23, 59, 59, 999);


for (const payment of payments) {
const amount = toNumber(
  payment.amount
);

    totalRevenue += amount;

if (!payment.payment_date) continue;

const paymentTime = new Date(payment.payment_date);

if (
  paymentTime >= startOfToday &&
  paymentTime <= endOfToday
) {
  todayCollection += amount;
}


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
const { data, error } =
  await customersQuery()

    .select(`
  id,
  customer_name,
  customer_id,
  mobile_number,
  created_at
`)

    .order("created_at", { ascending: false })
    .limit(limit);

  if (error) throw error;

  return data ?? [];
}

export async function getLatestPayments(limit = 5) {
  const { data, error } =
    await paymentsQuery()
     
.select(`
        id,
        amount,
        customer_id,
        payment_date,
        billing_customers (
          id,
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
