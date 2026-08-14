import { supabase } from "../lib/supabase";

function withoutPassword(row: any) {
  if (!row) return row;

  const { portal_password, ...rest } = row;

  return rest;
}

export async function loginCustomer(
  customerId: string,
  password: string
) {

  if (!customerId || !password) {
    return null;
  }

  const { data, error } =
    await supabase
      .from("billing_customers")
      .select("*")
      .eq("customer_id", customerId)
      .eq("portal_password", password)
      .maybeSingle();

  if (error || !data) {
    return null;
  }

  return withoutPassword(data);

}

export async function changeCustomerPassword(
  id: string,
  currentPassword: string,
  newPassword: string
) {

  if (!id || !currentPassword || !newPassword) {
    return null;
  }

  const { data, error } =
    await supabase
      .from("billing_customers")
      .update({ portal_password: newPassword })
      .eq("id", id)
      .eq("portal_password", currentPassword)
      .select("id")
      .maybeSingle();

  if (error || !data) {
    return null;
  }

  return withoutPassword(data);

}
