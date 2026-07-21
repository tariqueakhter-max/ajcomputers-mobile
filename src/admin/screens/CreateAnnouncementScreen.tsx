import React, {
  useEffect,
  useState,
} from "react";


import { useNavigation } from "@react-navigation/native";

import {
  useToast,
} from "../../context/ToastContext";

import {
  createAnnouncement,
} from "../services/announcementService";

import {
  searchCustomers,
} from "../services/customerSearchService";


import {
  MaterialCommunityIcons,
} from "@expo/vector-icons";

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

const [search, setSearch] =
  useState("");

const [customers, setCustomers] =
  useState<any[]>([]);

const [selectedCustomer, setSelectedCustomer] =
  useState<any>(null);


const navigation = useNavigation<any>();
const { showToast } = useToast();

useEffect(() => {

if (recipient !== "customer") {

  setSearch("");
  setCustomers([]);
  setSelectedCustomer(null);

  return;

}


  const timer = setTimeout(async () => {

    try {

      const data =
        await searchCustomers(search);

      setCustomers(data);

    } catch (e) {

      console.log(e);

    }

  }, 300);

  return () => clearTimeout(timer);

}, [search, recipient]);

const [loading, setLoading] =
  useState(false);

  return (

    <SafeAreaView style={styles.container}>

      <ScrollView>

<View style={styles.heroCard}>

  <View style={styles.heroIcon}>

    <MaterialCommunityIcons
      name="bullhorn"
      size={30}
      color="#FFFFFF"
    />

  </View>

  <View
    style={{
      flex: 1,
      marginLeft: 16,
    }}
  >

    <Text style={styles.heroTitle}>
      New Announcement
    </Text>

    <Text style={styles.heroSubtitle}>
      Publish important updates that customers can read inside the AJCOMPUTERS app.
    </Text>

  </View>

</View>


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
  Recipients
</Text>

<Text
  style={{
    color: "#94A3B8",
    marginTop: -2,
    marginBottom: 16,
    fontSize: 13,
  }}
>
  Choose who should receive this announcement.
</Text>


<RecipientButton
  title="🌍 All Customers"
  value="all"
  selected={recipient}
  onPress={setRecipient}
/>

<RecipientButton
  title="🟢 Active Customers"
  value="active"
  selected={recipient}
  onPress={setRecipient}
/>

<RecipientButton
  title="🟡 Due Customers"
  value="due"
  selected={recipient}
  onPress={setRecipient}
/>

<RecipientButton
  title="🔴 Expired Customers"
  value="expired"
  selected={recipient}
  onPress={setRecipient}
/>

<RecipientButton
  title="👤 Selected Customer"
  value="customer"
  selected={recipient}
  onPress={setRecipient}
/>

{recipient === "customer" && (

<View
  style={{
    marginTop: 18,
  }}
>

<TextInput
  style={styles.input}
  placeholder="Search by Customer ID, Name or Mobile"
  placeholderTextColor="#64748B"
  value={search}
  onChangeText={setSearch}
/>


{selectedCustomer && (

<View
  style={{
    backgroundColor: "#1E293B",
    padding: 16,
    borderRadius: 14,
    marginTop: 16,
    borderWidth: 1,
    borderColor: "#2563EB",
  }}
>

<Text
  style={{
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 16,
  }}
>
{selectedCustomer.customer_name}
</Text>

<Text style={{ color: "#94A3B8" }}>
{selectedCustomer.customer_id}
</Text>

<Text style={{ color: "#94A3B8" }}>
{selectedCustomer.mobile_number}
</Text>

<TouchableOpacity
  onPress={() => {
    setSelectedCustomer(null);
    setSearch("");
    setCustomers([]);
  }}
  style={{
    marginTop: 14,
    alignSelf: "flex-start",
    backgroundColor: "#334155",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
  }}
>
  <Text
    style={{
      color: "#FFFFFF",
      fontWeight: "600",
    }}
  >
    Change Customer
  </Text>
</TouchableOpacity>

</View>

)}

{!selectedCustomer &&
  customers.map((customer) => (
    <TouchableOpacity
      key={customer.id}
      style={styles.recipient}
      onPress={() => {
        setSelectedCustomer(customer);
      }}
    >
      <Text style={styles.recipientText}>
        {customer.customer_name}
      </Text>

      <Text
        style={{
          color: "#94A3B8",
          marginTop: 4,
        }}
      >
        {customer.customer_id}
      </Text>

      <Text
        style={{
          color: "#94A3B8",
        }}
      >
        {customer.mobile_number}
      </Text>
    </TouchableOpacity>
  ))}

</View>

)}

        <TouchableOpacity
          style={styles.sendButton}
          disabled={loading}
          onPress={async () => {

            if (!title.trim()) {
              showToast(
  "Please enter a title.",
  "error"
);

              return;
            }

            if (!message.trim()) {
              showToast(
  "Please enter a message.",
  "error"
);

              return;
            }

if (
  recipient === "customer" &&
  !selectedCustomer
) {
  showToast(
  "Please select a customer.",
  "error"
);

  return;
}

            try {

              setLoading(true);

await createAnnouncement({
  title,
  message,

  recipient_type: recipient,

  recipient_customer_id:
    recipient === "customer"
      ? selectedCustomer?.id ?? null
      : null,
});


              showToast(
  "Announcement published successfully.",
  "success"
);


              navigation.goBack();

            } catch (e: any) {

             showToast(
  e?.message ??
    "Something went wrong.",
  "error"
);


            } finally {

              setLoading(false);

            }

          }}
>


          <Text style={styles.sendText}>
  {loading ? "Publishing..." : "Send Announcement"}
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

heroCard: {
  flexDirection: "row",
  alignItems: "center",

  backgroundColor: "#172235",

  borderRadius: 22,

  padding: 20,

  marginBottom: 24,

  borderWidth: 1,
  borderColor: "#2B3B56",
},

heroIcon: {
  width: 60,
  height: 60,

  borderRadius: 30,

  backgroundColor: "#2563EB",

  justifyContent: "center",
  alignItems: "center",
},

heroTitle: {
  color: "#FFFFFF",
  fontSize: 24,
  fontWeight: "800",
},

heroSubtitle: {
  color: "#94A3B8",
  fontSize: 14,
  marginTop: 4,
  lineHeight: 20,
},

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