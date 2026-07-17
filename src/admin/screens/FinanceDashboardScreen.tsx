import {
  subscribeCustomers,
  subscribePayments,
  unsubscribeChannel,
} from "../services/realtimeService";

import React, { useEffect, useState } from "react";

import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
  RefreshControl,
} from "react-native";

import {
  getFinanceSummary,
} from "../services/financeService";

export default function FinanceDashboardScreen() {
  const [summary, setSummary] = useState<any>(null);

const [loading, setLoading] = useState(true);

const [refreshing, setRefreshing] = useState(false);

useEffect(() => {

  load();

  let refreshTimer: ReturnType<typeof setTimeout>;

  const refresh = () => {

    clearTimeout(refreshTimer);

    refreshTimer = setTimeout(() => {

      load();

    }, 300);

  };

  const customerChannel =
    subscribeCustomers(refresh);

  const paymentChannel =
    subscribePayments(refresh);

  return () => {

    clearTimeout(refreshTimer);

    unsubscribeChannel(customerChannel);

    unsubscribeChannel(paymentChannel);

  };

}, []);

  async function load() {

  try {

    setLoading(true);

    const data =
      await getFinanceSummary();

    const latest =
      data ?? {};

    setSummary(latest);

  } catch (e) {

    console.log(e);

  } finally {

    setLoading(false);

  }

}


  async function onRefresh() {
    setRefreshing(true);
    await load();
    setRefreshing(false);
  }

  if (loading || !summary) {

    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.loading}>
          Loading Finance...
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
  contentContainerStyle={{
    paddingBottom: 30,
  }}

        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
          />
        }
      >
        <Text style={styles.header}>
  Finance & Accounts
</Text>

<Text style={styles.subHeader}>
  AJCOMPUTERS Financial Center
</Text>

<View style={styles.heroCard}>
<View
  style={{
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 18,
  }}
>

  <View>
    <Text
      style={{
        color: "#94A3B8",
        fontSize: 12,
      }}
    >
      Today's Collection
    </Text>

    <Text
      style={{
        color: "#22C55E",
        fontSize: 18,
        fontWeight: "700",
      }}
    >
      ₹{summary.totalCollectedToday.toLocaleString()}
    </Text>
  </View>

  <View>
    <Text
      style={{
        color: "#94A3B8",
        fontSize: 12,
      }}
    >
      Monthly Collection
    </Text>

    <Text
      style={{
        color: "#60A5FA",
        fontSize: 18,
        fontWeight: "700",
      }}
    >
      ₹{summary.totalCollectedThisMonth.toLocaleString()}
    </Text>
  </View>

</View>

  <Text style={styles.heroTitle}>
    Total Business Revenue
  </Text>

  <Text style={styles.heroAmount}>
    ₹{summary.totalRevenue.toLocaleString()}
  </Text>

<Text style={styles.heroSubtitle}>
  Collection Rate: {summary.collectionRate.toFixed(1)}%
</Text>

</View>

<Text
  style={{
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 12,
  }}
>
  Financial KPIs
</Text>

        <View style={styles.grid}>

          <Card
            title="Today's Collection"
            value={`₹${summary.totalCollectedToday.toLocaleString()}`}
            color="#22C55E"
          />

          <Card
            title="Monthly Collection"
            value={`₹${summary.totalCollectedThisMonth.toLocaleString()}`}
            color="#2563EB"
          />

          <Card
  title="Lifetime Revenue"
            value={`₹${summary.totalRevenue.toLocaleString()}`}
            color="#7C3AED"
          />

          <Card
            title="Outstanding Due"
            value={`₹${summary.totalDue.toLocaleString()}`}
            color="#DC2626"
          />

          <Card
            title="Totsl Customers"
            value={summary.customerCount}
            color="#0891B2"
          />

<Card
  title="Collection Rate"
  value={`${summary.collectionRate.toFixed(1)}%`}
  color="#10B981"
/>

          <Card
            title="Customers with Due"
            value={summary.dueCustomerCount}
            color="#F59E0B"
          />

<Card
  title="Average Collection"
  value={`₹${Math.round(summary.averageCollection).toLocaleString()}`}
  color="#06B6D4"
/>

<Card
  title="Today's Average"
  value={
    summary.totalCollectedToday > 0
      ? `₹${Math.round(
          summary.totalCollectedToday /
            Math.max(summary.dueCustomerCount, 1)
        ).toLocaleString()}`
      : "₹0"
  }
  color="#0EA5E9"
/>

        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function Card({
  title,
  value,
  color,
}: any) {
  return (
    <View
      style={[
        styles.card,
        {
          borderLeftColor: color,
        },
      ]}
    >
      <Text
        style={[
          styles.value,
          {
            color,
          },
        ]}
      >
        {value}
      </Text>

      <Text style={styles.title}>
        {title}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({

subHeader: {
  color: "#94A3B8",
  marginBottom: 18,
  marginTop: 4,
},

heroCard: {
  backgroundColor: "#172554",
  borderRadius: 20,
  padding: 24,
  marginBottom: 20,
  borderWidth: 1,
  borderColor: "#2563EB",
  elevation: 8,
},


heroTitle: {
  color: "#CBD5E1",
  fontSize: 15,
},

heroAmount: {
  color: "#22C55E",
  fontSize: 36,
  fontWeight: "800",
  marginTop: 8,
},

heroSubtitle: {
  color: "#94A3B8",
  marginTop: 6,
},

  container: {
    flex: 1,
    backgroundColor: "#0F172A",
    padding: 16,
  },

  loading: {
    color: "#FFF",
    textAlign: "center",
    marginTop: 40,
    fontSize: 18,
  },

  header: {
    color: "#FFF",
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 20,
  },

grid: {
  gap: 14,
  marginTop: 4,
},

  card: {
    backgroundColor: "#1E293B",
    borderRadius: 16,
    borderLeftWidth: 5,
    padding: 18,
  },

value: {
  fontSize: 26,
  fontWeight: "800",
  marginBottom: 4,
},


  title: {
    color: "#94A3B8",
    marginTop: 8,
    fontSize: 15,
  },

});