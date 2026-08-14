// src/admin/services/adminAnalyticsService.ts

import { assertNoError } from "../../lib/queryResult";
import { supabase } from "../../lib/supabase";

import {
  getDashboardStats,
} from "./dashboardService";

export async function getAnalytics() {

  const dashboard =
    await getDashboardStats();

const [
  tickets,
  announcements,
] = await Promise.all([

    supabase.from("support_tickets").select("*"),
    supabase.from("announcements").select("*"),
  ]);

  assertNoError("Unable to load analytics", [
    tickets,
    announcements,
  ]);

  const ticketList = tickets.data || [];
  const announcementList = announcements.data || [];

  return {
    totalCustomers:
  dashboard.totalCustomers,

activeCustomers:
  dashboard.activeCustomers,

dueCustomers:
  dashboard.dueCustomers,

totalRevenue:
  dashboard.totalRevenue,

todayRevenue:
  dashboard.todayCollection,

totalDue:
  dashboard.totalDue,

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