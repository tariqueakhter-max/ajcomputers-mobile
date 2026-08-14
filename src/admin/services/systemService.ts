// src/admin/services/systemService.ts

import { assertNoError } from "../../lib/queryResult";
import { supabase } from "../../lib/supabase";

export async function getSystemHealth() {
  const [
    customers,
    payments,
    tickets,
    announcements,
    plans,
  ] = await Promise.all([
    supabase.from("billing_customers").select("id", { count: "exact" }),
    supabase.from("billing_payments").select("id", { count: "exact" }),
    supabase.from("support_tickets").select("id", { count: "exact" }),
    supabase.from("announcements").select("id", { count: "exact" }),
    supabase.from("plans").select("id", { count: "exact" }),
  ]);

  assertNoError("Unable to load system health", [
    customers,
    payments,
    tickets,
    announcements,
    plans,
  ]);

  return {
    database: "Online",
    serverTime: new Date().toISOString(),

    customers: customers.count || 0,
    payments: payments.count || 0,
    tickets: tickets.count || 0,
    announcements: announcements.count || 0,
    plans: plans.count || 0,

    lastChecked: new Date().toLocaleString(),
  };
}

export async function getLatestPayments(limit = 5) {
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

export async function getLatestCustomers(limit = 5) {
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

export async function getLatestTickets(limit = 5) {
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

export async function pingDatabase() {
  const { error } = await supabase
    .from("billing_customers")
    .select("id")
    .limit(1);

  return {
    connected: !error,
    error: error?.message || null,
    checkedAt: new Date().toISOString(),
  };
}