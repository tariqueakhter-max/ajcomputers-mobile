import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { MaterialCommunityIcons } from "@expo/vector-icons";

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

  const dueAmount = customerData.total_due_amount ?? 0;

return (
  <LinearGradient
    colors={["#071426", "#0E2E5C", "#174E93"]}
    start={{ x: 0, y: 0 }}
    end={{ x: 1, y: 1 }}
    style={styles.hero}
  >
    <View style={styles.header}>
      <View style={{ flex: 1 }}>
        <Text style={styles.greeting}>
          {greeting}
        </Text>

        <Text
          numberOfLines={1}
          style={styles.customerName}
        >
          {customerData.customer_name}
        </Text>

        <Text style={styles.company}>
          Premium Broadband
        </Text>
      </View>

      <View
        style={[
          styles.statusBadge,
          {
            backgroundColor: active
              ? "rgba(46,212,122,0.18)"
              : "rgba(255,107,107,0.18)",
          },
        ]}
      >
        <View
          style={[
            styles.statusDot,
            {
              backgroundColor: active
                ? "#2ED47A"
                : "#FF6B6B",
            },
          ]}
        />

        <Text
          style={[
            styles.statusText,
            {
              color: active
                ? "#2ED47A"
                : "#FF6B6B",
            },
          ]}
        >
          {active ? "Connected" : "Suspended"}
        </Text>
      </View>
    </View>

<View style={styles.center}>
  <View style={styles.planChip}>
    <MaterialCommunityIcons
      name="wifi"
      size={16}
      color="#FFD54A"
    />

    <Text style={styles.planChipText}>
      Premium Fiber Plan
    </Text>
  </View>

  <Text style={styles.customerId}>
    Customer ID
  </Text>

  <Text style={styles.customerIdValue}>
    {customerData.customer_id}
  </Text>
</View>


    <View style={styles.footer}>
      <View style={styles.infoChip}>
        <MaterialCommunityIcons
          name="rocket-launch"
          size={16}
          color="#FFD54A"
        />

        <Text style={styles.infoText}>
          {planSpeed}
        </Text>
      </View>

      <View style={styles.infoChip}>
        <MaterialCommunityIcons
          name="calendar-month"
          size={16}
          color="#FFD54A"
        />

        <Text style={styles.infoText}>
          {customerData.plan_validity} Days
        </Text>
      </View>
    </View>
  </LinearGradient>
);

  
}


const styles = StyleSheet.create({
  hero: {
    marginTop: 10,
    borderRadius: 28,
    padding: 20,
    minHeight: 175,
    justifyContent: "space-between",
    overflow: "hidden",

    borderWidth: 1,
    borderColor: "rgba(255,213,74,0.35)",

    shadowColor: "#1E6BFF",
    shadowOpacity: 0.35,
    shadowRadius: 22,
    shadowOffset: {
      width: 0,
      height: 10,
    },

    elevation: 12,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },

  greeting: {
    color: "rgba(255,255,255,0.75)",
    fontSize: 13,
    fontWeight: "600",
  },

  customerName: {
    marginTop: 4,
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "900",
    maxWidth: 220,
  },

  company: {
    marginTop: 4,
    color: "#FFD54A",
    fontSize: 12,
    fontWeight: "600",
  },

  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 18,
  },

  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },

  statusText: {
    fontSize: 11,
    fontWeight: "800",
  },

  center: {
    alignItems: "center",
  },

planChip: {
  alignSelf: "center",
  flexDirection: "row",
  alignItems: "center",
  backgroundColor: "rgba(255,213,74,0.12)",
  borderRadius: 18,
  paddingHorizontal: 12,
  paddingVertical: 6,
},

planChipText: {
  marginLeft: 6,
  color: "#FFD54A",
  fontSize: 12,
  fontWeight: "700",
},

customerId: {
  marginTop: 14,
  color: "rgba(255,255,255,0.60)",
  fontSize: 11,
  letterSpacing: 1,
  textTransform: "uppercase",
},

customerIdValue: {
  marginTop: 4,
  color: "#FFFFFF",
  fontSize: 18,
  fontWeight: "800",
},


  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  infoChip: {
    flexDirection: "row",
    alignItems: "center",

    backgroundColor: "rgba(255,255,255,0.10)",

    paddingHorizontal: 12,
    paddingVertical: 8,

    borderRadius: 18,

    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.10)",
  },

  infoText: {
    marginLeft: 8,
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "700",
  },
});

