// src/admin/services/customerSearchService.ts

import { supabase } from "../../lib/supabase";

// PostgREST `or` filters are parsed from a string, so characters with meaning
// in that grammar must be stripped from user input before interpolation.
function sanitizeFilterValue(value: string) {
  return value.replace(/[,()\\*"']/g, " ").trim();
}

export async function searchCustomers(query: string) {
  if (!query.trim()) return [];

  const value = sanitizeFilterValue(query);

  if (!value) return [];

  const { data, error } = await supabase
    .from("billing_customers")
    .select("*")
    .or(
      [
        `customer_name.ilike.%${value}%`,
        `customer_id.ilike.%${value}%`,
        `mobile_number.ilike.%${value}%`,
        `address.ilike.%${value}%`,
        `isp_name.ilike.%${value}%`,
        `plan_name.ilike.%${value}%`,
      ].join(",")
    )
    .order("customer_name");

  if (error) throw error;

  return data || [];
}

export async function getDueCustomers() {
  const { data, error } = await supabase
    .from("billing_customers")
    .select("*")
    .gt("total_due_amount", 0)
    .order("total_due_amount", {
      ascending: false,
    });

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

export async function getActiveCustomers() {
  const { data, error } = await supabase
    .from("billing_customers")
    .select("*")
    .eq("total_due_amount", 0)
    .order("customer_name");

  if (error) throw error;

  return data || [];
}

export async function getCustomerById(id: string) {
  const { data, error } = await supabase
    .from("billing_customers")
    .select("*")
    .eq("id", id)
    .single();

  if (error) throw error;

  return data;
}