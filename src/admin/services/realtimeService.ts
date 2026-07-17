// src/admin/services/realtimeService.ts

import { supabase } from "../../lib/supabase";

export function subscribeCustomers(
  callback: (payload: any) => void
) {
  return supabase
    .channel(`customers-${Date.now()}-${Math.random()}`)
    .on(
      "postgres_changes",
      {
        event: "*",
        schema: "public",
        table: "billing_customers",
      },
      (payload) => callback(payload)
    )
    .subscribe();
}

export function subscribePayments(
  callback: (payload: any) => void
) {
  return supabase
    .channel(`payments-${Date.now()}-${Math.random()}`)
    .on(
      "postgres_changes",
      {
        event: "*",
        schema: "public",
        table: "billing_payments",
      },
      (payload) => callback(payload)
    )
    .subscribe();
}

export function subscribeTickets(
  callback: (payload: any) => void
) {
  return supabase
    .channel(`tickets-${Date.now()}-${Math.random()}`)
    .on(
      "postgres_changes",
      {
        event: "*",
        schema: "public",
        table: "support_tickets",
      },
      (payload) => callback(payload)
    )
    .subscribe();
}

export function subscribeAnnouncements(
  callback: (payload: any) => void
) {
  return supabase
    .channel(`announcements-${Date.now()}-${Math.random()}`)
    .on(
      "postgres_changes",
      {
        event: "*",
        schema: "public",
        table: "announcements",
      },
      (payload) => callback(payload)
    )
    .subscribe();
}

export function unsubscribeChannel(
  channel: any
) {

  if (!channel) return;

  try {

    supabase.removeChannel(channel);

  } catch (e) {

    console.log(
      "Realtime unsubscribe error",
      e
    );

  }

}

export function subscribeRenewals(
  callback: (payload: any) => void
) {
  return supabase
    .channel(`renewals-${Date.now()}-${Math.random()}`)
    .on(
      "postgres_changes",
      {
        event: "*",
        schema: "public",
        table: "billing_renewals",
      },
      (payload) => callback(payload)
    )
    .subscribe();
}
