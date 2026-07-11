// src/admin/services/reportService.ts

import { supabase } from "../../lib/supabase";

export async function getTodayCollection() {
  const today = new Date().toISOString().split("T")[0];

  const { data, error } = await supabase
    .from("billing_payments")
    .select("*")
    .eq("payment_date", today);

  if (error) throw error;

  return data || [];
}

export interface DashboardReport {
  todayCollection: number;
  monthlyCollection: number;
  totalRevenue: number;
  totalDue: number;

  dueCustomers: any[];
  expiringCustomers: any[];
  expiredCustomers: any[];
}

export interface DailyReport {
  date: string;

  totalCollection: number;

  cashCollection: number;

  onlineCollection: number;

  paymentCount: number;

  averagePayment: number;

  highestPayment: number;

  lowestPayment: number;

  payments: any[];
}

export interface MonthlyReport {
  month: string;

  totalCollection: number;

  paymentCount: number;

  averagePayment: number;

  highestPayment: number;

  lowestPayment: number;

  payments: any[];
}

function paymentTotal(payments: any[]) {
  return payments.reduce(
    (sum, p) => sum + Number(p.amount || 0),
    0
  );
}

function paymentAverage(payments: any[]) {
  if (!payments.length) return 0;

  return paymentTotal(payments) / payments.length;
}

function highestPayment(payments: any[]) {
  if (!payments.length) return 0;

  return Math.max(
    ...payments.map(p => Number(p.amount || 0))
  );
}

function lowestPayment(payments: any[]) {
  if (!payments.length) return 0;

  return Math.min(
    ...payments.map(p => Number(p.amount || 0))
  );
}

function cashCollection(payments: any[]) {
  return payments
    .filter(p => p.payment_mode === "Cash")
    .reduce(
      (sum, p) => sum + Number(p.amount || 0),
      0
    );
}

function onlineCollection(payments: any[]) {
  return payments
    .filter(p => p.payment_mode !== "Cash")
    .reduce(
      (sum, p) => sum + Number(p.amount || 0),
      0
    );
}

export async function getMonthlyCollection() {
  const start = new Date();
  start.setDate(1);

  const { data, error } = await supabase
    .from("billing_payments")
    .select("*")
    .gte("payment_date", start.toISOString().split("T")[0]);

  if (error) throw error;

  return data || [];
}

export async function getTopDueCustomers(limit = 10) {
  const { data, error } = await supabase
    .from("billing_customers")
    .select("*")
    .gt("total_due_amount", 0)
    .order("total_due_amount", {
      ascending: false,
    })
    .limit(limit);

  if (error) throw error;

  return data || [];
}

export async function getExpiringCustomers(days = 7) {
  const today = new Date();

  const future = new Date();
  future.setDate(today.getDate() + days);

  const { data, error } = await supabase
    .from("billing_customers")
    .select("*")
    .gte("expiry_date", today.toISOString().split("T")[0])
    .lte("expiry_date", future.toISOString().split("T")[0])
    .order("expiry_date");

  if (error) throw error;

  return data || [];
}

export async function getExpiredCustomers() {
  const today = new Date().toISOString().split("T")[0];

  const { data, error } = await supabase
    .from("billing_customers")
    .select("*")
    .lt("expiry_date", today)
    .order("expiry_date");

  if (error) throw error;

  return data || [];
}

export async function getDashboardReport() {
  const [
    todayCollection,
    monthlyCollection,
    dueCustomers,
    expiringCustomers,
    expiredCustomers,
  ] = await Promise.all([
    getTodayCollection(),
    getMonthlyCollection(),
    getTopDueCustomers(),
    getExpiringCustomers(),
    getExpiredCustomers(),
  ]);

  return {
    todayCollection,
    monthlyCollection,
    dueCustomers,
    expiringCustomers,
    expiredCustomers,
  };
}