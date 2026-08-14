import React from "react";
import {
  View,
  Text,
  StyleSheet,
} from "react-native";

import { formatCurrency } from "../utils/currency";

type Props = {
  customerData: any;
  active: boolean;
  planSpeed: string;
};

export default function HeroCard({
  customerData,
  active,
  planSpeed,
}: Props) {
  const hour = new Date().getHours();

  const greeting =
    hour < 12
      ? "☀️ Good Morning"
      : hour < 17
      ? "🌤 Good Afternoon"
      : "🌙 Good Evening";

  return (
    <View style={styles.hero}>
      <Text style={styles.greeting}>{greeting}</Text>

      <Text style={styles.welcome}>Welcome Back 👋</Text>

      <Text
        style={styles.customerName}
        numberOfLines={1}
      >
        {customerData.customer_name}
      </Text>

      <Text style={styles.company}>
        Thank you for choosing AJCOMPUTERS
      </Text>

      <Text style={styles.customerId}>
        Customer ID • {customerData.customer_id}
      </Text>

      <View style={styles.divider} />

      <View style={styles.cardsRow}>
        <View style={styles.card}>
          <Text style={styles.cardIcon}>📶</Text>
          <Text style={styles.cardTitle}>Connection</Text>
          <Text
            style={[
              styles.cardValue,
              {
                color: active
                  ? "#00D26A"
                  : "#FF4D4F",
              },
            ]}
          >
            {active ? "Online" : "Offline"}
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardIcon}>🚀</Text>
          <Text style={styles.cardTitle}>Speed</Text>
          <Text style={styles.cardValue}>
            {planSpeed}
          </Text>
        </View>
      </View>

      <View style={styles.cardsRow}>
        <View style={styles.card}>
          <Text style={styles.cardIcon}>📅</Text>
          <Text style={styles.cardTitle}>Validity</Text>
          <Text style={styles.cardValue}>
            {customerData.plan_validity} Days
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardIcon}>💰</Text>
          <Text style={styles.cardTitle}>Outstanding</Text>
          <Text style={styles.cardValue}>
            {formatCurrency(customerData.total_due_amount ?? 0)}
          </Text>
        </View>
      </View>

      <View style={styles.bottomRow}>
        <View style={styles.speedBadge}>
          <Text style={styles.speedBadgeText}>
            ⚡ {planSpeed}
          </Text>
        </View>

        <View
          style={[
            styles.statusBadge,
            {
              backgroundColor: active
                ? "#00C76A"
                : "#FF4D4F",
            },
          ]}
        >
          <Text style={styles.statusText}>
            {active ? "ACTIVE" : "EXPIRED"}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
hero: {
  marginTop: 10,
  borderRadius: 26,
  padding: 18,
  backgroundColor: "#0D1633",
  borderWidth: 1.5,
  borderColor: "rgba(212,175,55,0.35)",
  shadowColor: "#D4AF37",
  shadowOpacity: 0.25,
  shadowRadius: 18,
  shadowOffset: {
    width: 0,
    height: 10,
  },
  elevation: 10,
},

  greeting: {
    color: "#9FAFE8",
    fontSize: 13,
    fontWeight: "600",
  },

  welcome: {
    marginTop: 8,
    color: "#D4AF37",
    fontSize: 13,
    fontWeight: "700",
    letterSpacing: 1,
    textTransform: "uppercase",
  },

customerName: {
  marginTop: 8,
  color: "#FFFFFF",
  fontSize: 20,
  fontWeight: "800",
},

company: {
  marginTop: 4,
  color: "#D4AF37",
  fontSize: 13,
},


customerId: {
  marginTop: 4,
  color: "#A8B5E5",
  fontSize: 12,
},

divider: {
  height: 1,
  backgroundColor: "rgba(212,175,55,0.20)",
  marginVertical: 14,
},


cardsRow: {
  flexDirection: "row",
  justifyContent: "space-between",
  marginBottom: 10,
},


card: {
  width: "48%",
  backgroundColor: "rgba(255,255,255,0.06)",
  borderRadius: 16,
  paddingVertical: 12,
  paddingHorizontal: 10,
  borderWidth: 1,
  borderColor: "rgba(212,175,55,0.18)",
  alignItems: "center",
},


cardIcon: {
  fontSize: 18,
  marginBottom: 5,
},


cardTitle: {
  color: "#AAB6E8",
  fontSize: 11,
  marginBottom: 4,
},

cardValue: {
  color: "#FFFFFF",
  fontSize: 13,
  fontWeight: "700",
  textAlign: "center",
},


bottomRow: {
  marginTop: 6,
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
},


speedBadge: {
  backgroundColor: "rgba(212,175,55,0.16)",
  borderWidth: 1,
  borderColor: "rgba(212,175,55,0.25)",
  paddingHorizontal: 12,
  paddingVertical: 6,
  borderRadius: 30,
},

speedBadgeText: {
  color: "#D4AF37",
  fontSize: 11,
  fontWeight: "700",
},


statusBadge: {
  paddingHorizontal: 14,
  paddingVertical: 6,
  borderRadius: 30,
  minWidth: 82,
},


statusText: {
  color: "#FFFFFF",
  textAlign: "center",
  fontWeight: "700",
  fontSize: 10,
  letterSpacing: 0.8,
},

});