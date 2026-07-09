import { supabase } from "../lib/supabase";

export async function getCustomer(id: string) {

  const { data, error } =
    await supabase
      .from("billing_customers")
      .select("*")
      .eq("id", id)
      .single();

  if (error) throw error;

  return data;
}

export async function updateCustomer(
  id: string,
  values: Record<string, any>
) {

  const { data, error } =
    await supabase
      .from("billing_customers")
      .update(values)
      .eq("id", id)
      .select()
      .single();

  if (error) throw error;

  return data;
}

export async function getCustomerPayments(
  id: string
) {

  const { data, error } =
    await supabase
      .from("billing_payments")
      .select("*")
      .eq("customer_id", id)
      .order("created_at", {
        ascending: false,
      });

  if (error) throw error;

  return data || [];
}

export async function getCustomerAnnouncements() {

  const { data, error } =
    await supabase
      .from("app_announcements")
      .select("*")
      .eq("is_active", true)
      .order("created_at", {
        ascending: false,
      });

  if (error) throw error;

  return data || [];
}