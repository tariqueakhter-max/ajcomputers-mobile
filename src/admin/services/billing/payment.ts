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

const now = new Date().toISOString();
const today = now.split("T")[0];

  const { error: customerError } =
    await supabase
      .from("billing_customers")
      .update({
        total_due_amount: newDue,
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

if (paymentError) {
  throw new Error(
    `The balance was updated but the payment record could not be saved, ` +
    `so it needs to be reconciled manually: ${paymentError.message}`
  );
}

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

const today = new Date().toISOString().split("T")[0];

if (filter === "today") {
  payments = payments.filter(
    (payment) =>
      String(payment.payment_date).split("T")[0] === today
  );
}

if (filter === "yesterday") {
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);

  const yesterdayString =
    yesterday.toISOString().split("T")[0];

  payments = payments.filter(
    (payment) =>
      String(payment.payment_date).split("T")[0] ===
      yesterdayString
  );
}

console.log(
  "Payments Explorer:",
  filter,
  payments.length,
  payments
);

return payments;


console.log("========== PAYMENTS EXPLORER ==========");

for (const payment of payments) {

  console.log({
    amount: payment.amount,
    payment_date: payment.payment_date,
  });

}

console.log(
  "Explorer Total:",
  payments.reduce(
    (sum, p) => sum + Number(p.amount),
    0
  )
);


  if (error) throw error;

  return data ?? [];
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


