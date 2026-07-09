import React from "react";

import {
  View,
  Text,
  StyleSheet,
} from "react-native";

import {
  Ionicons,
} from "@expo/vector-icons";

export default function DetailRow({
  title,
  value,
}: any) {
  function getIcon() {
    switch (title) {
      case "Customer ID":
        return "person-outline";

      case "Mobile":
        return "call-outline";

      case "ISP":
        return "wifi-outline";

      case "Plan":
        return "cube-outline";

      case "Amount":
        return "logo-usd";

      case "Validity":
        return "shield-checkmark-outline";

      case "Renewal Date":
        return "calendar-outline";

      case "Expiry Date":
        return "time-outline";

      default:
        return "ellipse-outline";
    }
  }

  return (
    <View style={styles.row}>
      <View style={styles.left}>
        <View style={styles.iconCircle}>
          <Ionicons
            name={getIcon()}
            size={14}
            color="#D4AF37"
          />
        </View>

        <Text style={styles.title}>
          {title}
        </Text>
      </View>

      <Text style={styles.value}>
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent:
      "space-between",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor:
      "rgba(255,255,255,0.08)",
  },

  left: {
    flexDirection: "row",
    alignItems: "center",
  },

  iconCircle: {
  width: 34,
  height: 34,
  borderRadius: 17,
    backgroundColor:
      "rgba(212,175,55,0.08)",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },

title: {
  color: "#AAB4D6",
  fontSize: 12,
},

  value: {
  color: "#FFFFFF",
  fontSize: 13,
  fontWeight: "600",
    maxWidth: "55%",
    textAlign: "right",
  },
});