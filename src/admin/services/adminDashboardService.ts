import { supabase } from "../../lib/supabase";

export async function getDashboardStats() {
  const [
    { data: customers, error: customersError },
    { data: payments, error: paymentsError },
  ] = await Promise.all([
    supabase
      .from("billing_customers")
      .select("*"),

    supabase
      .from("billing_payments")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(5),
  ]);

  if (customersError) throw customersError;

  if (paymentsError) throw paymentsError;

  const list = customers || [];

  const today = new Date().toISOString().split("T")[0];

  const amountToday = (payments || [])
    .filter(p => p.payment_date === today)
    .reduce(
      (sum, p) => sum + Number(p.amount || 0),
      0
    );

  return {
    totalUsers: list.length,

    activeUsers: list.filter(c => c.status === "Active").length,

    dueUsers: list.filter(
      c => Number(c.total_due_amount || 0) > 0
    ).length,

    revenue: list.reduce(
      (sum, c) => sum + Number(c.total_paid_amount || 0),
      0
    ),

    totalDue: list.reduce(
      (sum, c) => sum + Number(c.total_due_amount || 0),
      0
    ),

    amountToday,

    latestPayments: payments || [],
  };
}