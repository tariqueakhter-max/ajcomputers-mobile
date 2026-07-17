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
} from "react-native";

import {
  useNavigation,
  useRoute,
} from "@react-navigation/native";

import { getCustomerById } from "../services/billing";
import { renewCustomer } from "../services/billing/renewal";

import {
  getRenewalPreview,
} from "../services/billing/renewal";

import ConfirmationModal
  from "../components/ConfirmationModal";

import Toast
  from "../../ui/Toast";

import type {
  BillingCustomer,
} from "../services/billing";

import {
  formatDateTime,
  formatExpiryDate,
  formatPlanStart,
} from "../../utils/dateUtils";

export default function RenewCustomerScreen() {

  const navigation =
    useNavigation<any>();

  const route =
    useRoute<any>();

  const {
  customerId,
  selectedPlan,
} = route.params;


  const [customer, setCustomer] =
    useState<BillingCustomer | null>(null);


const [plan, setPlan] =
  useState<any>(selectedPlan);

const preview =
  customer && plan
    ? getRenewalPreview({
        customer,
        plan,
      })
    : null;

useEffect(() => {
  if (selectedPlan) {
    setPlan(selectedPlan);
  }
}, [selectedPlan]);

const [saving, setSaving] =
  useState(false);

const [confirmVisible, setConfirmVisible] =
  useState(false);

const [toastVisible, setToastVisible] =
  useState(false);

const [toastMessage, setToastMessage] =
  useState("");

const [toastType, setToastType] =
  useState<"success" | "error">(
    "success"
  );

useEffect(() => {
  loadData();
}, [customerId]);

  async function loadData() {

    try {

      const data =
        await getCustomerById(customerId);

setCustomer(data ?? null);

if (data && !selectedPlan) {
  setPlan({
    id: data.plan_id,
    name: data.plan_name,
    price: data.plan_amount,
    validity_days: data.plan_validity,
  });
}
    } catch (e) {

      console.error(e);

    }

  }


function handleRenew() {

  if (!plan) return;

  if (saving) return;

  if (confirmVisible) return;

  setConfirmVisible(true);

}

if (!customer) {

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.center}>
        <Text style={styles.loading}>
          Loading customer...
        </Text>
      </View>
    </SafeAreaView>
  );

}

async function confirmRenew() {

  console.log("===== CONFIRM RENEW START =====");

  setConfirmVisible(false);

  try {

    setSaving(true);

    console.log("Calling renewCustomer...");

    await renewCustomer({
      customerId: customer!.id,
      customer,
      plan,
    });

    console.log("renewCustomer SUCCESS");

    setToastType("success");

    setToastMessage(
      "Customer renewed successfully."
    );

    setToastVisible(true);

    setTimeout(() => {
      navigation.replace("CustomerDetails", {
        customerId,
      });
    }, 1800);

  } 

catch (e) {

  console.error("Renewal Error:", e);

  setToastType("error");

  if (e instanceof Error) {
    setToastMessage(e.message);
  } else {
    setToastMessage(JSON.stringify(e));
  }

  setToastVisible(true);

}


finally {

    console.log("===== CONFIRM RENEW END =====");

    setSaving(false);

  }

}


return (

<SafeAreaView style={styles.container}>

<View
  style={{
    flex: 1,
  }}
>

<ScrollView
  style={{
    flex: 1,
  }}
  showsVerticalScrollIndicator={false}
>


    <View style={styles.card}>

      <Text style={styles.title}>
Renew Customer
</Text>

<Text
  style={{
    color:"#94A3B8",
    textAlign:"center",
    marginTop:8,
    fontSize:14,
  }}
>
Review renewal details before confirming.
</Text>


<Text style={styles.name}>
  {customer.customer_name}
</Text>

<Text style={styles.customerId}>
  {customer.customer_id}
</Text>

<Text
  style={[
    styles.status,
    {
      color:
        preview?.renewalType === "active"
          ? "#22C55E"
          : "#EF4444",
    },
  ]}
>
  {preview?.renewalType === "active"
    ? "🟢 Active"
    : "🔴 Expired"}
</Text>
     

    </View>

    <View style={styles.card}>

      <Text style={styles.sectionTitle}>
Current Service
</Text>


      <DetailRow
  label="Current Plan"
  value={customer.plan_name}
/>

<DetailRow
  label="Current Expiry"
value={formatExpiryDate(customer.expiry_date)}
/>


      <DetailRow
        label="Outstanding Due"
        value={`₹${Number(customer.total_due_amount).toLocaleString()}`}
      />

</View>

<View style={styles.card}>

  <Text style={styles.sectionTitle}>
    Selected Plan
  </Text>

  <DetailRow
    label="Plan"
    value={plan?.name ?? "-"}
  />

  <DetailRow
    label="Price"
    value={`₹${Number(plan?.price || 0).toLocaleString()}`}
  />

  <DetailRow
    label="Validity"
    value={`${plan?.validity_days || 0} Days`}
  />

  <TouchableOpacity
    style={styles.renewButton}
    onPress={() =>
      navigation.navigate("SelectPlan", {
        customerId,
      })
    }
  >
    <Text style={styles.renewButtonText}>
      Change Plan
    </Text>
  </TouchableOpacity>

</View>
{preview && (

<View style={styles.card}>

<Text style={styles.sectionTitle}>
Renewal Timeline
</Text>

<DetailRow
label="Plan Starts"

value={
preview.renewalType === "active"
  ? formatPlanStart(preview.effectiveDate)
  : formatDateTime(new Date())
}
/>

<DetailRow
label="Plan Ends"
value={formatExpiryDate(preview.newExpiry)}
/>

<Text
style={{
color:"#22C55E",
fontSize:20,
fontWeight:"800",
marginTop:24,
marginBottom:16,
}}
>

Financial Summary

</Text>

<DetailRow
label="Outstanding Due"
value={`₹${preview.previousDue.toLocaleString()}`}
/>

<DetailRow
label="Plan Charge"
value={`+ ₹${preview.planCharge.toLocaleString()}`}
/>

<View
style={{
marginTop:20,
paddingTop:20,
borderTopWidth:1,
borderTopColor:"#334155",
}}
>

<Text
style={{
color:"#94A3B8",
fontSize:14,
}}
>

Total Due After Renewal

</Text>

<Text
style={{
color:"#22C55E",
fontSize:34,
fontWeight:"800",
marginTop:8,
}}
>

₹{preview.newDue.toLocaleString()}

</Text>

</View>

</View>

)}

  
</ScrollView>

<View style={styles.bottomBar}>

<TouchableOpacity
style={styles.renewButton}
onPress={handleRenew}
disabled={saving || !plan || confirmVisible || !customer}
>

<Text style={styles.renewButtonText}>

{saving
  ? "Renewing..."
  : "Renew Customer"}

</Text>

</TouchableOpacity>
</View>
</View>
<ConfirmationModal
  visible={confirmVisible}
  title="Confirm Renewal"
  message={`Customer: ${customer?.customer_name}

Selected Plan: ${plan?.name}

Plan Price: ₹${Number(plan?.price || 0).toLocaleString()}

Outstanding Due: ₹${Number(customer?.total_due_amount || 0).toLocaleString()}

Do you want to continue?`}
  confirmText="Renew"
  cancelText="Cancel"
  loading={saving}
  onCancel={() => setConfirmVisible(false)}
  onConfirm={confirmRenew}
/>

<Toast
  visible={toastVisible}
  message={toastMessage}
  type={toastType}
  onHide={() => setToastVisible(false)}
/>

</SafeAreaView>


);

}

const DetailRow = ({
  label,
  value,
}: {
  label: string;
  value: any;
}) => {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>
        {label}
      </Text>

      <Text style={styles.value}>
        {value ?? "-"}
      </Text>
    </View>
  );
};


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F172A",
    paddingHorizontal: 16,
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  loading: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "600",
  },

card: {
  backgroundColor: "#1E293B",
  borderRadius: 20,
  padding: 22,
    marginTop: 18,
    borderWidth: 1,
    borderColor: "#334155",
  },

  title: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "800",
    textAlign: "center",
  },

  name: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center",
    marginTop: 18,
  },

  customerId: {
    color: "#94A3B8",
    textAlign: "center",
    marginTop: 6,
    fontSize: 15,
  },

sectionTitle: {
  color: "#FFFFFF",
  fontSize: 19,
  fontWeight: "800",
  marginBottom: 18,
},

  row: {
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#334155",
  },

  label: {
    color: "#94A3B8",
    fontSize: 15,
    fontWeight: "600",
  },

  value: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
    maxWidth: "55%",
    textAlign: "right",
  },


renewButton: {
  backgroundColor: "#2563EB",
  borderRadius: 16,
  paddingVertical: 18,
  alignItems: "center",
  marginTop: 16,

  elevation: 8,
  shadowColor: "#2563EB",
  shadowOpacity: 0.35,
  shadowRadius: 8,
},

bottomBar: {
  backgroundColor: "#1E293B",
  borderTopWidth: 1,
  borderTopColor: "#334155",
  padding: 18,
},

plan: {
  color: "#CBD5E1",
  fontSize: 16,
  marginTop: 10,
},

status: {
  fontSize: 15,
  fontWeight: "700",
  marginTop: 12,
  alignSelf:"center",
  backgroundColor:"#0F172A",
  paddingHorizontal:14,
  paddingVertical:6,
  borderRadius:20,
},

renewButtonText: {
  color: "#FFFFFF",
  fontSize: 18,
  fontWeight: "800",
},


});

