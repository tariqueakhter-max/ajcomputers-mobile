import { supabase } from "../lib/supabase";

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
    .subscribe();

  return channel;
}

export function unsubscribe(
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
