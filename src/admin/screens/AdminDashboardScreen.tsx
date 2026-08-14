// src/admin/screens/AdminDashboardScreen.tsx


import HeroCard from "../components/dashboard/HeroCard";
import StatCard from "../components/dashboard/StatCard";
import DashboardSection from "../components/dashboard/DashboardSection";
import SectionHeader from "../components/dashboard/SectionHeader";
import QuickActionCard from "../components/dashboard/QuickActionCard";
import CustomerSearchModal from "../components/search/CustomerSearchModal";
import React, { useCallback, useEffect, useState } from "react";
import { SafeAreaView, View, Text, StyleSheet, ScrollView, RefreshControl, TouchableOpacity, } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { getDashboardStats, getLatestPayments, } from "../services/dashboardService";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { subscribeCustomers, subscribePayments, } from "../services/realtimeService";
import { supabase } from "../../lib/supabase";
import { useToast } from "../../context/ToastContext";
import { handleError } from "../../services/errorHandler";



export default function AdminDashboardScreen() {

const navigation = useNavigation<any>();
const { showToast } = useToast();
const [refreshing, setRefreshing] = useState(false);
const [searchVisible, setSearchVisible] = useState(false);
const [recentActivities, setRecentActivities] = useState<any[]>([]);
const [latestPayments, setLatestPayments] = useState<any[]>([]);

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


useEffect(() => {
  loadDashboard();

  const customerChannel = subscribeCustomers(() => {
    loadDashboard();
  });

  const paymentChannel = subscribePayments(() => {
    loadDashboard();
  });

  return () => {
    if (customerChannel) {
      supabase.removeChannel(customerChannel);
    }

    if (paymentChannel) {
      supabase.removeChannel(paymentChannel);
    }
  };
}, [loadDashboard]);

  const loadDashboard = useCallback(async () => {
    try {
      const [data, payments] = await Promise.all([
  getDashboardStats(),
  getLatestPayments(5),
]);

setLatestPayments(payments);

      setStats(data);
    } catch (err) {
      showToast(
        handleError(
          "ADMIN_DASHBOARD",
          err,
          "Unable to load the dashboard."
        ),
        "error"
      );
    }
  }, []);

  async function refresh() {
    setRefreshing(true);
    await loadDashboard();
    setRefreshing(false);
  }

  return (
    <SafeAreaView style={styles.container}>
  <ScrollView
    contentContainerStyle={styles.content}
    showsVerticalScrollIndicator={false}
    refreshControl={
      <RefreshControl
        refreshing={refreshing}
        onRefresh={refresh}
        tintColor="#3b82f6"
      />
    }
  >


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
      subtitle="Expires today"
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
      subtitle="Expires tomorrow"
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
      subtitle="Upcoming expiry"
      icon="calendar-range"
      color="#EAB308"
      onPress={() =>
        navigation.navigate("Customers", {
          filter: "next_3_days",
        })
      }
    />

    <StatCard
      title="Expired"
      value={String(stats.expiredYesterday)}
      subtitle="Expired yesterday"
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
      title="Outstanding Due"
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
      title="Today's Collection"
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
<View
style={{
  flexDirection: "row",
  flexWrap: "wrap",
  justifyContent: "space-between",
  rowGap: 8,
  marginTop: 4,
}}
>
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
  title="Receive"
  icon="cash-fast"
  color="#22C55E"
  onPress={() =>
    navigation.navigate("QuickReceivePayment")
  }
/>

    <QuickActionCard
      title="Announcements"
      icon="bullhorn"
      color="#8B5CF6"
      onPress={() => navigation.navigate("Announcements")}
    />

<QuickActionCard
  title="Renew"
  icon="calendar-refresh"
  color="#2563EB"
  onPress={() =>
    navigation.navigate("QuickRenewCustomer")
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

  {latestPayments.map((payment) => (

<TouchableOpacity
key={payment.id}
style={styles.paymentRow}
activeOpacity={0.8}
onPress={() =>
navigation.navigate("CustomerDetails",{
customerId:payment.customer_id,
})
}
>

<View style={styles.paymentLeft}>

<View style={styles.paymentIcon}>

<MaterialCommunityIcons
name="cash"
size={16}
color="#22C55E"
/>

</View>

<View>

<Text style={styles.paymentName}>
{payment.billing_customers?.customer_name}
</Text>

<Text style={styles.paymentTime}>
{new Date(payment.payment_date).toLocaleString("en-IN",{
day:"2-digit",
month:"short",
hour:"2-digit",
minute:"2-digit",
})}
</Text>

</View>

</View>

<Text style={styles.paymentAmount}>
₹{payment.amount}
</Text>

</TouchableOpacity>
))}

</DashboardSection>


</ScrollView>

<CustomerSearchModal
  visible={searchVisible}
  onClose={() => setSearchVisible(false)}
  navigation={navigation}
/>

</SafeAreaView>
  );

}
        

// Part 2/2
// Append below Part 1

const styles = StyleSheet.create({

kpiContainer: {
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  marginTop: 4,
},


container: {
  flex: 1,
  backgroundColor: "#08111F",
},



content: {
  paddingTop: 8,
  paddingBottom: 24,
},

kpiRow:{

  flexDirection:"row",

  justifyContent:"space-between",

  alignItems:"flex-start",

  flexWrap:"nowrap",

},

paymentRow:{
backgroundColor:"#18263B",

borderRadius:10,

paddingHorizontal:12,

paddingVertical:10,

marginBottom:6,

flexDirection:"row",

justifyContent:"space-between",

alignItems:"center",
},

paymentLeft:{
flexDirection:"row",
alignItems:"center",
flex:1,
},

paymentIcon:{
width:30,
height:30,
borderRadius:8,

backgroundColor:"#22C55E20",

justifyContent:"center",

alignItems:"center",

marginRight:10,
},

paymentName:{
color:"#FFF",

fontSize:13,

fontWeight:"700",
},

paymentTime:{
color:"#94A3B8",

fontSize:11,

marginTop:2,
},

paymentAmount:{
color:"#22C55E",

fontSize:15,

fontWeight:"800",
},


});