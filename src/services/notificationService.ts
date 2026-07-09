import { supabase } from "../lib/supabase";

export async function getNotifications() {

  const { data, error } = await supabase
    .from("app_announcements")
    .select("*")
    .eq("is_active", true)
    .order("created_at", {
      ascending: false,
    });

  if (error) {
    throw error;
  }

  return data || [];

}

export async function markAsRead(
  id: string
) {

  const { error } = await supabase
    .from("app_announcements")
    .update({
      is_read: true,
    })
    .eq("id", id);

  if (error) {
    throw error;
  }

}

export async function createAnnouncement(
  title: string,
  message: string,
  type = "announcement"
) {

  const { error } = await supabase
    .from("app_announcements")
    .insert({

      title,

      message,

      type,

      is_active: true,

      is_read: false,

    });

  if (error) {
    throw error;
  }

}