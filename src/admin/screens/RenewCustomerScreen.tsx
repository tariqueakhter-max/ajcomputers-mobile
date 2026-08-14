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

import {
  getCustomerById,
  renewCustomer,
} from "../services/billing";

import ConfirmationModal
  from "../components/ConfirmationModal";

import Toast
  from "../../ui/Toast";

import type {
  BillingCustomer,
} from "../services/billing";

import { handleError } from "../../services/errorHandler";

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

useEffect(() => {
  setPlan(selectedPlan);
}, [selectedPlan]);

const [saving, setSaving] =
  useState(false);

const [loadError, setLoadError] =
  useState("");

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

      setCustomer(data);

    } catch (e) {

      setLoadError(
        handleError(
          "RENEWAL",
          e,
          "Unable to load this customer."
        )
      );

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
          {loadError || "Loading Customer..."}
        </Text>
      </View>
    </SafeAreaView>
  );

}

async function confirmRenew() {

  setConfirmVisible(false);
  try {

    setSaving(true);

      await renewCustomer({
        customerId: customer.id,
        customer,
        plan,
      });

      setToastType("success");

setToastMessage(
  "Customer renewed successfully."
);

setToastVisible(true);

setTimeout(() => {

navigation.reset({
  index: 0,
  routes: [
    {
      name: "Customers",
    },
  ],
});

}, 1800);

    } catch (e) {

setToastType("error");

setToastMessage(
  handleError(
    "RENEWAL",
    e,
    "Renewal failed."
  )
);

setToastVisible(true);

    } finally {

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
Confirm Renewal
</Text>


      <Text style={styles.name}>
        {customer.customer_name}
      </Text>

      <Text style={styles.customerId}>
        {customer.customer_id}
      </Text>

    </View>

    <View style={styles.card}>

      <Text style={styles.sectionTitle}>
Customer Summary
</Text>


      <DetailRow
  label="Current Plan"
  value={customer.plan_name}
/>

<DetailRow
  label="New Plan"
  value={plan?.name}
/>


      <DetailRow
        label="Renewal Date"
        value={customer.renewal_date}
      />

      <DetailRow
        label="Expiry Date"
        value={customer.expiry_date}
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

  <Text style={styles.planName}>
    {plan?.name}
  </Text>

  <Text style={styles.planPrice}>
    ₹{Number(plan?.price || 0).toLocaleString()}
  </Text>

  <Text style={styles.planValidity}>
    {plan?.validity_days} Days
  </Text>

</View>
   

  </ScrollView>

<View style={styles.bottomBar}>

<View>

<Text style={styles.bottomTitle}>
Selected Plan
</Text>

<Text style={styles.bottomPlan}>
{plan?.name}
</Text>

<Text style={styles.bottomPrice}>
₹{Number(plan?.price || 0).toLocaleString()}
 • {plan?.validity_days} Days
</Text>

</View>

<TouchableOpacity
style={styles.renewButton}
onPress={handleRenew}
disabled={saving || !plan || confirmVisible}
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

function DetailRow({
  label,
  value,
}:{
  label:string;
  value:any;
}){

  return(

    <View style={styles.row}>

      <Text style={styles.label}>
        {label}
      </Text>

      <Text style={styles.value}>
        {value ?? "-"}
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
    padding: 20,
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
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 18,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 13,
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

planCard: {
  backgroundColor: "#0F172A",
  borderRadius: 14,
  paddingHorizontal: 16,
  paddingVertical: 12,
  marginBottom: 10,
  borderWidth: 1,
  borderColor: "#334155",
},



planName: {
  color: "#FFFFFF",
  fontSize: 16,
  fontWeight: "700",
},

planPrice: {
  color: "#22C55E",
  fontSize: 18,
  fontWeight: "800",
},


planValidity: {
  color: "#94A3B8",
  marginTop: 2,
  fontSize: 12,
},


  renewButton: {
    backgroundColor: "#2563EB",
    borderRadius: 16,
    paddingVertical: 18,
    marginTop: 24,
    marginBottom: 30,
    alignItems: "center",
  },

  renewButtonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "700",
  },

bottomBar: {
  backgroundColor: "#1E293B",
  borderTopWidth: 1,
  borderTopColor: "#334155",
  padding: 18,
},

bottomTitle: {
  color: "#94A3B8",
  fontSize: 13,
},

bottomPlan: {
  color: "#FFFFFF",
  fontSize: 20,
  fontWeight: "700",
  marginTop: 4,
},

bottomPrice: {
  color: "#22C55E",
  marginTop: 2,
  marginBottom: 14,
  fontWeight: "700",
},


});

