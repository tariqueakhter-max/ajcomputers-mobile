import { supabase } from "../../../lib/supabase";

export async function receivePayment(
  customer: any,
  amount: number,
  paymentMode: string,
  remarks: string,
  receivedBy = "Admin"
) {
  if (amount <= 0) {
    throw new Error("Invalid payment amount");
  }


  const currentDue = Number(
    customer.total_due_amount || 0
  );

  if (amount > currentDue) {
    throw new Error(
      "Payment cannot exceed outstanding due."
    );
  }



const newDue = currentDue - amount;

const currentPaid = Number(
  customer.total_paid_amount || 0
);

const newTotalPaid = currentPaid + amount;

const now = new Date().toISOString();

  const { error: customerError } =
    await supabase
      .from("billing_customers")
.update({
  total_due_amount: newDue,
  total_paid_amount: newTotalPaid,
  payment_date: now,
})
      .eq("id", customer.id);

  if (customerError) throw customerError;

const {
  data: payment,
  error: paymentError,
} = await supabase
  .from("billing_payments")
  .insert({
    customer_id: customer.id,
    amount,
    payment_date: now,
    payment_mode: paymentMode,
    source: "admin",
    received_by: receivedBy,
    remarks,
  })
  .select()
  .single();

if (paymentError) throw paymentError;

return payment;

}

export async function getPayments(
  filter: "today" | "yesterday" | "all" = "all"
) {
  let query = supabase
    .from("billing_payments")
    .select(`
      *,
      billing_customers(
        id,
        customer_name,
        customer_id,
        mobile_number,
        total_due_amount
      )
    `)
    .order("payment_date", {
      ascending: false,
    });

const { data, error } = await query;

if (error) throw error;

let payments = data ?? [];

if (filter === "today") {

  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);

  const endOfToday = new Date();
  endOfToday.setHours(23, 59, 59, 999);

  payments = payments.filter((payment) => {
    const paymentTime = new Date(payment.payment_date);

    return (
      paymentTime >= startOfToday &&
      paymentTime <= endOfToday
    );
  });
}

if (filter === "yesterday") {

  const startOfYesterday = new Date();
  startOfYesterday.setDate(startOfYesterday.getDate() - 1);
  startOfYesterday.setHours(0, 0, 0, 0);

  const endOfYesterday = new Date(startOfYesterday);
  endOfYesterday.setHours(23, 59, 59, 999);

  payments = payments.filter((payment) => {
    const paymentTime = new Date(payment.payment_date);

    return (
      paymentTime >= startOfYesterday &&
      paymentTime <= endOfYesterday
    );
  });
}

console.log(
  "Payments Explorer:",
  filter,
  payments.length,
  payments
);

return payments;

}


export async function getCustomerPayments(
  customerId: string
) {
  const { data, error } = await supabase
    .from("billing_payments")
    .select("*")
    .eq("customer_id", customerId)
    .order("payment_date", {
      ascending: false,
    });

  if (error) throw error;

  return data ?? [];
}

export async function getAllPayments() {
  const { data, error } = await supabase
    .from("billing_payments")
    .select(`
      *,
      billing_customers(
        customer_name,
        customer_id,
        mobile_number
      )
    `)
    .order("payment_date", {
      ascending: false,
    });

  if (error) throw error;

  return data ?? [];
}


