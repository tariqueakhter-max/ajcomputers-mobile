import React, {
  useState,
} from "react";

import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function CreateAnnouncementScreen() {

  const [title, setTitle] =
    useState("");

  const [message, setMessage] =
    useState("");

  const [recipient, setRecipient] =
    useState("all");

  return (

    <SafeAreaView style={styles.container}>

      <ScrollView>

        <Text style={styles.heading}>
          New Announcement
        </Text>

        <Text style={styles.label}>
          Title
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Announcement title"
          placeholderTextColor="#64748B"
          value={title}
          onChangeText={setTitle}
        />

        <Text style={styles.label}>
          Message
        </Text>

        <TextInput
          style={styles.message}
          multiline
          textAlignVertical="top"
          placeholder="Write your announcement..."
          placeholderTextColor="#64748B"
          value={message}
          onChangeText={setMessage}
        />

        <Text style={styles.label}>
          Send To
        </Text>

        <RecipientButton
          title="All Customers"
          value="all"
          selected={recipient}
          onPress={setRecipient}
        />

        <RecipientButton
          title="Due Customers"
          value="due"
          selected={recipient}
          onPress={setRecipient}
        />

        <RecipientButton
          title="Expired Customers"
          value="expired"
          selected={recipient}
          onPress={setRecipient}
        />

        <RecipientButton
          title="Selected Customer"
          value="customer"
          selected={recipient}
          onPress={setRecipient}
        />

        <TouchableOpacity
          style={styles.sendButton}
        >

          <Text style={styles.sendText}>
            Send Announcement
          </Text>

        </TouchableOpacity>

      </ScrollView>

    </SafeAreaView>

  );

}

function RecipientButton({
  title,
  value,
  selected,
  onPress,
}: any) {

  const active =
    selected === value;

  return (

    <TouchableOpacity
      style={[
        styles.recipient,
        active &&
          styles.recipientActive,
      ]}
      onPress={() =>
        onPress(value)
      }
    >

      <Text
        style={[
          styles.recipientText,
          active &&
            styles.recipientTextActive,
        ]}
      >
        {title}
      </Text>

    </TouchableOpacity>

  );

}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#0F172A",
    padding: 18,
  },

  heading: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "800",
    marginBottom: 24,
  },

  label: {
    color: "#FFFFFF",
    marginBottom: 8,
    marginTop: 18,
    fontWeight: "700",
    fontSize: 16,
  },

  input: {
    backgroundColor: "#1E293B",
    color: "#FFFFFF",
    borderRadius: 14,
    paddingHorizontal: 16,
    height: 54,
  },

  message: {
    backgroundColor: "#1E293B",
    color: "#FFFFFF",
    borderRadius: 14,
    padding: 16,
    height: 150,
  },

  recipient: {
    backgroundColor: "#1E293B",
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#334155",
  },

  recipientActive: {
    borderColor: "#2563EB",
    borderWidth: 2,
  },

  recipientText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },

  recipientTextActive: {
    color: "#60A5FA",
  },

  sendButton: {
    backgroundColor: "#2563EB",
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: "center",
    marginTop: 30,
    marginBottom: 40,
  },

  sendText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "700",
  },

});