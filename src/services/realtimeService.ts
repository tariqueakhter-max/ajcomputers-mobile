import { supabase } from "../lib/supabase";
import Logger from "./logger";

export function subscribeToCustomer(
  customerId: string,
  onUpdate: () => void
) {
  const channel = supabase
    .channel(`customer-${customerId}`)
    .on(
      "postgres_changes",
      {
        event: "*",
        schema: "public",
        table: "billing_customers",
        filter: `id=eq.${customerId}`,
      },
      () => {
        onUpdate();
      }
    )
    .subscribe((status) => {
      if (
        status === "CHANNEL_ERROR" ||
        status === "TIMED_OUT"
      ) {
        Logger.error(
          "REALTIME",
          `customer-${customerId} subscription ${status}`
        );
      }
    });

  return channel;
}

export function unsubscribe(channel: any) {
  supabase.removeChannel(channel);
}
