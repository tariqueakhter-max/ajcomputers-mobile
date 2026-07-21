import { supabase } from "../lib/supabase";

export async function getAnnouncements() {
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

  return data ?? [];
}

export async function markAnnouncementRead(id: string) {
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