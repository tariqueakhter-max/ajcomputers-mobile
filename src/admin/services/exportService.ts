// src/admin/services/exportService.ts

import { supabase } from "../../lib/supabase";



export async function exportCustomers() {

  const customers = await getCustomerReport();

  const csv = [
    "Customer ID,Customer Name,Mobile,Plan,Due",
    ...customers.map(c =>
      `"${c.customer_id}","${c.customer_name}","${c.mobile_number}","${c.plan_name}",${c.total_due_amount}`
    ),
  ].join("\n");

  const file =
    FileSystem.documentDirectory +
    "customers.csv";

  await FileSystem.writeAsStringAsync(
    file,
    csv
  );

  await Sharing.shareAsync(file);

}

export async function exportPayments() {

  const { data, error } = await supabase
    .from("billing_payments")
    .select("*")
    .order("payment_date", {
      ascending: false,
    });

  if (error) throw error;

  const csv = [
    "Receipt,Amount,Mode,Payment Date",
    ...(data ?? []).map(p =>
      `"${p.receipt_number}",${p.amount},"${p.payment_mode}","${p.payment_date}"`
    ),
  ].join("\n");

  const file =
    FileSystem.documentDirectory +
    "payments.csv";

  await FileSystem.writeAsStringAsync(
    file,
    csv
  );

  await Sharing.shareAsync(file);

}

export async function exportReports() {

  const report =
    await getCollectionSummary();

  const csv =
`Total Collection,Transactions
${report.totalCollection},${report.totalTransactions}`;

  const file =
    FileSystem.documentDirectory +
    "reports.csv";

  await FileSystem.writeAsStringAsync(
    file,
    csv
  );

  await Sharing.shareAsync(file);

}



export async function getPaymentReport(
  startDate: string,
  endDate: string
) {
  const { data, error } = await supabase
    .from("billing_payments")
    .select("*")
    .gte("payment_date", startDate)
    .lte("payment_date", endDate)
    .order("payment_date", {
      ascending: false,
    });

  if (error) throw error;

  return data || [];
}

export async function getCustomerReport() {
  const { data, error } = await supabase
    .from("billing_customers")
    .select("*")
    .order("customer_name");

  if (error) throw error;

  return data || [];
}

export async function getDueReport() {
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

export async function getRenewalReport(
  startDate: string,
  endDate: string
) {
  const { data, error } = await supabase
    .from("billing_customers")
    .select("*")
    .gte("expiry_date", startDate)
    .lte("expiry_date", endDate)
    .order("expiry_date");

  if (error) throw error;

  return data || [];
}

export async function getCollectionSummary() {
  const { data, error } = await supabase
    .from("billing_payments")
    .select("amount");

  if (error) throw error;

  const totalCollection = (data || []).reduce(
    (sum, p) => sum + Number(p.amount || 0),
    0
  );

  return {
    totalCollection,
    totalTransactions: data?.length || 0,
  };
}