import { supabase } from "../lib/supabase";

export async function createTicket(data: any) {

  const { error } =
    await supabase
      .from("support_tickets")
      .insert(data);

  if (error) throw error;

}

export async function getTickets(
  customerId: string
) {

  const { data, error } =
    await supabase
      .from("support_tickets")
      .select("*")
      .eq("customer_id", customerId)
      .order("created_at", {
        ascending: false,
      });

  if (error) throw error;

  return data || [];

}