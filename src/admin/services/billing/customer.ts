import { supabase } from "../../../lib/supabase";
import { BillingCustomer } from "./types";

function calculateExpiryDate(
  renewalDate: string,
  validity: number
) {
  if (!renewalDate) return "";

  const date = new Date(renewalDate);

  date.setDate(
    date.getDate() + Number(validity || 30) - 1
  );

  return date.toISOString().split("T")[0];
}

function mapCustomer(row: any): BillingCustomer {
  return {
    ...row,

    expiry_date: calculateExpiryDate(
      row.renewal_date,
      row.plan_validity
    ),

    total_due_amount: Number(
      row.total_due_amount || 0
    ),

    total_paid_amount: Number(
      row.total_paid_amount || 0
    ),

    plan_amount: Number(
      row.plan_amount || 0
    ),

    plan_validity: Number(
      row.plan_validity || 30
    ),
  };
}

export async function getCustomers() {
  const { data, error } = await supabase
    .from("billing_customers")
    .select("*")
    .order("created_at", {
      ascending: false,
    });

  if (error) {
    console.log("SUPABASE ERROR:", error);
    throw error;
  }

  console.log("RAW SUPABASE DATA:", data);
  console.log("CUSTOMER COUNT:", data?.length);

  return (data || []).map(mapCustomer);
}


export async function getCustomerById(
  id: string
) {
  const isUuid = id.includes("-");

  const query = supabase
    .from("billing_customers")
    .select("*");

  const { data, error } = isUuid
    ? await query.eq("id", id).single()
    : await query.eq("customer_id", id).single();

  if (error) throw error;

  return mapCustomer(data);
}

export async function searchCustomers(
  keyword: string
) {
  const customers = await getCustomers();

  const q = keyword
    .trim()
    .toLowerCase();

  if (!q) return customers;

  return customers.filter((c) => {
    return (
      (c.customer_name || "")
        .toLowerCase()
        .includes(q) ||

      (c.customer_id || "")
        .toLowerCase()
        .includes(q) ||

      (c.mobile_number || "")
        .includes(keyword) ||

      (c.plan_name || "")
        .toLowerCase()
        .includes(q)
    );
  });
}

export async function updateCustomer(
  id: string,
  updates: Partial<BillingCustomer>
) 

{
  const existing =
    await getCustomerById(id);

  const merged = {
    ...existing,
    ...updates,
    updated_at:
      new Date().toISOString(),
  };

  const { data, error } =
    await supabase
      .from("billing_customers")
      .update(merged)
      .eq("id", existing.id)
      .select()
      .single();

  if (error) throw error;

  return mapCustomer(data);
}

export async function addCustomer(
  customer: any
) {

  const { data, error } =
    await supabase
      .from("billing_customers")
      .insert({

  customer_name:
    customer.customer_name,

  mobile_number:
    customer.mobile_number,

  address:
    customer.address,

  isp_name:
    customer.isp_name,

  portal_password:
    customer.portal_password,

  plan_id:
    customer.plan_id,

  plan_name:
    customer.plan_name,

  plan_amount:
    customer.plan_amount,

  plan_validity:
    customer.plan_validity,

  customer_id:
    crypto.randomUUID().slice(0,8).toUpperCase(),

  serial_number:
    Date.now().toString(),

  copy_number:
    "1",

  renewal_date:
    new Date()
      .toISOString()
      .split("T")[0],

  installation_date:
    new Date()
      .toISOString()
      .split("T")[0],

  payment_date:
    null,

  total_due_amount:
    customer.plan_amount,

  total_paid_amount:
    0,

  reminder_enabled:
    true,

  created_at:
    new Date().toISOString(),

  updated_at:
    new Date().toISOString(),

})

      .select()
      .single();

  if (error) throw error;

  return mapCustomer(data);

}
