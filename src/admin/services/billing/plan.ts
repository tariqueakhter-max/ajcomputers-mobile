import { supabase } from "../../../lib/supabase";

export async function getPlans() {
  const { data, error } = await supabase
    .from("plans")
    .select("*")
    .order("price", {
      ascending: true,
    });

  if (error) {
    throw error;
  }

  return data ?? [];
}