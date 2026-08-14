
import TicketDetailsModal from "../support/TicketDetailsModal";
import TicketCard from "../support/TicketCard";
import IssueTypeSelector from "../support/IssueTypeSelector";
import { useToast, } from "../context/ToastContext";
import React, { useEffect, useState, } from "react";
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, } from "react-native";
import { supabase } from "../lib/supabase";
import { handleError } from "../services/errorHandler";


export default function TicketsScreen({
  customer,
  refreshTicketCount,
}: any) {

const { showToast } =
  useToast();

const [
selectedTicket,
setSelectedTicket,
] = useState<any>(null);

const [
showTicketModal,
setShowTicketModal,
] = useState(false);


  const [issueType, setIssueType] =
    useState("Internet Down");

  const [subject, setSubject] =
    useState("");

  const [description, setDescription] =
    useState("");

  const [tickets, setTickets] =
    useState<any[]>([]);

useEffect(() => {

  loadTickets();

  const channel = supabase
    .channel(`tickets-${customer.id}`)
    .on(
      "postgres_changes",
      {
        event: "*",
        schema: "public",
        table: "support_tickets",
      },
      (payload) => {

        const ticket = payload.new as any;

        if (
          ticket &&
          ticket.customer_id === customer.id
        ) {

          loadTickets();

          if (
            selectedTicket &&
            selectedTicket.id === ticket.id
          ) {

            setSelectedTicket(ticket);

          }

        }

      }
    )
    .subscribe();

  return () => {

    supabase.removeChannel(channel);

  };

}, [customer, selectedTicket]);

  async function loadTickets() {

    const { data, error } =
      await supabase
        .from("support_tickets")
        .select("*")
        .eq(
          "customer_id",
          customer.id
        )
        .order(
          "created_at",
          {
            ascending: false,
          }
        );

    if (error) {
      showToast(
        handleError(
          "TICKETS",
          error,
          "Unable to load your tickets."
        ),
        "error"
      );

      return;
    }

    setTickets(data || []);
  }

  async function submitTicket() {

    if (
      !subject.trim() ||
      !description.trim()
    ) {
      
showToast(
  "Please fill all fields",
  "error"
);

      return;
    }

    const { error } =
      await supabase
        .from("support_tickets")
        .insert({
          customer_id:
            customer.id,

          customer_name:
            customer.customer_name,

          mobile_number:
            customer.mobile_number,

          issue_type:
            issueType,

          subject,

          description,

          status: "Open",
        });

    if (error) {
      showToast(
  handleError(
    "TICKETS",
    error,
    "Unable to submit your ticket."
  ),
  "error"
);

      return;
    }

    showToast(
  "Support ticket submitted successfully.",
  "success"
);


setSubject("");
setDescription("");

await loadTickets();

if (refreshTicketCount) {
  await refreshTicketCount();
}

}

  return (


    <ScrollView
      style={styles.container}
      contentContainerStyle={{
        paddingBottom: 140,
      }}
    >

      <Text style={styles.title}>
        Support Tickets
      </Text>

      <View style={styles.card}>

<Text style={styles.label}>
  Issue Type
</Text>

<IssueTypeSelector
  value={issueType}
  onChange={setIssueType}
/>


        <Text style={styles.label}>
          Subject
        </Text>

        <TextInput
          style={styles.input}
          value={subject}
          onChangeText={
            setSubject
          }
        />

        <Text style={styles.label}>
          Description
        </Text>

        <TextInput
          style={[
            styles.input,
            {
              height: 120,
            },
          ]}
          multiline
          value={description}
          onChangeText={
            setDescription
          }
        />

        <TouchableOpacity
          style={styles.button}
          onPress={submitTicket}
        >
          <Text
            style={styles.buttonText}
          >
            Submit Ticket
          </Text>
        </TouchableOpacity>

      </View>

{tickets.map(ticket => (

<TicketCard
key={ticket.id}
ticket={ticket}
onPress={()=>{
setSelectedTicket(ticket);
setShowTicketModal(true);
}}
/>

))}

<TicketDetailsModal
visible={showTicketModal}
ticket={selectedTicket}
onClose={()=>{
setShowTicketModal(false);
}}
/>


    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#071126",
    padding: 20,
  },

  title: {
    color: "#D4AF37",
    fontSize: 24,
    fontWeight: "800",
    marginTop: 30,
    marginBottom: 20,
  },

  card: {
    backgroundColor: "#0F1836",
    borderRadius: 24,
    padding: 20,
    marginBottom: 20,
  },

  label: {
    color: "#FFFFFF",
    marginBottom: 6,
    marginTop: 10,
  },

  input: {
    backgroundColor: "#071126",
    borderRadius: 12,
    padding: 12,
    color: "#FFFFFF",
  },

  button: {
    backgroundColor: "#D4AF37",
    borderRadius: 14,
    padding: 14,
    marginTop: 20,
  },

  buttonText: {
    textAlign: "center",
    fontWeight: "800",
    color: "#071126",
  },

});