import React, {
  useEffect,
  useState,
} from "react";

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
} from "react-native";

import { supabase }
  from "../lib/supabase";

export default function TicketsScreen({
  customer,
}: any) {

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
  }, []);

  async function loadTickets() {

    const { data } =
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

    setTickets(data || []);
  }

  async function submitTicket() {

    if (
      !subject.trim() ||
      !description.trim()
    ) {
      Alert.alert(
        "Error",
        "Please fill all fields"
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
      Alert.alert(
        "Error",
        error.message
      );
      return;
    }

    Alert.alert(
      "Success",
      "Ticket Submitted"
    );

    setSubject("");
    setDescription("");

    loadTickets();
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

        <TextInput
          style={styles.input}
          value={issueType}
          onChangeText={
            setIssueType
          }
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

      {tickets.map(
        (ticket) => (
          <View
            key={ticket.id}
            style={styles.ticketCard}
          >

            <Text
              style={styles.ticketTitle}
            >
              {ticket.subject}
            </Text>

            <Text
              style={styles.ticketType}
            >
              {ticket.issue_type}
            </Text>

            <Text
              style={styles.ticketStatus}
            >
              Status:
              {" "}
              {ticket.status}
            </Text>

          </View>
        )
      )}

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

  ticketCard: {
    backgroundColor: "#0F1836",
    borderRadius: 18,
    padding: 16,
    marginBottom: 10,
  },

  ticketTitle: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 16,
  },

  ticketType: {
    color: "#9AA8D8",
    marginTop: 6,
  },

  ticketStatus: {
    color: "#D4AF37",
    marginTop: 8,
    fontWeight: "700",
  },

});