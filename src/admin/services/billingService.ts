import { supabase } from "../../lib/supabase";

export interface BillingCustomer {
  id: string;
  customer_id: string;
  customer_name: string;
  mobile_number: string;
  address: string;
  isp_name: string;
  plan_id: string;
  plan_name: string;
  plan_amount: number;
  plan_validity: number;
  renewal_date: string;
  expiry_date?: string;
  payment_date: string;
  total_due_amount: number;
  total_paid_amount: number;
  portal_password: string;
  serial_number: string;
  copy_number: string;
  created_at: string;
  updated_at: string;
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

  return date
    .toISOString()
    .split("T")[0];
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

  const { data, error } =
    await supabase
      .from("billing_customers")
      .select("*")
      .order("created_at", {
        ascending: false,
      });

  if (error) throw error;

  return (data || []).map(mapCustomer);

}

export async function getCustomerById(
  id: string
) {

  const isUuid = id.includes("-");

  const query =
    supabase
      .from("billing_customers")
      .select("*");

  const { data, error } =
    isUuid
      ? await query.eq("id", id).single()
      : await query.eq("customer_id", id).single();

  if (error) throw error;

  return mapCustomer(data);

}

export async function searchCustomers(
  keyword: string
) {
  const customers = await getCustomers();

  const q = keyword.trim().toLowerCase();

  if (!q) return customers;

  return customers.filter((c) =>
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
}

export async function updateCustomer(
  id: string,
  updates: Partial<BillingCustomer>
) {

  const existing =
    await getCustomerById(id);

  if (!existing) {
    throw new Error(
      "Customer not found"
    );
  }

  const merged = {

    ...existing,

    ...updates,

    updated_at:
      new Date().toISOString(),

};

  const payload = {
    customer_id: merged.customer_id,
    customer_name: merged.customer_name,
    mobile_number: merged.mobile_number,
    address: merged.address,
    isp_name: merged.isp_name,
    plan_id: merged.plan_id,
    plan_name: merged.plan_name,
    plan_amount: merged.plan_amount,
    plan_validity: merged.plan_validity,
    renewal_date: merged.renewal_date,
    payment_date: merged.payment_date,
    total_due_amount: merged.total_due_amount,
    total_paid_amount: merged.total_paid_amount,
    portal_password: merged.portal_password,
    serial_number: merged.serial_number,
    copy_number: merged.copy_number,
    updated_at: merged.updated_at,
  };

  const { data, error } =
    await supabase
      .from("billing_customers")
      .update(payload)
      .eq("id", existing.id)
      .select()
      .single();

  if (error) throw error;

  return mapCustomer(data);

}

export async function getLatestPayment() {

  const { data, error } =
    await supabase
      .from("billing_payments")
      .select(`
        *,
        billing_customers (
          customer_name,
          customer_id
        )
      `)
      .order("payment_date", {
        ascending: false,
      })
      .limit(1)
      .maybeSingle();

  if (error) throw error;

  return data;
}

export async function getAllPayments() {

  const { data, error } =
    await supabase
      .from("billing_payments")
      .select(`
        *,
        billing_customers (
          customer_name,
          customer_id
        )
      `)
      .order("payment_date", {
        ascending: false,
      });

  if (error) throw error;

  return data || [];
}


export interface DashboardStats {
  totalCustomers: number;
  activeCustomers: number;
  dueCustomers: number;
  expiredCustomers: number;
  totalDue: number;
  totalRevenue: number;
  todayCollection: number;
}

export async function getDashboardStats(): Promise<DashboardStats> {

  const customers =
    await getCustomers();

  const payments =
    await getAllPayments();

  const today =
    new Date().toISOString().split("T")[0];

  const totalCustomers =
    customers.length;

  const activeCustomers =
    customers.filter(c =>
      Number(c.total_due_amount) === 0 &&
      (!c.expiry_date ||
        new Date(c.expiry_date) >= new Date())
    ).length;

  const dueCustomers =
    customers.filter(c =>
      Number(c.total_due_amount) > 0
    ).length;

  const expiredCustomers =
    customers.filter(c =>
      c.expiry_date &&
      new Date(c.expiry_date) < new Date()
    ).length;

  const totalDue =
    customers.reduce(
      (sum, c) =>
        sum + Number(c.total_due_amount),
      0
    );

  const totalRevenue =
    payments.reduce(
      (sum, p) =>
        sum + Number(p.amount || 0),
      0
    );

  const todayCollection =
    payments
      .filter(p =>
        String(p.payment_date)
          .startsWith(today)
      )
      .reduce(
        (sum, p) =>
          sum + Number(p.amount || 0),
        0
      );

  return {
    totalCustomers,
    activeCustomers,
    dueCustomers,
    expiredCustomers,
    totalDue,
    totalRevenue,
    todayCollection,
  };

}

