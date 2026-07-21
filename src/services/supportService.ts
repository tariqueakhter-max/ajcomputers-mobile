import { supabase } from "../lib/supabase";

export async function createTicket(data: any) {

  const { data: result, error } =
    await supabase.functions.invoke(
      "create-support-ticket",
      {
        body: data,
      }
    );

  if (error) throw error;

  if (!result?.success) {
    throw new Error(
      result?.message || "Failed to create ticket"
    );
  }

  return result;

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