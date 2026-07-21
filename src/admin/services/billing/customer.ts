import { supabase } from "../../../lib/supabase";
import { BillingCustomer } from "./types";

function nowIso() {
  return new Date().toISOString();
}

function todayIso() {
  return nowIso().split("T")[0];
}

function toNumber(
  value: unknown,
  fallback = 0
)

{
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
}

function customerQuery() {
  return supabase.from("billing_customers");
}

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

    total_due_amount: toNumber(row.total_due_amount),

total_paid_amount: toNumber(
      row.total_paid_amount
    ),

plan_amount: toNumber(
      row.plan_amount
    ),

plan_validity: toNumber(
      row.plan_validity,
      30
    ),

  };
}

export async function getCustomers() {
  const { data, error } = await customerQuery()
    .select("*")
    .order("created_at", {
      ascending: false,
    });

  if (error) {
    console.error("SUPABASE ERROR:", error);
    throw error;
  }

  return (data || []).map(mapCustomer);
}


export async function getCustomerById(
  id: string
) {
if (!id) return null;

const isUuid = id.includes("-");

const query = customerQuery()
    .select("*");

  const { data, error } = isUuid
    ? await query.eq("id", id).single()
    : await query.eq("customer_id", id).single();

  if (error) throw error;

  return mapCustomer(data);
}

export async function getCustomerByMobile(
  mobile: string
) {
  if (!mobile) return null;

  const { data, error } = await customerQuery()
    .select("*")
    .eq("mobile_number", mobile)
    .maybeSingle();

  if (error) throw error;

  return data ? mapCustomer(data) : null;
}

export async function getCustomerByCustomerId(
  customerId: string
) {
  if (!customerId) return null;

  const { data, error } = await customerQuery()
    .select("*")
    .eq("customer_id", customerId)
    .maybeSingle();

  if (error) throw error;

  return data ? mapCustomer(data) : null;
}

export async function customerExists(
  id: string
) {
  const customer = await getCustomerById(id);
  return customer !== null;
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
        .includes(q) ||

      (c.serial_number || "")
        .toLowerCase()
        .includes(q) ||

      (c.address || "")
        .toLowerCase()
        .includes(q) ||

      (c.isp_name || "")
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

if (!existing) {
  throw new Error("Customer not found");
}

const merged = {
    ...existing,
    ...updates,
updated_at:
      nowIso(),
  };

  const { data, error } =
await customerQuery()
      .update(merged)
      .eq("id", existing.id)
      .select()
      .single();

  if (error) throw error;

  return mapCustomer(data);
}

async function getNextSerialNumber() {

const { data, error } = await customerQuery()
    .select("serial_number")
    .order("serial_number", {
      ascending: false,
    })
    .limit(1);

  if (error || !data?.length) {
    return "1";
  }

  return String(
    Number(data[0].serial_number || 0) + 1
  );
}

export async function addCustomer(
  customer: any
) {

  const { data, error } =
await customerQuery()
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
  await getNextSerialNumber(),

  copy_number:
    "1",

renewal_date:
    todayIso(),

installation_date:
    todayIso(),

  payment_date:
    null,

  total_due_amount:
    customer.plan_amount,

  total_paid_amount:
    0,

  reminder_enabled:
    true,

created_at:
    nowIso(),

updated_at:
    nowIso(),

})

      .select()
      .single();

  if (error) throw error;

  return mapCustomer(data);

}

export async function adjustCustomerDueAmount(
  id: string,
  amount: number,
  mode: "add" | "reduce" | "set"
) {

  const customer =
    await getCustomerById(id);

  if (!customer) {
    throw new Error("Customer not found");
  }

  const current =
    Number(customer.total_due_amount ?? 0);

  let newDue = current;

  switch (mode) {

    case "add":
      newDue = Number(
  (current + Number(amount)).toFixed(2)
);

      break;

    case "reduce":
      newDue = Number(
  Math.max(
    current - Number(amount),
    0
  ).toFixed(2)
);


      break;

    case "set":
      newDue = Number(
  Number(amount).toFixed(2)
);

      break;

  }

  const { data, error } =
    await customerQuery()
      .update({
        total_due_amount: newDue,
        updated_at: nowIso(),
      })
      .eq("id", customer.id)
      .select()
      .single();

  if (error) throw error;

  return mapCustomer(data);

}


