// src/admin/services/announcementService.ts

import { supabase } from "../../lib/supabase";

export async function getAnnouncements() {
  const { data, error } = await supabase
    .from("app_announcements")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;

  return data || [];
}

export async function createAnnouncement({
  title,
  message,
  priority = "normal",
  recipient_type = "all",
  recipient_customer_id = null,
}: {
  title: string;
  message: string;
  priority?: string;
  recipient_type?: string;
  recipient_customer_id?: string | null;
}) {
  const { error } = await supabase
    .from("app_announcements")
    .insert({
      title,
      message,
      priority,
      recipient_type,
      recipient_customer_id,
      is_active: true,
      created_at: new Date().toISOString(),
    });

  if (error) throw error;

  return true;
}


export async function updateAnnouncement(
  id: string,
  title: string,
  message: string,
  priority: string
) {
  const { error } = await supabase
    .from("app_announcements")
    .update({
      title,
      message,
      priority,
    })
    .eq("id", id);

  if (error) throw error;

  return true;
}


export async function deleteAnnouncement(id: string) {
  const { error } = await supabase
    .from("app_announcements")
    .delete()
    .eq("id", id);

  if (error) throw error;

  return true;
}

export async function sendPushAnnouncement(
  title: string,
  message: string
) {
  const { data, error } = await supabase.functions.invoke(
    "send-push-all",
    {
      body: {
        title,
        body: message,
      },
    }
  );

  if (error) throw error;

  return data;
}