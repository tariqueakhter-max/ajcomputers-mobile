// src/admin/services/announcementService.ts

import { supabase } from "../../lib/supabase";

export async function getAnnouncements() {
  const { data, error } = await supabase
    .from("announcements")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;

  return data || [];
}

export async function createAnnouncement({
  title,
  message,
  priority = "Normal",
  createdBy = "Admin",
}: {
  title: string;
  message: string;
  priority?: string;
  createdBy?: string;
}) {
  const { error } = await supabase
    .from("announcements")
    .insert({
      title,
      message,
      priority,
      created_by: createdBy,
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
    .from("announcements")
    .update({
      title,
      message,
      priority,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id);

  if (error) throw error;

  return true;
}

export async function deleteAnnouncement(id: string) {
  const { error } = await supabase
    .from("announcements")
    .delete()
    .eq("id", id);

  if (error) throw error;

  return true;
}

export async function publishAnnouncement(id: string) {
  const { error } = await supabase
    .from("announcements")
    .update({
      is_published: true,
      published_at: new Date().toISOString(),
    })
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