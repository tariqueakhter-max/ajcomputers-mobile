// src/admin/services/notificationService.ts

import { supabase } from "../../lib/supabase";

export async function sendNotificationToCustomer(
  customerId: string,
  title: string,
  message: string
) {
  const { data, error } = await supabase.functions.invoke(
    "send-push",
    {
      body: {
        customerId,
        title,
        body: message,
      },
    }
  );

  if (error) throw error;

  return data;
}

export async function sendNotificationToAll(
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

export async function saveNotification({
  customerId,
  title,
  message,
}: {
  customerId: string;
  title: string;
  message: string;
}) {
  const { error } = await supabase
    .from("notifications")
    .insert({
      customer_id: customerId,
      title,
      message,
      created_at: new Date().toISOString(),
      is_read: false,
    });

  if (error) throw error;

  return true;
}

export async function getCustomerNotifications(
  customerId: string
) {
  const { data, error } = await supabase
    .from("notifications")
    .select("*")
    .eq("customer_id", customerId)
    .order("created_at", {
      ascending: false,
    });

  if (error) throw error;

  return data || [];
}

export async function markNotificationRead(
  notificationId: string
) {
  const { error } = await supabase
    .from("notifications")
    .update({
      is_read: true,
    })
    .eq("id", notificationId);

  if (error) throw error;

  return true;
}

export async function deleteNotification(
  notificationId: string
) {
  const { error } = await supabase
    .from("notifications")
    .delete()
    .eq("id", notificationId);

  if (error) throw error;

  return true;
}