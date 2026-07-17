import React, { useEffect, useState } from "react";

import {
  SafeAreaView,
  FlatList,
  StyleSheet,
  Text,
  View,
} from "react-native";

import {
  getMonthlyReport,
} from "../services/reportService";

export default function MonthlyReportScreen() {
  const [report, setReport] = useState<any>(null);

  useEffect(() => {
    load();
  }, []);

  async function load() {
    try {
      const data = await getMonthlyReport();
      setReport(data);
    } catch (error) {
      console.error(error);
    }
  }

  if (!report) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.loading}>
          Loading...
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.summary}>
        <Text style={styles.amount}>
          ₹{report.totalCollection.toLocaleString()}
        </Text>

        <Text style={styles.title}>
          This Month
        </Text>

        <Text style={styles.subtitle}>
          {report.paymentCount} Payments
        </Text>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statTitle}>
              Average
            </Text>

            <Text style={styles.statValue}>
              ₹
              {Math.round(
                report.averagePayment
              ).toLocaleString()}
            </Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statTitle}>
              Highest
            </Text>

            <Text style={styles.statValue}>
              ₹
              {report.highestPayment.toLocaleString()}
            </Text>
          </View>
        </View>
      </View>

      <FlatList
        data={report.payments}
        keyExtractor={(item) =>
          item.id.toString()
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.customer}>
              {
                item.billing_customers
                  ?.customer_name
              }
            </Text>

            <Text style={styles.details}>
              ₹{item.amount} •{" "}
              {item.payment_mode}
            </Text>

            <Text style={styles.date}>
              {item.payment_date}
            </Text>
          </View>
        )}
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

  loading: {
    color: "#FFF",
    fontSize: 18,
    textAlign: "center",
    marginTop: 40,
  },

  summary: {
    alignItems: "center",
    marginBottom: 20,
  },

  amount: {
    color: "#22C55E",
    fontSize: 34,
    fontWeight: "800",
  },

  title: {
    color: "#94A3B8",
    fontSize: 16,
    marginTop: 6,
  },

  subtitle: {
    color: "#CBD5E1",
    marginTop: 4,
  },

  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    marginTop: 20,
  },

  statCard: {
    width: "48%",
    backgroundColor: "#1E293B",
    borderRadius: 14,
    padding: 14,
    alignItems: "center",
  },

  statTitle: {
    color: "#94A3B8",
    fontSize: 13,
  },

  statValue: {
    color: "#FFF",
    fontWeight: "700",
    fontSize: 20,
    marginTop: 6,
  },

  card: {
    backgroundColor: "#1E293B",
    padding: 16,
    borderRadius: 14,
    marginBottom: 10,
  },

  customer: {
    color: "#FFF",
    fontWeight: "700",
    fontSize: 16,
  },

  details: {
    color: "#CBD5E1",
    marginTop: 4,
  },

  date: {
    color: "#64748B",
    marginTop: 4,
    fontSize: 12,
  },
});