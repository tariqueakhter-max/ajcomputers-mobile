// Part 1/2
// src/admin/screens/CustomersScreen.tsx

import LoadingOverlay from "../../ui/LoadingOverlay";
import { testSupabaseConnection } from "../../lib/supabase";

import {
  useNavigation,
  useRoute,
} from "@react-navigation/native";


import React, { useCallback, useEffect, useState } from "react";

import {
  SafeAreaView,
  Linking,
  View,
  Text,
  TextInput,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  RefreshControl,
} from "react-native";

import {
  getCustomers,
  searchCustomers,
} from "../services/billing";

import {
  MaterialCommunityIcons,
} from "@expo/vector-icons";

import {
  subscribeCustomers,
  subscribePayments,
  unsubscribeChannel,
} from "../services/realtimeService";

import {
  getCustomerStatus,
  formatDate,
} from "../../utils/dateUtils";


export default function CustomersScreen() {

const [customers, setCustomers] = useState<any[]>([]);
const [search, setSearch] =
  useState("");

const [debouncedSearch, setDebouncedSearch] =
  useState("");

const [filteredCustomers, setFilteredCustomers] =
  useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

const navigation = useNavigation<any>();
const route = useRoute<any>();
const dashboardFilter = route.params?.filter ?? "all";

const loadCustomers = useCallback(async () => {


  try {

    if (customers.length === 0) {
      setLoading(true);
    }

    const data = await getCustomers();

const list = data ?? [];

setCustomers(list);

if (debouncedSearch.length === 0) {
  setFilteredCustomers(list);
}

  } catch (e) {

    console.error("CustomersScreen:", e);
  } finally {
    setLoading(false);
    setRefreshing(false);
  }
}, [customers.length, debouncedSearch]);


const onRefresh = async () => {
  setRefreshing(true);
  await loadCustomers();
};


useEffect(() => {
  testSupabaseConnection();
  loadCustomers();
}, [loadCustomers]);

useEffect(() => {

const timer = setTimeout(() => {

  setDebouncedSearch(search.trim());

}, 400);

  return () => {

    clearTimeout(timer);

  };

}, [search]);


useEffect(() => {

  async function doSearch() {

const query = debouncedSearch.trim().toLowerCase();

const results =
  query.length >= 2
    ? await searchCustomers(query)
    : customers;


let filtered = [...results];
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
      (c) =>
  getCustomerStatus(
    c.expiry_date,
    Number(c.total_due_amount)
  ).status === "Active"

    );
    break;

  case "due":
    filtered = results.filter(
      (c) =>
  getCustomerStatus(
    c.expiry_date,
    Number(c.total_due_amount)
  ).status === "Due"

    );
    break;

case "inactive":
  filtered = results.filter(
    (c) =>
  getCustomerStatus(
    c.expiry_date,
    Number(c.total_due_amount)
  ).status === "Expired"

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
      (c) =>
  getCustomerStatus(
    c.expiry_date,
    Number(c.total_due_amount)
  ).status === "Expired"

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

setFilteredCustomers(filtered ?? []);

  }

void doSearch();
}, [
  debouncedSearch,
  customers,
  dashboardFilter,
]);

useEffect(() => {
  let refreshTimer: ReturnType<typeof setTimeout>;

  const refresh = () => {
    clearTimeout(refreshTimer);

    refreshTimer = setTimeout(() => {
      loadCustomers();
    }, 300);
  };

  const customerChannel = subscribeCustomers(refresh);
  const paymentChannel = subscribePayments(refresh);

  return () => {
    clearTimeout(refreshTimer);
    unsubscribeChannel(customerChannel);
    unsubscribeChannel(paymentChannel);
  };
}, [loadCustomers]);

const openCustomer = useCallback((customer: any) => {

  navigation.navigate(
    "CustomerDetails",
    {
      customerId: customer.id,
    }
  );

},
[navigation]
);

const renderCustomer = useCallback(({ item }: { item: any }) => {
const { status, color } = getCustomerStatus(
  item.expiry_date,
  Number(item.total_due_amount)
);

    return (
      <TouchableOpacity
  activeOpacity={0.92}
        onPress={() => openCustomer(item)}
        style={styles.card}
      >
        
<View style={styles.cardHeader}>

<View style={styles.customerInfo}>

<View style={styles.customerText}>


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
                backgroundColor: color,
              },
            ]}
          >
            <Text style={styles.statusText}>
  {status === "Active"
    ? "🟢 Active"
    : status === "Due"
    ? "🟡 Due"
    : "🔴 Inactive"}
</Text>

          </View>
        </View>

        <View style={styles.divider} />

        <View style={styles.infoBlock}>

  <View style={styles.infoRow}>
    <MaterialCommunityIcons
      name="phone"
      size={16}
      color="#22C55E"
    />
    <Text style={styles.infoText}>
      {item.mobile_number || "-"}
    </Text>
  </View>

  <View style={styles.infoRow}>
    <MaterialCommunityIcons
      name="map-marker"
      size={16}
      color="#F59E0B"
    />
    <Text
      style={styles.infoText}
      numberOfLines={1}
    >
      {item.address || "-"}
    </Text>
  </View>

  <View style={styles.infoRow}>
    <MaterialCommunityIcons
      name="calendar"
      size={16}
      color="#3B82F6"
    />
    <Text style={styles.infoText}>
      {item.expiry_date
        ? formatDate(item.expiry_date)
        : "-"}
    </Text>
  </View>

</View>

        
<View style={styles.bottomRow}>

<View
style={[
styles.planBadge,
{
backgroundColor:
status === "Active"
? "#166534"
: status === "Due"
? "#B45309"
: "#7F1D1D",
},
]}
>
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
    ₹{(Number(item.total_due_amount) || 0).toLocaleString()} Due

  </Text>

</View>

<View style={styles.actionsRow}>

<TouchableOpacity
  style={[
  styles.smallButton,
  { backgroundColor:"#2563EB" }
]}

  onPress={() =>
    item.mobile_number &&
Linking.openURL(
  `tel:${item.mobile_number}`
)

}
>
  <MaterialCommunityIcons
    name="phone"
    size={18}
    color="#FFFFFF"
  />
</TouchableOpacity>

<TouchableOpacity
style={[
  styles.smallButton,
  { backgroundColor:"#22C55E" }
]}
  onPress={() =>
    item.mobile_number &&
Linking.openURL(
  `https://wa.me/91${item.mobile_number}`
)

}
>
  <MaterialCommunityIcons
    name="whatsapp"
    size={18}
    color="#FFFFFF"
  />
</TouchableOpacity>

  <TouchableOpacity
style={[
  styles.smallButton,
  { backgroundColor:"#F59E0B" }
]}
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
    style={[
  styles.smallButton,
  { backgroundColor:"#8B5CF6" }
]}

    onPress={() =>
      navigation.navigate(
  "RenewCustomer",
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
    style={[
  styles.smallButton,
  { backgroundColor:"#EF4444" }
]}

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
}, [
  navigation,
  openCustomer,
]);


  if (loading) {
  return <LoadingOverlay text="Loading Customers..." />;
}

return (
  <SafeAreaView style={styles.container}>

<View style={styles.hero}>

<Text style={styles.title}>
Customers
</Text>

<Text style={styles.subtitle}>
{filteredCustomers.length.toLocaleString()} Registered Customers
</Text>

</View>
      
    
<TextInput
  value={search}
  onChangeText={setSearch}
  placeholder="Search by Name, Customer ID, Mobile or Plan..."
  placeholderTextColor="#94a3b8"
  style={styles.search}
/>


      <FlatList
        data={filteredCustomers}
        keyExtractor={(item) => String(item.id)}


        renderItem={renderCustomer}
keyboardShouldPersistTaps="handled"

showsVerticalScrollIndicator={false}
keyboardDismissMode="on-drag"
initialNumToRender={10}
maxToRenderPerBatch={8}
windowSize={4}
updateCellsBatchingPeriod={30}
removeClippedSubviews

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
  onPress={() => navigation.navigate("AddCustomer")}
>

<MaterialCommunityIcons
name="plus"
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

subtitle:{
  color:"#94A3B8",
  fontSize:14,
  marginTop:4,
  fontWeight:"500",
},


search:{
  backgroundColor:"#1E293B",
  height:50,
  borderRadius:12,
  paddingHorizontal:14,
  color:"#FFFFFF",
  borderWidth:1,
  borderColor:"#334155",
  marginBottom:12,
  fontSize:14,
},


card:{
  backgroundColor:"#172033",
  borderRadius:18,
  padding:16,
  marginBottom:12,

  borderWidth:1,
  borderColor:"#22324A",

  elevation:6,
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
  fontSize:19,
  fontWeight:"800",
},

customerId:{
  color:"#60A5FA",
  fontSize:12,
  marginTop:4,
  fontWeight:"600",
},

statusBadge:{
  borderRadius:20,
  paddingHorizontal:12,
  paddingVertical:6,
  elevation:5,
},


  statusText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 12,
  },

divider: {
  height: 1,
  backgroundColor: "#263449",
  marginVertical: 12,
},

info:{
  color:"#CBD5E1",
  fontSize:13,
  marginBottom:8,
  lineHeight:18,
},

infoBlock:{
  marginTop:6,
},

infoRow:{
  flexDirection:"row",
  alignItems:"center",
  marginBottom:8,
},

infoText:{
  color:"#CBD5E1",
  fontSize:13,
  marginLeft:10,
  flex:1,
},

  bottomRow: {
    marginTop: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

planBadge:{
  borderRadius:20,
  paddingHorizontal:16,
  paddingVertical:8,
  elevation:5,
},

planText:{
  color:"#FFFFFF",
  fontSize:12,
  fontWeight:"700",
},

amount:{
  fontSize:22,
  fontWeight:"900",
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

width:60,
height:60,
borderRadius:30,
  backgroundColor:"#2563EB",

  justifyContent:"center",
  alignItems:"center",

elevation:10,
shadowColor:"#2563EB",
shadowOpacity:0.35,
shadowRadius:10,
},

fabText:{
  color:"#FFFFFF",
  fontSize:28,
  fontWeight:"700",
},


actionsRow:{
  marginTop:10,
  flexDirection:"row",
  justifyContent:"space-between",
},

smallButton:{
  flex:1,
  height:46,
  borderRadius:14,
  marginHorizontal:4,
  justifyContent:"center",
  alignItems:"center",
  elevation:5,
},

cardHeader: {
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: 10,
},
customerInfo: {
  flex: 1,
  paddingRight: 10,
},

customerText: {
  flex: 1,
},


});

