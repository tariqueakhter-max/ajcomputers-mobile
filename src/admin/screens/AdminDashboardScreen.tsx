// src/admin/screens/AdminDashboardScreen.tsx


import LoadingOverlay from "../../ui/LoadingOverlay";
import HeroCard from "../components/dashboard/HeroCard";
import StatCard from "../components/dashboard/StatCard";
import DashboardSection from "../components/dashboard/DashboardSection";
import SectionHeader from "../components/dashboard/SectionHeader";
import QuickActionCard from "../components/dashboard/QuickActionCard";
import GlobalSearchPanel from "../components/dashboard/GlobalSearchPanel";
import React, { useCallback, useEffect, useState } from "react";
import { View, Text, StyleSheet, ScrollView, RefreshControl, TouchableOpacity, } from "react-native";
import { useNavigation, useFocusEffect, } from "@react-navigation/native";
import { getDashboardStats, getLatestPayments, } from "../services/dashboardService";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { subscribeCustomers, subscribePayments, subscribeRenewals, unsubscribeChannel, } from "../services/realtimeService";
import { formatDateTime, } from "../../utils/dateUtils";
import { SafeAreaView } from "react-native-safe-area-context";

export default function AdminDashboardScreen() {

const navigation = useNavigation<any>();
const [refreshing, setRefreshing] = useState(false);
const [searchVisible, setSearchVisible] = useState(false);
const [latestPayments, setLatestPayments] = useState<any[]>([]);
const [initialLoading, setInitialLoading] = useState(true);

const [stats, setStats] = useState({
  totalCustomers: 0,
  activeCustomers: 0,
  dueCustomers: 0,
  expiredCustomers: 0,
  inactiveCustomers: 0,
  expiringToday: 0,
  expiringTomorrow: 0,
  expiringNext3Days: 0,
  expiredYesterday: 0,
  expiredLast7Days: 0,
  expiredThisMonth: 0,
  expiredLastMonth: 0,
  totalDue: 0,
  totalRevenue: 0,
  todayCollection: 0,
  yesterdayCollection: 0,
  renewedToday: 0,
  renewedYesterday: 0,
  renewedThisMonth: 0,
  renewedLastMonth: 0,
});


  const loadDashboard = useCallback(async (mounted = true) => {

  try {

const [data, payments] = await Promise.all([
  getDashboardStats(),
  getLatestPayments(5),
]);

if (!mounted) return;

setLatestPayments(payments);

setStats(data);

    } catch (err) {

console.error("Dashboard load failed:", err);

} finally {

  if (mounted) {
    setInitialLoading(false);
  }

}


  }, []);


useEffect(() => {
  let mounted = true;

loadDashboard(mounted);


let refreshTimer: ReturnType<typeof setTimeout>;

const refresh = () => {
  clearTimeout(refreshTimer);

  refreshTimer = setTimeout(async () => {
    try {
      await loadDashboard();
    } catch (e) {
      console.error("Dashboard refresh failed:", e);

    }
  }, 300);
};


const customerChannel =
  subscribeCustomers(refresh);

const paymentChannel =
  subscribePayments(refresh);

const renewalChannel =
  subscribeRenewals(refresh);

return () => {

mounted = false;

clearTimeout(refreshTimer);

unsubscribeChannel(customerChannel);
unsubscribeChannel(paymentChannel);
unsubscribeChannel(renewalChannel);


};


}, [loadDashboard]);

useFocusEffect(
  useCallback(() => {
    loadDashboard();
  }, [loadDashboard])
);

if (initialLoading) {
  return (
    <LoadingOverlay
      text="Loading Dashboard..."
    />
  );
}

async function refresh() {

  setRefreshing(true);

  try {

    await loadDashboard();

  } finally {

    setRefreshing(false);

  }

}

  return (
    <SafeAreaView style={styles.container}>

{searchVisible && (
  <View style={styles.searchOverlay}>
    <GlobalSearchPanel
      navigation={navigation}
      onClose={() => setSearchVisible(false)}
    />
  </View>
)}

<ScrollView
    contentContainerStyle={styles.content}
    showsVerticalScrollIndicator={false}
    refreshControl={
      <RefreshControl
        refreshing={refreshing}
        onRefresh={refresh}
        colors={["#D4AF37"]}
tintColor="#D4AF37"
progressBackgroundColor="#07101C"

      />
    }
  >

<View style={styles.welcomeHeader}>

  <Text style={styles.welcomeText}>
    Welcome Back,
  </Text>

  <Text style={styles.companyText}>
    AJCOMPUTERS Network Operations Center
  </Text>

</View>



<HeroCard
  todayCollection={stats.todayCollection}
  totalDue={stats.totalDue}
  totalCustomers={stats.totalCustomers}
  activeCustomers={stats.activeCustomers}
  onSearchPress={() => setSearchVisible(true)}
/>


<DashboardSection>

  <SectionHeader
    title="Customer Overview"
    icon="account-group"
    color="#2563EB"
  />

<View style={styles.kpiContainer}>

    <StatCard
      title="Customers"
      value={String(stats.totalCustomers)}
      subtitle="Total Registered"
      icon="account-group"
      color="#2563EB"
      onPress={() => navigation.navigate("Customers")}
    />

    <StatCard
      title="Active"
      value={String(stats.activeCustomers)}
      subtitle="Connected"
      icon="check-circle"
      color="#22C55E"
      onPress={() =>
        navigation.navigate("Customers", {
          filter: "active",
        })
      }
    />

    <StatCard
      title="Due"
      value={String(stats.dueCustomers)}
      subtitle="Payment Pending"
      icon="cash-remove"
      color="#F59E0B"
      onPress={() =>
        navigation.navigate("Customers", {
          filter: "due",
        })
      }
    />

    <StatCard
      title="Inactive"
      value={String(stats.inactiveCustomers)}
      subtitle="Disconnected"
      icon="close-circle"
      color="#64748B"
      onPress={() =>
        navigation.navigate("Customers", {
          filter: "inactive",
        })
      }
    />

</View>
</DashboardSection>

<DashboardSection>

  <SectionHeader
    title="Expiry Alerts"
    icon="calendar-alert"
    color="#F97316"
  />

<View style={styles.kpiContainer}>
    <StatCard
      title="Today"
      value={String(stats.expiringToday)}
      subtitle="Today"
      icon="calendar-alert"
      color="#EF4444"
      onPress={() =>
        navigation.navigate("Customers", {
          filter: "expiring_today",
        })
      }
    />

    <StatCard
      title="Tomorrow"
      value={String(stats.expiringTomorrow)}
      subtitle="Tomorrow"
      icon="calendar-clock"
      color="#F97316"
      onPress={() =>
        navigation.navigate("Customers", {
          filter: "expiring_tomorrow",
        })
      }
    />

    <StatCard
      title="Next 3 Days"
      value={String(stats.expiringNext3Days)}
      subtitle="Next 3 Days"
      icon="calendar-range"
      color="#EAB308"
      onPress={() =>
        navigation.navigate("Customers", {
          filter: "next_3_days",
        })
      }
    />

    <StatCard
      title="Yesterday"
value={String(stats.expiredYesterday)}
subtitle="Yesterday"
      icon="calendar-remove"
      color="#7C3AED"
      onPress={() =>
        navigation.navigate("Customers", {
          filter: "expired_yesterday",
        })
      }
    />

  </View>
</DashboardSection>

<DashboardSection>

  <SectionHeader
    title="Renewal Overview"
    icon="calendar-check"
    color="#10B981"
  />

  <View style={styles.kpiContainer}>

    <StatCard
      title="Today"
      value={String(stats.renewedToday)}
      icon="calendar-check"
      color="#22C55E"
      onPress={() =>
        navigation.navigate("Customers", {
          filter: "renewed_today",
        })
      }
    />

    <StatCard
      title="Yesterday"
      value={String(stats.renewedYesterday)}
      icon="calendar-clock"
      color="#06B6D4"
      onPress={() =>
        navigation.navigate("Customers", {
          filter: "renewed_yesterday",
        })
      }
    />

    <StatCard
      title="This Month"
      value={String(stats.renewedThisMonth)}
      icon="calendar-month"
      color="#F59E0B"
      onPress={() =>
        navigation.navigate("Customers", {
          filter: "renewed_this_month",
        })
      }
    />

    <StatCard
      title="Last Month"
      value={String(stats.renewedLastMonth)}
      icon="calendar-arrow-left"
      color="#8B5CF6"
      onPress={() =>
        navigation.navigate("Customers", {
          filter: "renewed_last_month",
        })
      }
    />

<StatCard
  title="Last 7 Days"
  value={String(stats.expiredLast7Days)}
  subtitle="Last 7 Days"
  icon="calendar-remove"
  color="#DC2626"
  onPress={() =>
    navigation.navigate("Customers", {
      filter: "expired_last_7_days",
    })
  }
/>

<StatCard
  title="This Month"
  value={String(stats.expiredThisMonth)}
  subtitle="This Month"
  icon="calendar-month"
  color="#9333EA"
  onPress={() =>
    navigation.navigate("Customers", {
      filter: "expired_this_month",
    })
  }
/>

<StatCard
  title="Last Month"
  value={String(stats.expiredLastMonth)}
  subtitle="Last Month"
  icon="calendar-arrow-left"
  color="#64748B"
  onPress={() =>
    navigation.navigate("Customers", {
      filter: "expired_last_month",
    })
  }
/>

  </View>

</DashboardSection>

<DashboardSection>

  <SectionHeader
    title="Financial Overview"
    icon="cash"
    color="#22C55E"
  />

<View style={styles.kpiContainer}>
    <StatCard
      title="Outstanding"
      value={`₹${stats.totalDue.toLocaleString()}`}
      subtitle="Pending Amount"
      icon="cash-remove"
      color="#EF4444"
      onPress={() =>
        navigation.navigate("Customers", {
          filter: "outstanding",
        })
      }
    />

    <StatCard
      title="Today"
      value={`₹${stats.todayCollection.toLocaleString()}`}
      subtitle="Collected Today"
      icon="cash"
      color="#22C55E"
      onPress={() =>
        navigation.navigate("PaymentsExplorer", {
          filter: "today",
        })
      }
    />

    <StatCard
      title="Yesterday"
      value={`₹${stats.yesterdayCollection.toLocaleString()}`}
      subtitle="Previous Day"
      icon="history"
      color="#F97316"
      onPress={() =>
        navigation.navigate("PaymentsExplorer", {
          filter: "yesterday",
        })
      }
    />

    <StatCard
      title="Revenue"
      value={`₹${stats.totalRevenue.toLocaleString()}`}
      subtitle="Overall Revenue"
      icon="chart-line"
      color="#9333EA"
      onPress={() =>
        navigation.navigate("PaymentsExplorer", {
          filter: "all",
        })
      }
    />

</View>
</DashboardSection>

<DashboardSection>

  <SectionHeader
    title="Quick Actions"
    icon="lightning-bolt"
    color="#3B82F6"
  />

<View style={styles.quickActionsContainer}>

    <QuickActionCard
      title="Customers"
      icon="account-group"
      color="#2563EB"
      onPress={() => navigation.navigate("Customers")}
    />

    <QuickActionCard
      title="New Customer"
      icon="account-plus"
      color="#22C55E"
      onPress={() => navigation.navigate("AddCustomer")}
    />

    <QuickActionCard
      title="Payments"
      icon="cash"
      color="#06B6D4"
      onPress={() => navigation.navigate("PaymentsExplorer")}
    />

<QuickActionCard
  title="Finance"
  icon="cash-multiple"
  color="#16A34A"
  onPress={() =>
    navigation.navigate("FinanceDashboard")
  }
/>

<QuickActionCard
  title="Notifications"
  icon="bell-badge"
  color="#DC2626"
  onPress={() => navigation.navigate("NotificationCenter")}
/>

<QuickActionCard
  title="Announcements"
  icon="bullhorn"
  color="#8B5CF6"
  onPress={() => navigation.navigate("Announcements")}
/>


<QuickActionCard
title="Renewal History"
icon="calendar-clock"
color="#06B6D4"
onPress={() =>
navigation.navigate(
"RenewalHistory"
)
}
/>

<QuickActionCard
      title="Settings"
      icon="cog"
      color="#64748B"
      onPress={() => navigation.navigate("Settings")}
    />

    <QuickActionCard
      title="Refresh"
      icon="refresh"
      color="#10B981"
      onPress={refresh}
    />

  </View>

</DashboardSection>

<DashboardSection>

  <SectionHeader
    title="Latest Payments"
    icon="cash"
    color="#22C55E"
  />

{latestPayments.length === 0 ? (

  <Text style={styles.emptyText}>

    No recent payments
  </Text>

) : (

latestPayments.map((payment: any) => (


    <TouchableOpacity
      key={payment.id}
      style={styles.paymentRow}
      activeOpacity={0.8}
      onPress={() =>
        navigation.navigate("CustomerDetails", {
          customerId: payment.customer_id ?? "",


        })
      }
    >

<View style={styles.paymentContent}>

        <View style={styles.paymentIcon}>
          <MaterialCommunityIcons
            name="cash"
            size={22}
            color="#22C55E"
          />
        </View>

        <View style={styles.paymentTextContainer}>


  <Text
    style={styles.paymentName}
    numberOfLines={1}
    ellipsizeMode="tail"
  >
    {payment.billing_customers?.customer_name ??
"Unknown Customer"}

  </Text>

  <Text style={styles.paymentTime}>
    {formatDateTime(payment.payment_date)}
  </Text>

</View>


      </View>

      <Text style={styles.paymentAmount}>
        +₹{Number(payment.amount ?? 0).toLocaleString()}

      </Text>

    </TouchableOpacity>

  ))

)}


</DashboardSection>


</ScrollView>

</SafeAreaView>
  );

}
        

// Part 2/2
// Append below Part 1

const styles = StyleSheet.create({

kpiContainer:{
  flexDirection:"row",
  flexWrap:"wrap",
  justifyContent:"space-between",
  rowGap:10,
  marginTop:4,
},


container:{
  flex:1,
  backgroundColor:"#07101C",
},


content:{
  paddingTop:16,
  paddingBottom:120,
  rowGap:10,
},

kpiRow:{

  flexDirection:"row",

  justifyContent:"space-between",

  alignItems:"flex-start",

  flexWrap:"nowrap",

},

paymentRow:{
  backgroundColor:"#172033",
  borderRadius:18,
borderWidth:1,
borderColor:"#22324A",
  paddingHorizontal:18,
  paddingVertical:16,
  marginBottom:10,
  borderLeftWidth:5,
  borderLeftColor:"#22C55E",
  shadowColor:"#000",
  shadowOpacity:0.25,
  shadowRadius:8,
  elevation:6,
  flexDirection:"row",
  justifyContent:"space-between",
  alignItems:"center",
},

paymentLeft:{
  flexDirection:"row",
  alignItems:"center",
  flex:1,
  marginRight:16,
},

paymentIcon:{
width:48,
height:48,
borderRadius:21,
backgroundColor:"#22C55E30",
justifyContent:"center",
alignItems:"center",
marginRight:14,
},


paymentName:{
  color:"#FFFFFF",
  fontSize:15,
  fontWeight:"800",
},

paymentTime:{
  color:"#CBD5E1",
  fontSize:12,
  marginTop:5,
},

paymentAmount:{
  color:"#22C55E",
  fontSize:20,
  fontWeight:"900",
  minWidth:100,
  textAlign:"right",
  alignSelf:"flex-start",
},

welcomeHeader:{
  paddingHorizontal:18,
  paddingTop:8,
  marginBottom:16,
},

welcomeText:{
  color:"#FFFFFF",
  fontSize:30,
  fontWeight:"900",
},

companyText:{
  color:"#94A3B8",
  fontSize:15,
  marginTop:4,
},

searchOverlay: {
  position: "absolute",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  zIndex: 999,
  elevation: 999,
  backgroundColor: "rgba(7,16,28,0.75)",
  paddingTop: 90,
},

quickActionsContainer: {
  flexDirection: "row",
  flexWrap: "wrap",
  justifyContent: "space-between",
  rowGap: 8,
  marginTop: 4,
},

paymentContent: {
  flex: 1,
},

paymentTextContainer: {
  flex: 1,
  justifyContent: "center",
},

emptyText: {
  color: "#94A3B8",
  textAlign: "center",
  paddingVertical: 20,
},


});