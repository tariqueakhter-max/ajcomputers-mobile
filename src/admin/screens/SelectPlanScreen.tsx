import React, {
  useEffect,
  useState,
} from "react";

import {
  SafeAreaView,
  FlatList,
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
  getPlans,
} from "../services/billing";

import { useToast } from "../../context/ToastContext";
import { handleError } from "../../services/errorHandler";


export default function SelectPlanScreen() {

  const { showToast } = useToast();

  const navigation =
    useNavigation<any>();

  const route =
    useRoute<any>();

  const { customerId } =
    route.params;

  const [customer, setCustomer] =
    useState<any>(null);

const [plans, setPlans] =
  useState<any[]>([]);

const [loading, setLoading] =
  useState(true);

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {

setLoading(true);

    try {

      const customerData =
        await getCustomerById(customerId);

      setCustomer(customerData);

      const availablePlans =
        await getPlans();

      setPlans(availablePlans);

} catch (e) {

  showToast(
    handleError(
      "PLANS",
      e,
      "Unable to load plans."
    ),
    "error"
  );

} finally {

  setLoading(false);

}

  }

  function selectPlan(plan: any) {

navigation.replace(
  "RenewCustomer",
  {
    customerId,
    selectedPlan: plan,
  }
);

  }

  function renderPlan({
    item,
  }: {
    item: any;
  }) {

if (loading) {
  return (
    <SafeAreaView style={styles.container}>
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Text
          style={{
            color: "#FFFFFF",
            fontSize: 18,
          }}
        >
          Loading Plans...
        </Text>
      </View>
    </SafeAreaView>
  );
}


    return (

      <TouchableOpacity
style={[
  styles.planCard,
  item.id === customer?.plan_id && {
    borderColor: "#16A34A",
    borderWidth: 2,
  },
]} disabled={false}
onPress={() => {

  selectPlan(item);

}}
>



        <View>

  <View
    style={{
      flexDirection: "row",
      alignItems: "center",
    }}
  >

    <Text style={styles.planName}>
      {item.name}
    </Text>

    {item.id === customer?.plan_id && (

      <View style={styles.currentBadge}>

        <Text style={styles.currentBadgeText}>
          CURRENT ✓
        </Text>

      </View>

    )}

  </View>

  <Text style={styles.validity}>
    {item.validity_days} Days
  </Text>

</View>


        <Text style={styles.price}>
          ₹{Number(item.price).toLocaleString()}
        </Text>

      </TouchableOpacity>

    );

  }

  return (

    <SafeAreaView
      style={styles.container}
    >

      <View style={styles.header}>

        <Text style={styles.title}>
          Renew / Upgrade Plan
        </Text>

        <Text style={styles.customer}>
{customer?.customer_name}
</Text>

<Text style={styles.customerId}>
Customer ID : {customer?.customer_id}
</Text>

<Text style={styles.currentPlan}>
Current Plan : {customer?.plan_name}
</Text>


      </View>

      <FlatList
        data={plans}
        keyExtractor={(item) =>
          String(item.id)
        }
        renderItem={renderPlan}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 20,
        }}
      />

    </SafeAreaView>

  );

}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#0F172A",
    padding: 16,
  },

  header: {
    marginBottom: 20,
  },

  title: {
    color: "#FFFFFF",
    fontSize: 26,
    fontWeight: "800",
  },

customer: {
  color: "#FFFFFF",
  marginTop: 6,
  fontSize: 18,
  fontWeight: "700",
},

customerId: {
  color: "#94A3B8",
  marginTop: 4,
  fontSize: 14,
},

currentPlan: {
  color: "#22C55E",
  marginTop: 4,
  fontSize: 14,
  fontWeight: "600",
},

  planCard: {
    backgroundColor: "#1E293B",
    borderRadius: 14,
    paddingHorizontal: 18,
    paddingVertical: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#334155",

    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  planName: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "700",
  },

  validity: {
    color: "#94A3B8",
    marginTop: 4,
    fontSize: 13,
  },

  price: {
    color: "#22C55E",
    fontSize: 20,
    fontWeight: "800",
  },

currentBadge: {
  backgroundColor: "#16A34A",
  marginLeft: 8,
  paddingHorizontal: 8,
  paddingVertical: 3,
  borderRadius: 10,
},

currentBadgeText: {
  color: "#FFFFFF",
  fontSize: 10,
  fontWeight: "700",
},

});