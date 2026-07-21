import React, { useMemo, useState } from "react";

import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
} from "react-native";


import { MaterialCommunityIcons } from "@expo/vector-icons";

import CustomerSelector from "../components/communications/CustomerSelector";

import { useToast } from "../../context/ToastContext";


import {
  sendNotificationToCustomer,
  sendNotificationToAll,
} from "../services/notificationService";

const TEMPLATES = [
  {
    title: "Payment Received",
    message:
      "Your payment has been received successfully. Thank you for choosing AJCOMPUTERS.",
  },
  {
    title: "Payment Reminder",
    message:
      "Your broadband payment is due. Kindly pay before the due date to avoid service interruption.",
  },
  {
    title: "Plan Renewed",
    message:
      "Your broadband plan has been renewed successfully. Thank you.",
  },
  {
    title: "Internet Restored",
    message:
      "Internet service has been restored. Thank you for your patience.",
  },
  {
    title: "Maintenance Notice",
    message:
      "Scheduled maintenance will be carried out shortly. Temporary interruption may occur.",
  },
  {
    title: "Festival Wishes",
    message:
      "Warm wishes from AJCOMPUTERS. Thank you for being our valued customer.",
  },
];

export default function NotificationCenterScreen() {
const { showToast } = useToast();
  const [recipientType, setRecipientType] = useState<
  | "single"
  | "all"
  | "active"
  | "due"
  | "expired"
  | "inactive"
>("single");


  const [selectedCustomer, setSelectedCustomer] =
    useState<any>(null);

  const [title, setTitle] = useState("");

  const [message, setMessage] = useState("");

  const [sending, setSending] = useState(false);

  const canSend = useMemo(() => {
    if (!title.trim()) return false;
    if (!message.trim()) return false;

    if (
      recipientType === "single" &&
      !selectedCustomer
    ) {
      return false;
    }

    return true;
  }, [
    recipientType,
    selectedCustomer,
    title,
    message,
  ]);

  async function sendNotification() {
    if (!canSend) return;

    try {
      setSending(true);

      if (recipientType === "single") {
        await sendNotificationToCustomer(
          selectedCustomer.id,
          title,
          message
        );
      } else {
        await sendNotificationToAll(
          title,
          message
        );
      }

showToast(
  "Notification sent successfully.",
  "success"
);

      setTitle("");
      setMessage("");
      setSelectedCustomer(null);
    } catch (e: any) {
      
showToast(
  e?.message ??
    "Failed to send notification.",
  "error"
);


    } finally {
      setSending(false);
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.header}>
          <MaterialCommunityIcons
            name="bell-badge"
            size={30}
            color="#D4AF37"
          />

          <Text style={styles.title}>
            Notification Center
          </Text>
        </View>

        <Text style={styles.subtitle}>
          Send push notifications directly to
          customer devices.
        </Text>

        <View style={styles.previewCard}>

  <Text style={styles.previewTitle}>
    Notification Preview
  </Text>

  <View style={styles.previewNotification}>

    <MaterialCommunityIcons
      name="bell-ring"
      size={24}
      color="#2563EB"
    />

    <View
      style={{
        flex:1,
        marginLeft:12,
      }}
    >

      <Text
        numberOfLines={1}
        style={styles.previewNotificationTitle}
      >
        {title || "Notification Title"}
      </Text>

      <Text
        numberOfLines={2}
        style={styles.previewNotificationMessage}
      >
        {message || "Notification message will appear here..."}
      </Text>

    </View>

  </View>

</View>

<View style={styles.card}>

<Text style={styles.sectionTitle}>
  Recipient
</Text>

<View style={styles.recipientGrid}>

  <TouchableOpacity
    style={[
      styles.recipientButton,
      recipientType === "single" &&
        styles.recipientButtonActive,
    ]}
    onPress={() => setRecipientType("single")}
  >
    <MaterialCommunityIcons
      name="account"
      size={24}
      color={
        recipientType === "single"
          ? "#FFFFFF"
          : "#94A3B8"
      }
    />

    <Text
      style={[
        styles.recipientText,
        recipientType === "single" &&
          styles.recipientTextActive,
      ]}
    >
      Single Customer
    </Text>
  </TouchableOpacity>

  <TouchableOpacity
    style={[
      styles.recipientButton,
      recipientType === "all" &&
        styles.recipientButtonActive,
    ]}
    onPress={() => setRecipientType("all")}
  >
    <MaterialCommunityIcons
      name="account-group"
      size={24}
      color={
        recipientType === "all"
          ? "#FFFFFF"
          : "#94A3B8"
      }
    />

    <Text
      style={[
        styles.recipientText,
        recipientType === "all" &&
          styles.recipientTextActive,
      ]}
    >
      All Customers
    </Text>
  </TouchableOpacity>

</View>

</View>


        {recipientType === "single" && (
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>
              Customer
            </Text>

            <CustomerSelector
  selectedCustomer={selectedCustomer}
  onSelect={setSelectedCustomer}
/>




          </View>
        )}

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>
            Notification Title
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Enter title"
            placeholderTextColor="#64748B"
            value={title}
            onChangeText={setTitle}
          />

          <Text
            style={[
              styles.sectionTitle,
              { marginTop: 18 },
            ]}
          >
            Message
          </Text>

          <TextInput
            style={styles.messageInput}
            multiline
            textAlignVertical="top"
            placeholder="Type notification message..."
            placeholderTextColor="#64748B"
            value={message}
            onChangeText={setMessage}
          />
        </View>

        {/* PART 2 CONTINUES BELOW */}

        <View style={styles.card}>

          <Text style={styles.sectionTitle}>
            Quick Templates
          </Text>

          <View style={styles.templateContainer}>

            {TEMPLATES.map((template) => (

              <TouchableOpacity
                key={template.title}
                style={styles.templateChip}
                activeOpacity={0.85}
                onPress={() => {
                  setTitle(template.title);
                  setMessage(template.message);
                }}
              >

                <MaterialCommunityIcons
                  name="lightning-bolt"
                  size={16}
                  color="#D4AF37"
                />

                <Text style={styles.templateText}>
                  {template.title}
                </Text>

              </TouchableOpacity>

            ))}

          </View>

        </View>

        <TouchableOpacity
          style={[
            styles.sendButton,
            !canSend && styles.disabledButton,
          ]}
          disabled={!canSend || sending}
          activeOpacity={0.9}
          onPress={sendNotification}
        >

          {sending ? (

            <ActivityIndicator
              color="#FFFFFF"
            />

          ) : (

            <>

              <MaterialCommunityIcons
                name="send"
                size={22}
                color="#FFFFFF"
              />

              <Text style={styles.sendButtonText}>
                Send Notification
              </Text>

            </>

          )}

        </TouchableOpacity>

        <View
          style={{
            height: 40,
          }}
        />

      </ScrollView>

    </SafeAreaView>

  );

}

// ===============================
// PART 3 STARTS BELOW
// ===============================

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#07101C",
  },

  content: {
    padding: 18,
    paddingBottom: 50,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },

  title: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "800",
    marginLeft: 12,
  },

  subtitle: {
    color: "#94A3B8",
    fontSize: 15,
    marginBottom: 20,
  },

  card: {
    backgroundColor: "#172033",
    borderRadius: 18,
    padding: 18,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: "#22324A",
  },

  sectionTitle: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 14,
  },

  radioRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
  },

recipientGrid:{
flexDirection:"row",
justifyContent:"space-between",
},

recipientButton:{
width:"48%",
height:90,
backgroundColor:"#0F172A",
borderRadius:18,
justifyContent:"center",
alignItems:"center",
borderWidth:1,
borderColor:"#334155",
},

recipientButtonActive:{
backgroundColor:"#2563EB",
borderColor:"#2563EB",
},

recipientText:{
color:"#94A3B8",
marginTop:10,
fontWeight:"700",
},

recipientTextActive:{
color:"#FFFFFF",
},

  radioText: {
    color: "#FFFFFF",
    fontSize: 16,
    marginLeft: 12,
    fontWeight: "600",
  },

  input: {
    backgroundColor: "#0F172A",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#334155",
    color: "#FFFFFF",
    paddingHorizontal: 14,
    height: 50,
    fontSize: 15,
  },

  messageInput: {
    backgroundColor: "#0F172A",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#334155",
    color: "#FFFFFF",
    paddingHorizontal: 14,
    paddingVertical: 14,
    minHeight: 140,
    fontSize: 15,
  },

  templateContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },

  templateChip: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#0F172A",
    borderRadius: 25,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: "#334155",
  },

  templateText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
    marginLeft: 8,
  },

  sendButton: {
    height: 58,
    borderRadius: 16,
    backgroundColor: "#2563EB",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    marginTop: 10,
  },

  disabledButton: {
    opacity: 0.5,
  },

  sendButtonText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "800",
    marginLeft: 10,
  },

previewCard: {
  backgroundColor: "#172033",
  borderRadius: 18,
  padding: 18,
  marginBottom: 18,
  borderWidth: 1,
  borderColor: "#22324A",
},

previewTitle: {
  color: "#FFFFFF",
  fontSize: 16,
  fontWeight: "700",
  marginBottom: 16,
},

previewNotification: {
  flexDirection: "row",
  alignItems: "center",
  backgroundColor: "#0F172A",
  borderRadius: 14,
  padding: 14,
},

previewNotificationTitle: {
  color: "#FFFFFF",
  fontSize: 15,
  fontWeight: "700",
},

previewNotificationMessage: {
  color: "#94A3B8",
  marginTop: 4,
  fontSize: 13,
},

});

