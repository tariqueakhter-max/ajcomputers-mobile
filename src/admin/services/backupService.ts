// src/admin/services/backupService.ts

import { assertNoError } from "../../lib/queryResult";
import { supabase } from "../../lib/supabase";

export async function exportCustomers() {
  const { data, error } = await supabase
    .from("billing_customers")
    .select("*")
    .order("customer_name");

  if (error) throw error;

  return data || [];
}

export async function exportPayments() {
  const { data, error } = await supabase
    .from("billing_payments")
    .select("*")
    .order("payment_date", {
      ascending: false,
    });

  if (error) throw error;

  return data || [];
}

export async function exportTickets() {
  const { data, error } = await supabase
    .from("support_tickets")
    .select("*")
    .order("created_at", {
      ascending: false,
    });

  if (error) throw error;

  return data || [];
}

export async function exportAnnouncements() {
  const { data, error } = await supabase
    .from("announcements")
    .select("*")
    .order("created_at", {
      ascending: false,
    });

  if (error) throw error;

  return data || [];
}

export async function getDatabaseSummary() {
  const [
    customers,
    payments,
    tickets,
    announcements,
    plans,
  ] = await Promise.all([
    supabase.from("billing_customers").select("*", { count: "exact", head: true }),
    supabase.from("billing_payments").select("*", { count: "exact", head: true }),
    supabase.from("support_tickets").select("*", { count: "exact", head: true }),
    supabase.from("announcements").select("*", { count: "exact", head: true }),
    supabase.from("plans").select("*", { count: "exact", head: true }),
  ]);

  assertNoError("Unable to load the database summary", [
    customers,
    payments,
    tickets,
    announcements,
    plans,
  ]);

  return {
    customers: customers.count || 0,
    payments: payments.count || 0,
    tickets: tickets.count || 0,
    announcements: announcements.count || 0,
    plans: plans.count || 0,
    exportedAt: new Date().toISOString(),
  };
}