import { supabase } from "../../lib/supabase";

export async function getCustomers() {
  const { data, error } = await supabase
    .from("billing_customers")
    .select(`
  id,
  customer_id,
  customer_name,
  mobile_number,
  address,
  plan_name,
  expiry_date,
  total_due_amount,
  status
`)

.order("customer_name", { ascending: true })
.order("customer_id", { ascending: true })
.limit(50);

  if (error) throw error;

  return data ?? [];
}