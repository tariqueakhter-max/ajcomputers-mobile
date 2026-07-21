// src/admin/services/planService.ts

import { supabase } from "../../lib/supabase";

export async function getPlans() {
  const { data, error } = await supabase
    .from("plans")
    .select("*")
    .order("price");

  if (error) throw error;

return data ?? [];

}

export async function getPlan(id: string) {
  const { data, error } = await supabase
    .from("plans")
    .select("*")
    .eq("id", id)
    .single();

  if (error) throw error;

  return data;
}

export async function createPlan(
  plan: Record<string, any>
)

{
  const { error } = await supabase
    .from("plans")
    .insert(plan);

  if (error) throw error;

  return true;
}

export async function updatePlan(
  plan: Record<string, any>
)

{
  const { error } = await supabase
    .from("plans")
    .update({
      name: plan.name,
      price: plan.price,
      validity_days: plan.validity_days,
      speed: plan.speed,
      description: plan.description,
      popular: plan.popular,
      updated_at: new Date().toISOString(),
    })
    .eq("id", plan.id);

  if (error) throw error;

  return true;
}

export async function deletePlan(id: string) {
  const { error } = await supabase
    .from("plans")
    .delete()
    .eq("id", id);

  if (error) throw error;

  return true;
}

export async function assignPlanToCustomer(
  customerId: string,
  planId: string
) {
  const { data: plan, error: planError } = await supabase
    .from("plans")
    .select("*")
    .eq("id", planId)
    .single();

  if (planError) throw planError;

  const { error } = await supabase
    .from("billing_customers")
    .update({
      plan_id: plan.id,
      plan_name: plan.name,
      plan_amount: plan.price,
      plan_validity: plan.validity_days,
      updated_at: new Date().toISOString(),
    })
    .eq("id", customerId);

  if (error) throw error;

  return true;
}