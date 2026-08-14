// src/admin/screens/CustomerDetailsScreen.tsx

import React, {
  useEffect,
  useState,
} from "react";

import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Linking,
} from "react-native";

import {
  MaterialCommunityIcons,
} from "@expo/vector-icons";

import {
  useNavigation,
  useRoute,
} from "@react-navigation/native";

import {
  getCustomerById,
  getCustomerPayments,
} from "../services/billing";

import type {
  BillingCustomer,
} from "../services/billing";

import { useToast } from "../../context/ToastContext";
import { handleError } from "../../services/errorHandler";


import {
  subscribeCustomers,
  subscribePayments,
  unsubscribeChannel,
} from "../services/realtimeService";

export default function CustomerDetailsScreen() {

  const { showToast } = useToast();
  const navigation = useNavigation<any>();
  const route = useRoute<any>();

const {
  customerId,
} = route.params;


  const [customer, setCustomer] =
    useState<BillingCustomer | null>(null);

  const [payments, setPayments] =
    useState<any[]>([]);

  const [loading, setLoading] =
    useState(true);

useEffect(() => {
  loadCustomer();

  const customerChannel = subscribeCustomers(() => {
    loadCustomer();
  });

  const paymentChannel = subscribePayments(() => {
    loadCustomer();
  });

  return () => {
    unsubscribeChannel(customerChannel);
    unsubscribeChannel(paymentChannel);
  };
}, []);


useEffect(() => {

  const unsubscribe =
    navigation.addListener(
      "focus",
      async () => {

        await loadCustomer();

      }
    );

  return unsubscribe;

}, [navigation, customerId]);


  async function loadCustomer() {

    try {

      setLoading(true);

      const data =
        await getCustomerById(customerId);

setCustomer({
  ...data,
});

if (data?.id) {

  const paymentHistory =
    await getCustomerPayments(data.id);

  setPayments([
    ...paymentHistory,
  ]);

} else {

  setPayments([]);

}

    } catch (e) {

      showToast(
        handleError(
          "CUSTOMER_DETAILS",
          e,
          "Unable to load customer details."
        ),
        "error"
      );

    } finally {

      setLoading(false);

    }

  }

  if (loading) {

    return (
      <SafeAreaView
        style={styles.container}
      >
        <View
          style={styles.loadingContainer}
        >
          <Text
            style={styles.loadingText}
          >
            Loading Customer...
          </Text>
        </View>
      </SafeAreaView>
    );

  }

  if (!customer) {

    return (
      <SafeAreaView
        style={styles.container}
      >
        <View
          style={styles.loadingContainer}
        >
          <Text
            style={styles.errorText}
          >
            Customer Not Found
          </Text>
        </View>
      </SafeAreaView>
    );

  }

const status =
  customer.expiry_date &&
  new Date(customer.expiry_date) < new Date()
    ? "Expired"
    : Number(customer.total_due_amount) > 0
    ? "Due"
    : "Active";

  const statusColor =
    status === "Active"
      ? "#16A34A"
      : status === "Due"
      ? "#F59E0B"
      : "#DC2626";

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 40,
        }}
      >

<View style={styles.profileCard}>

   <Text style={styles.name}>
  {customer.customer_name}
</Text>

<Text style={styles.customerId}>
  Customer ID: {customer.customer_id}
</Text>


  <View
    style={[
      styles.statusBadge,
      {
        backgroundColor: statusColor,
      },
    ]}
  >
    <Text style={styles.statusText}>
      {status}
    </Text>
  </View>

</View>

<View style={styles.card}>

  <Text style={styles.sectionTitle}>
    Customer Information
  </Text>

  <View style={styles.infoGrid}>

  <InfoTile
    icon="phone"
    title="Mobile"
    value={customer.mobile_number}
  />

  <InfoTile
    icon="wifi"
    title="ISP"
    value={customer.isp_name}
  />

  <InfoTile
    icon="package-variant"
    title="Plan"
    value={customer.plan_name}
  />

  <InfoTile
    icon="calendar-refresh"
    title="Renewal"
    value={customer.renewal_date}
  />

  <InfoTile
    icon="calendar-check"
    title="Expiry"
    value={customer.expiry_date || "-"}
  />

  <InfoTile
    icon="cash"
    title="Outstanding Due"
    value={`₹${Number(customer.total_due_amount).toLocaleString()}`}
    valueColor={
      Number(customer.total_due_amount) > 0
        ? "#EF4444"
        : "#22C55E"
    }
  />

</View>

</View>

<View style={styles.card}>

  <Text style={styles.sectionTitle}>
    Quick Actions
  </Text>

<View style={styles.actionRow}>

<TouchableOpacity
  style={styles.receiveButton}
  onPress={() =>
    navigation.navigate("ReceivePayment", {
      customerId: customer.id,
    })
  }
>

  <View style={styles.buttonRow}>

    <MaterialCommunityIcons
      name="cash-fast"
      size={20}
      color="#FFF"
    />

    <Text style={styles.primaryText}>
      Receive
    </Text>

  </View>

</TouchableOpacity>

<TouchableOpacity
  style={styles.primaryButton}
  onPress={() =>
    navigation.navigate("SelectPlan", {
      customerId: customer.id,
    })
  }
>

  <View style={styles.buttonRow}>

    <MaterialCommunityIcons
      name="refresh"
      size={20}
      color="#FFF"
    />

    <Text style={styles.primaryText}>
      Renew
    </Text>

  </View>

</TouchableOpacity>

</View>


<TouchableOpacity
  style={styles.secondaryButton}
  onPress={() =>
    navigation.navigate(
      "EditCustomer",
      {
        customerId: customer.id,
      }
    )
  }
>

  <Text style={styles.secondaryText}>
    ✏ Edit Customer
  </Text>

</TouchableOpacity>


  <TouchableOpacity
style={styles.secondaryButton}
onPress={()=>

navigation.navigate(
  "PaymentHistory",
  {
    customerId: customer.id,
    customerName: customer.customer_name,
  }
)

}
>

<View style={styles.buttonRow}>

<MaterialCommunityIcons
  name="history"
  size={20}
  color="#FFF"
/>

<Text style={styles.secondaryText}>
  Payment History
</Text>

</View>

</TouchableOpacity>

<TouchableOpacity
  style={styles.secondaryButton}
  onPress={() => {
    if (customer.mobile_number) {
      Linking.openURL(
        `tel:${customer.mobile_number}`
      );
    }
  }}
>
  <View style={styles.buttonRow}>

<MaterialCommunityIcons
  name="phone"
  size={20}
  color="#FFF"
/>

<Text style={styles.secondaryText}>
  Call Customer
</Text>

</View>

</TouchableOpacity>

<TouchableOpacity
  style={styles.secondaryButton}
  onPress={() => {
    if (customer.mobile_number) {
      const phone = customer.mobile_number.replace(/\D/g, "");

      Linking.openURL(
        `https://wa.me/91${phone}`
      );
    }
  }}
>
  <View style={styles.buttonRow}>

<MaterialCommunityIcons
  name="whatsapp"
  size={20}
  color="#FFF"
/>

<Text style={styles.secondaryText}>
  WhatsApp Customer
</Text>

</View>

</TouchableOpacity>


  

</View>

<View style={styles.card}>

  <View
  style={{
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  }}
>
  <MaterialCommunityIcons
    name="history"
    size={20}
    color="#FFFFFF"
  />

  <Text
    style={[
      styles.sectionTitle,
      { marginBottom: 0, marginLeft: 8 },
    ]}
  >
    Recent Payments
  </Text>
</View>


  {payments.length === 0 ? (

    <Text style={styles.emptyText}>
      No payments available.
    </Text>

  ) : (

    payments
      .slice(0, 5)
      .map((payment) => (

        <TouchableOpacity
  key={payment.id}
  activeOpacity={0.85}
  style={styles.paymentRow}
  onPress={() =>
    navigation.navigate(
      "PaymentReceipt",
      {
        payment,
      }
    )
  }
>


          <View>

            <Text style={styles.paymentAmount}>
              ₹{Number(payment.amount).toLocaleString()}
            </Text>

            <Text style={styles.paymentDate}>
              {String(
                payment.payment_date
              ).split("T")[0]}
            </Text>

          </View>

          <View
            style={{
              alignItems: "flex-end",
            }}
          >

            <Text
              style={styles.paymentMode}
            >
              {payment.payment_mode}
            </Text>

          </View>

        </TouchableOpacity>

      ))

  )}

</View>

</ScrollView>

</SafeAreaView>

);

}

function InfoTile({
  icon,
  title,
  value,
  valueColor = "#FFFFFF",
}: {
  icon: any;
  title: string;
  value?: string;
  valueColor?: string;
}) {
  return (
    <View style={styles.infoTile}>

      <MaterialCommunityIcons
        name={icon}
        size={20}
        color="#60A5FA"
      />

      <Text style={styles.infoTitle}>
        {title}
      </Text>

      <Text
        numberOfLines={2}
        style={[
          styles.infoValue,
          {
            color: valueColor,
          },
        ]}
      >
        {value || "-"}
      </Text>

    </View>
  );
}

function DetailRow({
  label,
  value,
  valueColor = "#FFFFFF",
}: {
  label: string;
  value?: string;
  valueColor?: string;
}) {

  return (

    <View style={styles.row}>

      <Text style={styles.label}>
        {label}
      </Text>

      <Text
        style={[
          styles.value,
          {
            color: valueColor,
          },
        ]}
      >
        {value || "-"}
      </Text>

    </View>

  );

}



const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F172A",
    paddingHorizontal: 16,
  },

  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  loadingText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "600",
  },

  errorText: {
    color: "#EF4444",
    fontSize: 18,
    fontWeight: "700",
  },

  profileCard: {
    backgroundColor: "#1E293B",
    borderRadius: 24,
    paddingVertical: 16,
    paddingHorizontal: 20,
    alignItems: "center",
    marginTop: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#334155",
  },

  name: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "800",
  },

  customerId: {
    color: "#94A3B8",
    marginTop: 6,
    fontSize: 15,
  },

  statusBadge: {
    marginTop: 16,
    borderRadius: 999,
    paddingHorizontal: 18,
    paddingVertical: 8,
  },

  statusText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 13,
  },

  card: {
    backgroundColor: "#1E293B",
    borderRadius: 20,
    padding: 18,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: "#334155",
  },

  sectionTitle: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 16,
  },

infoGrid:{
  flexDirection:"row",
  flexWrap:"wrap",
  justifyContent:"space-between",
},

infoTile:{
  width:"48%",
  backgroundColor:"#334155",
  borderRadius:14,
  padding:14,
  marginBottom:12,
},

infoTitle:{
  color:"#94A3B8",
  fontSize:12,
  marginTop:8,
},

infoValue:{
  color:"#FFFFFF",
  fontSize:15,
  fontWeight:"700",
  marginTop:4,
},

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#334155",
  },

  label: {
    color: "#94A3B8",
    fontSize: 15,
    fontWeight: "600",
    flex: 1,
  },

  value: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
    flex: 1,
    textAlign: "right",
  },

receiveButton:{
  width:"48%",
  backgroundColor:"#16A34A",
  borderRadius:14,
  paddingVertical:15,
  alignItems:"center",
  marginBottom:12,
},

  primaryButton: {
    width:"48%",
    backgroundColor: "#2563EB",
    borderRadius: 14,
    paddingVertical: 15,
    alignItems: "center",
    marginBottom: 12,
  },

  primaryText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },

  secondaryButton: {
    backgroundColor: "#334155",
    borderRadius: 14,
    paddingVertical: 15,
    alignItems: "center",
    marginBottom: 12,
  },

actionRow:{
  flexDirection:"row",
  justifyContent:"space-between",
  marginBottom:12,
},

buttonRow:{
  flexDirection:"row",
  alignItems:"center",
  justifyContent:"center",
},

secondaryText:{
  marginLeft:10,
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },

  paymentRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#334155",
  },

  paymentAmount: {
    color: "#22C55E",
    fontSize: 17,
    fontWeight: "700",
  },

  paymentDate: {
    color: "#94A3B8",
    fontSize: 13,
    marginTop: 4,
  },

  paymentMode: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 14,
  },

  emptyText: {
    color: "#94A3B8",
    textAlign: "center",
    paddingVertical: 18,
    fontSize: 15,
  },
});

