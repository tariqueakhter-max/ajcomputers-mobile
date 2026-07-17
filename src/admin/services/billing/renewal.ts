import { supabase } from "../../../lib/supabase";

import {
  getAdminSession,
} from "../adminAuthService";

export interface RenewalPreview {
  renewalType: "active" | "expired";

  activationType:
    | "Immediate"
    | "Scheduled";

  currentPlan: string;
  newPlan: string;

  currentExpiry: string;

  effectiveDate: string;

  newExpiry: string;

  previousDue: number;

  planCharge: number;

  newDue: number;

  validityDays: number;
}

function formatIso(date: Date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");

  return `${y}-${m}-${d}`;
}

export function getRenewalPreview({
  customer,
  plan,
}: {
  customer: any;
  plan: any;
}): RenewalPreview {

  const now = new Date();

  const previousDue =
    Number(customer.total_due_amount || 0);

  const planCharge =
    Number(plan.price || 0);

  const validityDays =
    Number(plan.validity_days || 30);

const currentExpiry = customer.expiry_date
  ? new Date(customer.expiry_date)
  : null;

if (currentExpiry) {
  currentExpiry.setHours(23, 59, 59, 999);
}

  let renewalType:
    | "active"
    | "expired";

  let activationType:
    | "Immediate"
    | "Scheduled";

  let effective = new Date();

const today = new Date();
today.setHours(0, 0, 0, 0);

if (
  currentExpiry &&
  currentExpiry.getTime() >= today.getTime()
) {

    renewalType = "active";

    activationType = "Scheduled";

    effective = new Date(currentExpiry);

    effective.setDate(
      effective.getDate() + 1
    );

    effective.setHours(
      0,
      0,
      0,
      0
    );

  } else {

    renewalType = "expired";

    activationType = "Immediate";

    effective = new Date(now);

  }

  const expiry = new Date(effective);

  expiry.setDate(
    expiry.getDate() +
      validityDays -
      1
  );

  expiry.setHours(
    23,
    59,
    59,
    999
  );

  return {

    renewalType,

    activationType,

    currentPlan:
      customer.plan_name,

    newPlan:
      plan.name,

    currentExpiry:
      customer.expiry_date,

    effectiveDate:
      formatIso(effective),

    newExpiry:
      formatIso(expiry),

    previousDue,

    planCharge,

    newDue:
      previousDue +
      planCharge,

    validityDays,

  };

}

export async function renewCustomer({
  customerId,
  customer,
  plan,
}: {
  customerId: string;
  customer: any;
  plan: any;
}) {

  console.log("===== renewal.ts EXECUTED =====");

console.log("Customer Object:");
console.log(JSON.stringify(customer, null, 2));

  const preview = getRenewalPreview({
    customer,
    plan,
  });

const admin =
  await getAdminSession();

console.log("ADMIN:", admin);

console.log("Updating customer...");

const { error } = await supabase
  .from("billing_customers")

    .update({

      plan_id: plan.id,
      plan_name: plan.name,
      plan_amount: Number(plan.price),
      plan_validity: Number(
        plan.validity_days
      ),

      renewal_date:
        preview.effectiveDate,

      expiry_date:
        preview.newExpiry,

      total_due_amount:
        preview.newDue,

      updated_at:
        new Date().toISOString(),

    })
    .eq("id", customerId);

if (error) {
  console.error("Customer update failed:", error);
  throw error;
}

console.log("Customer updated.");
console.log("Inserting renewal history...");

const {
  error: historyError,
} = await supabase
  .from("billing_renewals")
  .insert({

    customer_id: customerId,

customer_name: customer.customer_name,

customer_code: customer.customer_id,

mobile_number: customer.mobile_number,

plan_id: plan.id,

plan_name: plan.name,


    plan_price: Number(
      plan.price
    ),

    validity_days: Number(
      plan.validity_days
    ),

    renewal_date:
      new Date()
        .toISOString()
        .split("T")[0],

    effective_from:
      preview.effectiveDate,

    expiry_date:
      preview.newExpiry,

    previous_due:
      preview.previousDue,

    plan_charge:
      preview.planCharge,

    new_due:
      preview.newDue,

renewed_by:
  admin?.username ?? "Unknown",

renewed_by_id:
  admin?.id ?? null,

renewed_by_username:
  admin?.username ?? "Unknown",


  });

console.log("History Error:", historyError);

if (historyError) {
  console.error(
    "Renewal history error:",
    historyError
  );

  throw historyError;
}

return preview;
}

