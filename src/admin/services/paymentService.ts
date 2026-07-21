// src/admin/services/paymentService.ts

import { supabase } from "../../lib/supabase";
import { sendNotificationToCustomer } from "./notificationService";


export interface ReceivePaymentParams {
  customerId: string;
  amount: number;
  paymentMethod: string;
  notes?: string;
  adminName?: string;
}

export async function receivePayment({
  customerId,
  amount,
  paymentMethod,
  notes = "",
  adminName = "Admin",
}: ReceivePaymentParams) {
  if (!amount || amount <= 0) {
    throw new Error("Invalid payment amount.");
  }

  // Get current customer
  const { data: customer, error: customerError } = await supabase
    .from("billing_customers")
    .select("*")
    .eq("id", customerId)
    .single();

  if (customerError) throw customerError;

  if (!customer) {
    throw new Error("Customer not found.");
  }

  const currentDue = Number(customer.total_due_amount || 0);
  const currentPaid = Number(customer.total_paid_amount || 0);

  if (amount > currentDue) {
    throw new Error("Payment exceeds outstanding due.");
  }

const newDue = Number((currentDue - amount).toFixed(2));
const newPaid = Number((currentPaid + amount).toFixed(2));

  const today = new Date().toISOString().split("T")[0];

  // Update customer
  const { error: updateError } = await supabase
    .from("billing_customers")
    .update({
      total_due_amount: newDue,
      total_paid_amount: newPaid,
      payment_date: today,
    })
    .eq("id", customerId);

  if (updateError) throw updateError;

  // Insert payment history
  const { error: paymentError } = await supabase
    .from("billing_payments")
    .insert({
      customer_id: customer.id,
      customer_name: customer.customer_name,
      amount,
      payment_method: paymentMethod,
      notes,
      collected_by: adminName,
      payment_date: today,
      created_at: new Date().toISOString(),
    });

if (paymentError) throw paymentError;

// Send payment notification (do not fail payment if notification fails)
try {
  await sendNotificationToCustomer(
    customer.id,
    "💰 Payment Received",
    `Hello ${customer.customer_name},

We have successfully received your payment.

Amount: ₹${amount.toLocaleString()}
Method: ${paymentMethod}
Remaining Due: ₹${newDue.toLocaleString()}

Thank you for choosing AJCOMPUTERS Broadband.`
  );
} catch (notificationError) {
  console.error(
    "Payment saved but notification failed:",
    notificationError
  );
}

return {
  success: true,
  customerId: customer.id,
  customerName: customer.customer_name,
  previousDue: currentDue,
  remainingDue: newDue,
  totalPaid: newPaid,
};


}