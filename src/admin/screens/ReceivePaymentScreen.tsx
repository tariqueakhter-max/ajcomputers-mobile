// src/admin/screens/ReceivePaymentScreen.tsx

import { useToast } from "../../context/ToastContext";

import LoadingOverlay from "../../ui/LoadingOverlay";

import {
  receivePayment as savePayment,
} from "../services/billing";

import React, {
  useEffect,
  useState,
} from "react";

import {
  useRoute,
  useNavigation,
} from "@react-navigation/native";

import {
  getCustomerById,
} from "../services/billing";

import type {
  BillingCustomer,
} from "../services/billing";

import PaymentSuccessModal
  from "../../components/PaymentSuccessModal";

import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
} from "react-native";


export default function ReceivePaymentScreen() {

const { showToast } = useToast();

const route = useRoute<any>();
const navigation = useNavigation<any>();

const { customerId } = route.params;

const [customer, setCustomer] =
  useState<BillingCustomer | null>(null);

const [loading, setLoading] =
  useState(true);


const [amount, setAmount] =
  useState("");

  const [method, setMethod] = useState("Cash");
  const [notes, setNotes] = useState("");

const [, setPayment] =
  useState<any>(null);

const [showSuccess, setShowSuccess] =
  useState(false);

const [saving, setSaving] =
  useState(false);


function selectPercentage(percent: number) {
  if (!customer) return;
    const value = Math.round(
      (customer.total_due_amount * percent) / 100
    );

    setAmount(value.toString());
  }

async function receivePayment() {

if (saving) return;

setSaving(true);

if (!amount || Number(amount) <= 0) {
showToast(
  "Please enter a valid payment amount.",
  "error"
);

  setSaving(false);
  return;
}

if (
  customer &&
  Number(amount) > Number(customer.total_due_amount)
) {
showToast(
  "Payment cannot exceed the outstanding due.",
  "error"
);
  setSaving(false);
  return;
}


  try {
// Payment started
if (!customer) return;

const payment = await savePayment(
  customer,
  Number(amount),
  method,
  notes.trim()
);

// Payment completed

setPayment(payment);
setShowSuccess(true);

} catch (error) {
  console.error(error);
  setSaving(false);
  return;
} finally {
  setSaving(false);
}

}


useEffect(() => {
  loadCustomer();
}, [customerId]);

async function loadCustomer() {
  try {
    const data =
      await getCustomerById(customerId);

setCustomer(data ?? null);

setAmount(
  String(data?.total_due_amount ?? 0)
);


  } catch (e) {
    console.error(e);
  } finally {
    setLoading(false);
  }
}

if (loading || !customer) {
  return (
    <LoadingOverlay
      text="Loading Payment..."
    />
  );
}


  if (Number(customer.total_due_amount) <= 0) {
  return (
    <SafeAreaView style={styles.container}>
      <View
        style={{
          flex:1,
          justifyContent:"center",
          alignItems:"center",
        }}
      >
        <Text
          style={{
            color:"#22C55E",
            fontSize:20,
            fontWeight:"700",
          }}
        >
          No Outstanding Due
        </Text>

        <TouchableOpacity
          style={{
            marginTop:20,
            backgroundColor:"#2563EB",
            paddingHorizontal:24,
            paddingVertical:12,
            borderRadius:12,
          }}
          onPress={() => navigation.goBack()}
        >
          <Text
            style={{
              color:"#FFFFFF",
              fontWeight:"700",
            }}
          >
            Go Back
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

return (
    <SafeAreaView style={styles.container}>
      <ScrollView

  keyboardShouldPersistTaps="handled"
  showsVerticalScrollIndicator={false}
>


        <View style={styles.hero}>

          <Text style={styles.name}>
            {customer.customer_name}
          </Text>

          <Text style={styles.customerId}>
           Customer ID: {customer.customer_id}
          </Text>

          <Text style={styles.dueLabel}>
            Outstanding Due
          </Text>

          <Text style={styles.dueAmount}>
            ₹{Number(customer.total_due_amount).toLocaleString()}
          </Text>

        </View>

        <View style={styles.card}>

          <Text style={styles.section}>
            Quick Amount
          </Text>

          <View style={styles.percentRow}>

            <PercentButton
  title="25%"
  disabled={saving}
  onPress={() => selectPercentage(25)}
/>

<PercentButton
  title="50%"
  disabled={saving}
  onPress={() => selectPercentage(50)}
/>

<PercentButton
  title="75%"
  disabled={saving}
  onPress={() => selectPercentage(75)}
/>

<PercentButton
  title="100%"
  disabled={saving}
  onPress={() => selectPercentage(100)}
/>


          </View>

          <Text style={styles.section}>
            Amount
          </Text>

          <View style={styles.amountContainer}>

  <Text style={styles.currency}>
    ₹
  </Text>

  <TextInput
    editable={!saving}
    selectTextOnFocus
    value={amount}
    onChangeText={setAmount}
    keyboardType="numeric"
    style={[
      styles.input,
      {
        flex: 1,
        borderWidth: 0,
        backgroundColor: "transparent",
        paddingHorizontal: 0,
      },
    ]}
  />

</View>

<Text
  style={{
    color: "#94A3B8",
    fontSize: 14,
    textAlign: "right",
    marginTop: 10,
    fontWeight: "600",
  }}
>
  Remaining Due: ₹
  {Math.max(
    Number(customer.total_due_amount) -
      Number(amount || 0),
    0
  ).toLocaleString()}
</Text>

</View>

<View style={styles.card}>

          <Text style={styles.section}>
            Payment Method
          </Text>

          <MethodButton
            title="Cash"
            active={method === "Cash"}
            onPress={() => setMethod("Cash")}
          />

          <MethodButton
            title="UPI"
            active={method === "UPI"}
            onPress={() => setMethod("UPI")}
          />

          <MethodButton
            title="Bank Transfer"
            active={method === "Bank Transfer"}
            onPress={() => setMethod("Bank Transfer")}
          />

        </View>

        <View style={styles.card}>

          <Text style={styles.section}>
            Notes
          </Text>

          <TextInput
            value={notes}
            onChangeText={setNotes}
            placeholder="Optional remarks..."
            placeholderTextColor="#94a3b8"
            multiline
            style={styles.notes}
          />

        </View>

        <TouchableOpacity
  style={[
    styles.payButton,
    saving && { opacity: 0.6 },
  ]}
  disabled={saving}
  onPress={receivePayment}
>

          <Text style={styles.payText}>
            {saving
  ? "Processing Payment..."
  : "💰 Receive Payment"}

          </Text>
        </TouchableOpacity>

      </ScrollView>

<PaymentSuccessModal
  visible={showSuccess}
  amount={Number(amount)}
  paymentId={`PAY-${Date.now()}`}
  onClose={() => {
    setShowSuccess(false);
    navigation.replace("CustomerDetails", {
  customerId,
});

  }}
/>

</SafeAreaView>


  );
}

const PercentButton = ({
  title,
  onPress,
  disabled = false,
}: any) => {

  return (
    <TouchableOpacity
  style={[
    styles.percentButton,
    disabled && { opacity: 0.5 },
  ]}
  disabled={disabled}
  onPress={onPress}
>

      <Text style={styles.percentText}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};

const MethodButton = ({
  title,
  active,
  onPress,
}: any) => {

  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.methodButton,
        active && styles.methodActive,
      ]}
    >
      <Text
        style={[
          styles.methodText,
          active && { color: "#fff" },
        ]}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
};

// Part 2/2
// Append below Part 1

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
    padding: 16,
  },

  hero: {
    backgroundColor: "#1e293b",
    borderRadius: 22,
    padding: 24,
    alignItems: "center",
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#334155",
  },

  name: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "800",
  },

  customerId: {
    color: "#94a3b8",
    marginTop: 5,
    fontSize: 14,
  },

  dueLabel: {
    color: "#94a3b8",
    marginTop: 20,
    fontSize: 15,
  },

dueAmount: {
  color: "#EF4444",
  fontSize: 42,
  fontWeight: "900",
  marginTop: 8,
},


  card: {
    backgroundColor: "#1e293b",
    borderRadius: 22,
    padding: 20,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: "#334155",
  },

  section: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 16,
  },

  percentRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 22,
  },

  percentButton: {
    flex: 1,
    backgroundColor: "#2563eb",
    borderRadius: 14,
    paddingVertical: 14,
    marginHorizontal: 4,
    alignItems: "center",
  },

  percentText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 14,
  },

  input: {
    backgroundColor: "#0f172a",
    color: "#fff",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#334155",
    paddingHorizontal: 16,
    paddingVertical: 15,
    fontSize: 18,
    fontWeight: "700",
  },

  methodButton: {
    backgroundColor: "#0f172a",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#334155",
    paddingVertical: 15,
    alignItems: "center",
    marginBottom: 12,
  },

methodActive: {
  backgroundColor: "#2563EB",
  borderColor: "#60A5FA",
  borderWidth: 2,
},

  methodText: {
    color: "#cbd5e1",
    fontSize: 16,
    fontWeight: "600",
  },

  notes: {
    backgroundColor: "#0f172a",
    color: "#fff",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#334155",
    minHeight: 110,
    textAlignVertical: "top",
    padding: 16,
    fontSize: 15,
  },

payButton: {
  backgroundColor: "#16A34A",
  borderRadius: 18,
  paddingVertical: 18,
  alignItems: "center",
  marginBottom: 40,

  elevation: 8,

  shadowColor: "#16A34A",
  shadowOpacity: 0.35,
  shadowRadius: 8,
},

  payText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "800",
  },

amountContainer:{
  flexDirection:"row",
  alignItems:"center",
  backgroundColor:"#0f172a",
  borderRadius:14,
  borderWidth:1,
  borderColor:"#334155",
  paddingHorizontal:16,
},

currency:{
  color:"#22C55E",
  fontSize:24,
  fontWeight:"800",
  marginRight:10,
},


});

