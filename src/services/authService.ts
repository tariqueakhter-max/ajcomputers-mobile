import { supabase } from "../lib/supabase";

export async function loginCustomer(
  customerId: string,
  password: string
) {

  const { data, error } =
    await supabase
      .from("billing_customers")
      .select("*")
      .eq("customer_id", customerId)
      .eq("portal_password", password)
      .single();

  if (error) {
    return null;
  }

  return data;

}