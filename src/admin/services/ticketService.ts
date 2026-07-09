// src/admin/services/ticketService.ts

import { supabase } from "../../lib/supabase";

export async function getTickets() {
  const { data, error } = await supabase
    .from("support_tickets")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;

  return data || [];
}

export async function getOpenTickets() {
  const { data, error } = await supabase
    .from("support_tickets")
    .select("*")
    .eq("status", "Open")
    .order("created_at", { ascending: false });

  if (error) throw error;

  return data || [];
}

export async function getTicket(id: string) {
  const { data, error } = await supabase
    .from("support_tickets")
    .select("*")
    .eq("id", id)
    .single();

  if (error) throw error;

  return data;
}

export async function updateTicketStatus(
  id: string,
  status: string
) {
  const { error } = await supabase
    .from("support_tickets")
    .update({
      status,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id);

  if (error) throw error;

  return true;
}

export async function assignTicket(
  id: string,
  assignedTo: string
) {
  const { error } = await supabase
    .from("support_tickets")
    .update({
      assigned_to: assignedTo,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id);

  if (error) throw error;

  return true;
}

export async function addTicketReply(
  ticketId: string,
  message: string,
  adminName: string
) {
  const { error } = await supabase
    .from("support_ticket_messages")
    .insert({
      ticket_id: ticketId,
      sender: "Admin",
      sender_name: adminName,
      message,
      created_at: new Date().toISOString(),
    });

  if (error) throw error;

  return true;
}

export async function getTicketMessages(
  ticketId: string
) {
  const { data, error } = await supabase
    .from("support_ticket_messages")
    .select("*")
    .eq("ticket_id", ticketId)
    .order("created_at");

  if (error) throw error;

  return data || [];
}

export async function resolveTicket(
  ticketId: string
) {

  const { error } = await supabase
    .from("support_tickets")
    .update({
      status: "Resolved",
    })
    .eq("id", ticketId);

  if (error) throw error;

}

