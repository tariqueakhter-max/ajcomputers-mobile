import { supabase } from "../lib/supabase";

export async function getDashboardCustomer(
  id: string
) {
  const { data, error } =
    await supabase
      .from("billing_customers")
      .select("*")
      .eq("id", id)
      .single();

  if (error) throw error;

  return data;
}

export async function getLatestAnnouncement() {
  const { data, error } =
    await supabase
      .from("app_announcements")
      .select("*")
      .eq("is_active", true)
      .order("created_at", {
        ascending: false,
      })
      .limit(1)
      .maybeSingle();

  if (error) throw error;

  return data;
}