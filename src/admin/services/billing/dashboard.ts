// src/admin/services/adminAnalyticsService.ts

import { supabase } from "../../../lib/supabase";

function todayIso() {
  return new Date().toISOString().split("T")[0];
}

function toNumber(value: any, fallback = 0) {
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
}

const customersQuery = () =>
  supabase.from("billing_customers");

const paymentsQuery = () =>
  supabase.from("billing_payments");

const ticketsQuery = () =>
  supabase.from("support_tickets");

const announcementsQuery = () =>
  supabase.from("announcements");

export async function getAnalytics() {
const today = todayIso();

  const [
    customers,
    paymentsToday,
    payments,
    tickets,
    announcements,
  ] = await Promise.all([
customersQuery().select("*"),
    supabase
      .from("billing_payments")
      .select("*")
      .eq("payment_date", today),
    supabase.from("billing_payments").select("*"),
    supabase.from("support_tickets").select("*"),
    supabase.from("announcements").select("*"),
  ]);

  const customerList = customers.data || [];
  const paymentList = payments.data || [];
  const todayPayments = paymentsToday.data || [];
  const ticketList = tickets.data || [];
  const announcementList = announcements.data || [];

  return {
    totalCustomers: customerList.length,

activeCustomers: customerList.filter(
      c => toNumber(c.total_due_amount) === 0
    ).length,

dueCustomers: customerList.filter(
      c => toNumber(c.total_due_amount) > 0
    ).length,

totalRevenue: paymentList.reduce(
      (sum, p) => sum + toNumber(p.amount),
      0
    ),

todayRevenue: todayPayments.reduce(
      (sum, p) => sum + toNumber(p.amount),
      0
    ),

totalDue: customerList.reduce(
      (sum, c) => sum + toNumber(c.total_due_amount),
      0
    ),

    openTickets: ticketList.filter(
      t => t.status === "Open"
    ).length,

    closedTickets: ticketList.filter(
      t => t.status === "Closed"
    ).length,

    announcements: announcementList.length,
  };
}

export async function getRecentPayments(limit = 10) {
  const { data, error } = await supabase
    .from("billing_payments")
    .select("*")
    .order("created_at", {
      ascending: false,
    })
    .limit(limit);

  if (error) throw error;

  return data || [];
}

export async function getRecentCustomers(limit = 10) {
  const { data, error } = await supabase
    .from("billing_customers")
    .select("*")
    .order("created_at", {
      ascending: false,
    })
    .limit(limit);

  if (error) throw error;

  return data || [];
}

export async function getRecentTickets(limit = 10) {
  const { data, error } = await supabase
    .from("support_tickets")
    .select("*")
    .order("created_at", {
      ascending: false,
    })
    .limit(limit);

  if (error) throw error;

  return data || [];
}