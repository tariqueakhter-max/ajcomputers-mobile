// src/admin/services/adminAnalyticsService.ts

import { assertNoError } from "../../../lib/queryResult";
import { supabase } from "../../../lib/supabase";

export async function getAnalytics() {
  const today = new Date().toISOString().split("T")[0];

  const [
    customers,
    paymentsToday,
    payments,
    tickets,
    announcements,
  ] = await Promise.all([
    supabase.from("billing_customers").select("*"),
    supabase
      .from("billing_payments")
      .select("*")
      .eq("payment_date", today),
    supabase.from("billing_payments").select("*"),
    supabase.from("support_tickets").select("*"),
    supabase.from("announcements").select("*"),
  ]);

  assertNoError("Unable to load analytics", [
    customers,
    paymentsToday,
    payments,
    tickets,
    announcements,
  ]);

  const customerList = customers.data || [];
  const paymentList = payments.data || [];
  const todayPayments = paymentsToday.data || [];
  const ticketList = tickets.data || [];
  const announcementList = announcements.data || [];

  return {
    totalCustomers: customerList.length,

    activeCustomers: customerList.filter(
      c => Number(c.total_due_amount || 0) === 0
    ).length,

    dueCustomers: customerList.filter(
      c => Number(c.total_due_amount || 0) > 0
    ).length,

    totalRevenue: paymentList.reduce(
      (sum, p) => sum + Number(p.amount || 0),
      0
    ),

    todayRevenue: todayPayments.reduce(
      (sum, p) => sum + Number(p.amount || 0),
      0
    ),

    totalDue: customerList.reduce(
      (sum, c) => sum + Number(c.total_due_amount || 0),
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