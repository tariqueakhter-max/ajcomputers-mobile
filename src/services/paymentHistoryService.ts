import { supabase } from "../lib/supabase";

export async function getPaymentHistory(
  customerId: string
) {

  const { data, error } =
    await supabase
      .from("billing_payments")
      .select("*")
      .eq("customer_id", customerId)
      .order("created_at", {
        ascending: false,
      });

  if (error) throw error;

  return data || [];

}

export async function getLatestPayment(
  customerId: string
) {

  const { data, error } =
    await supabase
      .from("billing_payments")
      .select("*")
      .eq("customer_id", customerId)
      .order("created_at", {
        ascending: false,
      })
      .limit(1)
      .single();

  if (error) return null;

  return data;

}