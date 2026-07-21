// src/admin/services/customerActionsService.ts

import { Linking } from "react-native";
import { supabase } from "../../lib/supabase";

export async function renewCustomer(
  customerId: string,
  renewalDate: string,
  expiryDate: string
) {
  const { error } = await supabase
    .from("billing_customers")
    .update({
      renewal_date: renewalDate,
      expiry_date: expiryDate,
      updated_at: new Date().toISOString(),
    })
    .eq("id", customerId);

  if (error) throw error;

  return true;
}

export async function updateCustomer(
  customer: Record<string, any>
) {
  const { error } = await supabase
    .from("billing_customers")
    .update({
      customer_name: customer.customer_name,
      mobile_number: customer.mobile_number,
      address: customer.address,
      isp_name: customer.isp_name,
      plan_name: customer.plan_name,
      plan_amount: customer.plan_amount,
      plan_validity: customer.plan_validity,
      updated_at: new Date().toISOString(),
    })
    .eq("id", customer.id);

  if (error) throw error;

  return true;
}

export async function deleteCustomer(customerId: string) {
  const { error } = await supabase
    .from("billing_customers")
    .delete()
    .eq("id", customerId);

  if (error) throw error;

  return true;
}

export async function getCustomerPaymentHistory(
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

export async function callCustomer(
  mobile: string
) {
  if (!mobile) return;

await Linking.openURL(`tel:${mobile}`);

}

export async function whatsappCustomer(
  mobile: string,
  customerName: string
) {
  const message = encodeURIComponent(
    `Hello ${customerName}, this is AJCOMPUTERS Broadband Support.`
  );

if (!mobile) return;

await Linking.openURL(
  `https://wa.me/91${mobile}?text=${message}`
);

}