// Part 1/2
// src/admin/screens/AnalyticsScreen.tsx

import React, {
  useEffect,
  useState,
  useRef,
} from "react";

import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  StyleSheet,
  RefreshControl,
} from "react-native";

import { getAnalytics } from "../services/adminAnalyticsService";

import {
  subscribeCustomers,
  subscribePayments,
  subscribeTickets,
  subscribeAnnouncements,
  unsubscribeChannel,
} from "../services/realtimeService";

import {
  MaterialCommunityIcons,
} from "@expo/vector-icons";

export default function AnalyticsScreen() {
  const [analytics, setAnalytics] = useState({
    totalCustomers: 0,
    activeCustomers: 0,
    dueCustomers: 0,
    totalRevenue: 0,
    todayRevenue: 0,
    totalDue: 0,
    openTickets: 0,
    closedTickets: 0,
    announcements: 0,
  });

  const [refreshing, setRefreshing] = useState(false);

useEffect(() => {
  loadAnalytics();

  const customerChannel = subscribeCustomers(() => {
    loadAnalytics();
  });

  const paymentChannel = subscribePayments(() => {
    loadAnalytics();
  });

  const ticketChannel = subscribeTickets(() => {
    loadAnalytics();
  });

  const announcementChannel = subscribeAnnouncements(() => {
    loadAnalytics();
  });

  return () => {
    unsubscribeChannel(customerChannel);
    unsubscribeChannel(paymentChannel);
    unsubscribeChannel(ticketChannel);
    unsubscribeChannel(announcementChannel);
  };
}, []);

const loadingAnalytics = useRef(false);

async function loadAnalytics() {

if (loadingAnalytics.current) return;

loadingAnalytics.current = true;

    try {
      const data = await getAnalytics();
      setAnalytics(data);
    } catch (e) {
      console.error(e);

    } finally {
      loadingAnalytics.current = false;


    }
  }

  async function refresh() {
    setRefreshing(true);
    await loadAnalytics();
    setRefreshing(false);
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={refresh}
            tintColor="#3b82f6"
          />
        }
      >
        <Text style={styles.title}>
  Business Analytics
</Text>

<Text style={styles.subtitle}>
  Live Business Performance Dashboard
</Text>

<View style={styles.heroCard}>

  <Text style={styles.heroTitle}>
    Total Revenue
  </Text>

  <Text style={styles.heroValue}>
    ₹{analytics.totalRevenue.toLocaleString()}
  </Text>

  <Text style={styles.heroSubtitle}>
    Today's Collection ₹{analytics.todayRevenue.toLocaleString()}
  </Text>

</View>


        <View style={styles.grid}>

          <StatCard
  title="Customers"
  icon="account-group"
            value={analytics.totalCustomers}
            color="#2563eb"
          />

          <StatCard
            title="Active"
 icon="check-circle"
            value={analytics.activeCustomers}
            color="#16a34a"
          />

          <StatCard
            title="Due"
 icon="alert-circle"
            value={analytics.dueCustomers}
            color="#f59e0b"
          />

          <StatCard
            title="Revenue"
 icon="cash"
            value={`₹${analytics.totalRevenue.toLocaleString()}`}
            color="#9333ea"
          />

          <StatCard
            title="Today's Revenue"
 icon="credit-card"
            value={`₹${analytics.todayRevenue.toLocaleString()}`}
            color="#0ea5e9"
          />

          <StatCard
            title="Outstanding"
 icon="cash-remove"
            value={`₹${analytics.totalDue.toLocaleString()}`}
            color="#ef4444"
          />

          <StatCard
            title="Open Tickets"
 icon="ticket-confirmation"
            value={analytics.openTickets}
            color="#f97316"
          />

          <StatCard
            title="Closed Tickets"
 icon="check-decagram"
            value={analytics.closedTickets}
            color="#22c55e"
          />

          <StatCard
            title="Announcements"
 icon="bullhorn"
            value={analytics.announcements}
            color="#6366f1"
          />

        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

type StatCardProps = {
  title: string;
  value: string | number;
  color: string;
  icon: React.ComponentProps<typeof MaterialCommunityIcons>["name"];
};

function StatCard({
  title,
  value,
  color,
  icon,
}: StatCardProps) {
  
return (

    <View
      style={[
        styles.card,
        {
          backgroundColor: color,
        },
      ]}
    >
      <MaterialCommunityIcons
  name={icon}
  size={18}
  color="#FFFFFF"
/>

<Text
  style={styles.cardTitle}
>

        {title}
      </Text>

      <Text style={styles.cardValue}>
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({

subtitle:{
  color:"#94A3B8",
  marginTop:4,
  marginBottom:18,
},

heroCard:{
  backgroundColor:"#172554",
  borderRadius:18,
  padding:22,
  marginBottom:18,
  borderWidth:1,
  borderColor:"#2563EB",
},

heroTitle:{
  color:"#CBD5E1",
  fontSize:15,
},

heroValue:{
  color:"#22C55E",
  fontSize:34,
  fontWeight:"800",
  marginTop:8,
},

heroSubtitle:{
  color:"#94A3B8",
  marginTop:6,
},

  container: {
    flex: 1,
    backgroundColor: "#0f172a",
    padding: 16,
  },

title: {
  color: "#fff",
  fontSize: 28,
  fontWeight: "800",
},


grid: {
  flexDirection: "row",
  flexWrap: "wrap",
  justifyContent: "space-between",
  rowGap: 10,
},

card: {
  width: "23.5%",
  borderRadius: 16,
  padding: 12,
  marginBottom: 8,
  shadowColor: "#000",
  shadowOpacity: 0.30,
  shadowRadius: 10,
  shadowOffset: {
    width: 0,
    height: 5,
  },
  elevation: 8,
},

  cardTitle: {
    color: "#E2E8F0",
    fontSize: 10,
    marginBottom: 10,
    fontWeight: "600",
  },

  cardValue: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "800",
  },
});