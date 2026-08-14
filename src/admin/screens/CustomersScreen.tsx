// Part 1/2
// src/admin/screens/CustomersScreen.tsx
import { testSupabaseConnection } from "../../lib/supabase";

import {
  useNavigation,
  useRoute,
} from "@react-navigation/native";


import React, { useCallback, useEffect, useState } from "react";

import {
  SafeAreaView,
  ActivityIndicator,
  View,
  Text,
  TextInput,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  RefreshControl,
  ScrollView,
} from "react-native";

import {
  getCustomers,
  searchCustomers,
} from "../services/billing";

import {
  MaterialCommunityIcons,
} from "@expo/vector-icons";

import { supabase } from "../../lib/supabase";

import {
  subscribeCustomers,
  subscribePayments,
  unsubscribeChannel,
} from "../services/realtimeService";

import { formatCurrency } from "../../utils/currency";


export default function CustomersScreen() {

  const [customers, setCustomers] = useState<any[]>([]);
const [search, setSearch] =
  useState("");

const [filteredCustomers, setFilteredCustomers] =
  useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

useEffect(() => {
  testSupabaseConnection();
  loadCustomers();

  const customerChannel = subscribeCustomers(() => {
    loadCustomers();
  });

  const paymentChannel = subscribePayments(() => {
    loadCustomers();
  });

  return () => {
    unsubscribeChannel(customerChannel);
    unsubscribeChannel(paymentChannel);
  };
}, [loadCustomers]);

  const loadCustomers = useCallback(async () => {


try {
  setLoading(true);

  const data = await getCustomers();

  setCustomers(data || []);
  setFilteredCustomers(data || []);

} catch (e) {
  console.error(e);
} finally {
  setLoading(false);
}

}, []);


  const onRefresh = async () => {
    setRefreshing(true);
    await loadCustomers();
    setRefreshing(false);
  };


useEffect(() => {

  async function doSearch() {

    const results = !search.trim()
  ? customers
  : await searchCustomers(search);



    let filtered = results;

switch (dashboardFilter) {

case "renewed_today":
  filtered = results.filter((c) => {
    if (!c.renewal_date) return false;

    const renewal = new Date(c.renewal_date);
    const today = new Date();

    return renewal.toDateString() === today.toDateString();
  });
  break;

case "renewed_yesterday":
  filtered = results.filter((c) => {
    if (!c.renewal_date) return false;

    const renewal = new Date(c.renewal_date);

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);

    return renewal.toDateString() === yesterday.toDateString();
  });
  break;

case "renewed_this_month":
  filtered = results.filter((c) => {
    if (!c.renewal_date) return false;

    const renewal = new Date(c.renewal_date);
    const today = new Date();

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
        <ActivityIndicator
          size="large"
          color="#2563EB"
        />
      </View>
    </SafeAreaView>
  );
}


    return (
      renewal.getMonth() === today.getMonth() &&
      renewal.getFullYear() === today.getFullYear()
    );
  });
  break;

case "renewed_last_month":
  filtered = results.filter((c) => {
    if (!c.renewal_date) return false;

    const renewal = new Date(c.renewal_date);

    const lastMonth = new Date();
    lastMonth.setMonth(lastMonth.getMonth() - 1);

    return (
      renewal.getMonth() === lastMonth.getMonth() &&
      renewal.getFullYear() === lastMonth.getFullYear()
    );
  });
  break;

case "expiring_today":
  filtered = results.filter((c) => {
    if (!c.expiry_date) return false;

    const today = new Date();
    today.setHours(0,0,0,0);

    const expiry = new Date(c.expiry_date);
    expiry.setHours(0,0,0,0);

    return expiry.getTime() === today.getTime();
  });
  break;

case "expiring_tomorrow":
  filtered = results.filter((c) => {
    if (!c.expiry_date) return false;

    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(0,0,0,0);

    const expiry = new Date(c.expiry_date);
    expiry.setHours(0,0,0,0);

    return expiry.getTime() === tomorrow.getTime();
  });
  break;

case "expired_yesterday":
  filtered = results.filter((c) => {
    if (!c.expiry_date) return false;

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    yesterday.setHours(0,0,0,0);

    const expiry = new Date(c.expiry_date);
    expiry.setHours(0,0,0,0);

    return expiry.getTime() === yesterday.getTime();
  });
  break;

case "next_7_days":
  filtered = results.filter((c) => {
    if (!c.expiry_date) return false;

    const today = new Date();
    today.setHours(0,0,0,0);

    const next7 = new Date(today);
    next7.setDate(next7.getDate() + 7);

    const expiry = new Date(c.expiry_date);
    expiry.setHours(0,0,0,0);

    return expiry > today && expiry <= next7;
  });
  break;

  case "active":
    filtered = results.filter(
      (c) => getStatus(c) === "Active"
    );
    break;

  case "due":
    filtered = results.filter(
      (c) => getStatus(c) === "Due"
    );
    break;

case "inactive":
  filtered = results.filter(
    (c) => getStatus(c) === "Expired"
  );
  break;

case "next_3_days":
  filtered = results.filter((c) => {

    if (!c.expiry_date) return false;

    const today = new Date();
    today.setHours(0,0,0,0);

    const next3 = new Date(today);
    next3.setDate(today.getDate() + 3);

    const expiry = new Date(c.expiry_date);
    expiry.setHours(0,0,0,0);

    return (
      expiry > today &&
      expiry <= next3
    );

  });
  break;

case "expired_last_7_days":
  filtered = results.filter((c) => {

    if (!c.expiry_date) return false;

    const today = new Date();
    today.setHours(0,0,0,0);

    const last7 = new Date(today);
    last7.setDate(today.getDate() - 7);

    const expiry = new Date(c.expiry_date);
    expiry.setHours(0,0,0,0);

    return (
      expiry >= last7 &&
      expiry < today
    );

  });
  break;



  case "expired":
    filtered = results.filter(
      (c) => getStatus(c) === "Expired"
    );
    break;

  case "outstanding":
    filtered = [...results]
      .filter(
        (c) => Number(c.total_due_amount) > 0
      )
      .sort(
        (a, b) =>
          Number(b.total_due_amount) -
          Number(a.total_due_amount)
      );
    break;

}

setFilteredCustomers(filtered);


  }

  doSearch();

}, [
  search,
  customers,
  dashboardFilter,
]);


function getStatus(customer: any) {

  const today = new Date();

  today.setHours(0, 0, 0, 0);

  if (customer.expiry_date) {

    const expiry = new Date(customer.expiry_date);

    expiry.setHours(0, 0, 0, 0);

    if (expiry < today) {
      return "Expired";
    }

  }

  if (Number(customer.total_due_amount || 0) > 0) {
    return "Due";
  }

  return "Active";

}

  function statusColor(status: string) {
    switch (status) {
      case "Active":
        return "#22c55e";

      case "Due":
        return "#f59e0b";

      case "Expired":
        return "#ef4444";

      default:
        return "#64748b";
    }
  }

const navigation = useNavigation<any>();
const route = useRoute<any>();

const dashboardFilter =
  route.params?.filter ?? "all";

function openCustomer(customer: any) {

  navigation.navigate(
    "CustomerDetails",
    {
      customerId: customer.id,
    }
  );

}


  const renderCustomer = ({ item }: any) => {
    const status = getStatus(item);

    return (
      <TouchableOpacity
        activeOpacity={0.9}
        onPress={() => openCustomer(item)}
        style={styles.card}
      >
        <View
  style={{
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 8,
  }}
>

          <View
  style={{
    flex: 1,
    paddingRight: 10,
  }}
>

  <View style={{ flex: 1 }}>

              <Text numberOfLines={1} style={styles.name}>
                {item.customer_name}
              </Text>

              <Text style={styles.customerId}>
                {item.customer_id}
              </Text>
            </View>
          </View>

          <View
            style={[
              styles.statusBadge,
              {
                backgroundColor: statusColor(status),
              },
            ]}
          >
            <Text style={styles.statusText}>
              {status}
            </Text>
          </View>
        </View>

        <View style={styles.divider} />

        <Text style={styles.info}>
          📞 {item.mobile_number || "-"}
        </Text>

        <Text style={styles.info}>
          📍 {item.address || "-"}
        </Text>

        
<View style={styles.bottomRow}>

  <View style={styles.planBadge}>
    <Text style={styles.planText}>
      {item.plan_name || "No Plan"}
    </Text>
  </View>

  <Text
    style={[
      styles.amount,
      {
        color:
          Number(item.total_due_amount || 0) > 0
            ? "#ef4444"
            : "#22c55e",
      },
    ]}
  >
    {formatCurrency(item.total_due_amount || 0)}
  </Text>

</View>

<View style={styles.actionsRow}>

  <TouchableOpacity
    style={styles.smallButton}
    onPress={() =>
      navigation.navigate(
        "ReceivePayment",
        {
          customerId: item.id,
        }
      )
    }
  >
    <MaterialCommunityIcons
  name="credit-card-outline"
  size={18}
  color="#FFFFFF"
/>

  </TouchableOpacity>

  <TouchableOpacity
    style={styles.smallButton}
    onPress={() =>
      navigation.navigate(
        "SelectPlan",
        {
          customerId: item.id,
        }
      )
    }
  >
    <MaterialCommunityIcons
  name="refresh"
  size={18}
  color="#FFFFFF"
/>

  </TouchableOpacity>

  <TouchableOpacity
    style={styles.smallButton}
    onPress={() =>
      openCustomer(item)
    }
  >
    <MaterialCommunityIcons
  name="eye-outline"
  size={18}
  color="#FFFFFF"
/>

  </TouchableOpacity>

</View>



      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      
<View style={styles.hero}>

<Text style={styles.title}>
Customers
</Text>

<Text
style={{
color:"#94A3B8",
marginTop:4,
}}
>
{filteredCustomers.length} Customers
</Text>

</View>
    
<TextInput
  value={search}
  onChangeText={setSearch}
  placeholder="Search customer, mobile, ID or plan..."
  placeholderTextColor="#94a3b8"
  style={styles.search}
/>


      <FlatList
        data={filteredCustomers}
        keyExtractor={(item) => item.id}
        renderItem={renderCustomer}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="#3b82f6"
          />
        }
        ListEmptyComponent={
          !loading ? (
            <View style={styles.empty}>
              <Text style={styles.emptyTitle}>
                No Customers Found
              </Text>

              <Text style={styles.emptySub}>
                Try another search.
              </Text>
            </View>
          ) : null
        }
      />

<TouchableOpacity
  style={styles.fab}
  activeOpacity={0.85}
  onPress={() =>
    navigation.navigate(
      "AddCustomer"
    )
  }
>

<MaterialCommunityIcons
name="account-plus"
size={28}
color="#FFFFFF"
/>

</TouchableOpacity>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
    paddingHorizontal: 16,
  },

hero: {
  paddingTop: 12,
  paddingBottom: 10,
},


title:{
  color:"#FFFFFF",
  fontSize:22,
  fontWeight:"700",
},


search:{
  backgroundColor:"#1E293B",
  height:46,
  borderRadius:12,
  paddingHorizontal:14,
  color:"#FFFFFF",
  borderWidth:1,
  borderColor:"#334155",
  marginBottom:12,
  fontSize:14,
},


card:{
  backgroundColor:"#1E293B",
  borderRadius:16,
  padding:10,
  marginBottom:6,
  borderWidth:1,
  borderColor:"#334155",
  elevation:8,
},

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

left: {
  flex: 1,
},


name:{
  color:"#FFFFFF",
  fontSize:14,
  fontWeight:"700",
  flex:1,
},


customerId:{
  color:"#94A3B8",
  fontSize:11,
  marginTop:2,
},


  statusBadge:{
  borderRadius:10,
  paddingHorizontal:10,
  paddingVertical:4,
},


  statusText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 12,
  },

  divider: {
    height: 1,
    backgroundColor: "#334155",
    marginVertical:8,
  },

info:{
  color:"#CBD5E1",
  fontSize:10,
  marginBottom:4,
},


  bottomRow: {
    marginTop: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

planBadge:{
  backgroundColor:"#2563EB",
  borderRadius:12,
  paddingHorizontal:10,
  paddingVertical:4,
},

planText:{
  color:"#FFFFFF",
  fontSize:10,
  fontWeight:"600",
},

amount:{
  fontSize:18,
  fontWeight:"800",
},

  empty: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: 80,
  },

  emptyTitle: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "700",
  },

  emptySub: {
    color: "#94a3b8",
    marginTop: 8,
    fontSize: 15,
  },

fab:{
  position:"absolute",
  right:18,
  bottom:18,

  width:54,
  height:54,
  borderRadius:27,

  backgroundColor:"#2563EB",

  justifyContent:"center",
  alignItems:"center",

  elevation:8,
},

fabText:{
  color:"#FFFFFF",
  fontSize:28,
  fontWeight:"700",
},


actionsRow:{
  marginTop:8,
  flexDirection:"row",
},


smallButton:{
  flex:1,
  height:30,
  borderRadius:8,
  marginHorizontal:3,
  backgroundColor:"#334155",
  justifyContent:"center",
  alignItems:"center",
},


});

