// src/admin/services/notificationService.ts

import { supabase } from "../../lib/supabase";

export async function sendNotificationToCustomer(
  customerId: string,
  title: string,
  message: string
) {

  // Save notification for customer's inbox
  const { error: insertError } = await supabase
    .from("app_notifications")
    .insert({
      customer_id: customerId,
      title,
      message,
      is_read: false,
    });

  if (insertError) {
    throw insertError;
  }

  // Send push notification
  const { data, error } = await supabase.functions.invoke(
    "send-push",
    {
     

body: {
  customerId,
  title,
  body: message,
  data: {
    screen: "Notifications",
    type: "notification",
  },
},


    }
  );

  if (error) {
    throw error;
  }

  return data;
}


export async function sendNotificationToAll(
  title: string,
  message: string
) {

  // Get all active customers
  const {
    data: customers,
    error: customerError,
  } = await supabase
    .from("billing_customers")
    .select("id");

  if (customerError) {
    throw customerError;
  }

  // Save notification for every customer
  if (customers?.length) {

    const notifications =
      customers.map((customer) => ({
        customer_id: customer.id,
        title,
        message,
        is_read: false,
      }));

    const {
      error: insertError,
    } = await supabase
      .from("app_notifications")
      .insert(notifications);

    if (insertError) {
      throw insertError;
    }

  }

  // Send push notifications
  const { data, error } =
    await supabase.functions.invoke(
      "send-push-all",
      {
        
body: {
  title,
  body: message,
  data: {
    screen: "Notifications",
    type: "notification",
  },
},

      }
    );

  if (error) {
    throw error;
  }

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
    .from("app_notifications")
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
    .from("app_notifications")
    .select("*")
    .eq("customer_id", customerId)
    .order("created_at", {
      ascending: false,
    });

  if (error) throw error;

return data ?? [];

}

export async function markNotificationRead(
  notificationId: string
) {
  const { error } = await supabase
    .from("app_notifications")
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
    .from("app_notifications")
    .delete()
    .eq("id", notificationId);

  if (error) throw error;

  return true;
}