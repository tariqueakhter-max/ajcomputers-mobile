import { supabase } from "../lib/supabase";

export async function getNotifications(customerId: string) {
  const { data, error } = await supabase
    .from("app_notifications")
    .select("*")
    .eq("customer_id", customerId)
    .order("created_at", {
      ascending: false,
    });

  if (error) {
    throw error;
  }

  return data || [];
}

export async function markAsRead(id: string) {
  const { error } = await supabase
    .from("app_notifications")
    .update({
      is_read: true,
    })
    .eq("id", id);

  if (error) {
    throw error;
  }
}
