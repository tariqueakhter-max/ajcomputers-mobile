import { supabase } from "../../../lib/supabase";

export async function renewCustomer({
  customerId,
  customer,
  plan,
}: {
  customerId: string;
  customer: any;
  plan: any;
}) {
  const today = new Date();

  let renewalBase = today;

  if (customer.expiry_date) {
    const currentExpiry = new Date(customer.expiry_date);

    // If the customer's plan is still active,
    // extend from the existing expiry.
    if (currentExpiry >= today) {
      renewalBase = currentExpiry;
    }
  }

  const renewalDate =
    today.toISOString().split("T")[0];

  const newExpiry = new Date(renewalBase);

newExpiry.setDate(
  newExpiry.getDate() +
    Number(plan.validity_days) -
    1
);

  const expiryDate =
    newExpiry.toISOString().split("T")[0];

  const { error } = await supabase
    .from("billing_customers")
    .update({
  plan_id: plan.id,
  plan_name: plan.name,
  plan_amount: Number(plan.price),
  plan_validity: plan.validity_days,

  renewal_date: renewalDate,
  expiry_date: expiryDate,

  total_due_amount:
    Number(customer.total_due_amount || 0) +
    Number(plan.price || 0),
})

    .eq("id", customerId);

  if (error) throw error;

  return {
    renewal_date: renewalDate,
    expiry_date: expiryDate,
  };
}