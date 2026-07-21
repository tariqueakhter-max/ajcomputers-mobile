import React from "react";
import {
  View,
  Text,
  StyleSheet,
} from "react-native";


import ActionButton from "../components/ActionButton";

type Props = {
  paymentHealth: number;
  accountColor: string;
  accountStatus: string;
  accountMessage: string;
  dueAmount: number;
  setActiveTab: (tab: string) => void;
};

export default function AccountHealthCard({
  paymentHealth,
  accountColor,
  accountStatus,
  accountMessage,
  dueAmount,
  setActiveTab,
}: Props) {

return (
  <View
    style={[
      styles.accountCard,
      {
        borderColor: accountColor,
      },
    ]}
  >
    <View style={styles.headerRow}>
      <Text style={styles.heading}>
        Account Summary
      </Text>

      <View
        style={[
          styles.statusBadge,
          {
            backgroundColor: accountColor + "20",
          },
        ]}
      >
        <View
          style={[
            styles.statusDot,
            {
              backgroundColor: accountColor,
            },
          ]}
        />

        <Text
          style={[
            styles.accountTitle,
            {
              color: accountColor,
            },
          ]}
        >
          {accountStatus}
        </Text>
      </View>
    </View>

    <Text style={styles.accountMessage}>
      {accountMessage}
    </Text>

    <Text style={styles.dueLabel}>
      Outstanding Balance
    </Text>

    <Text style={styles.dueAmount}>
      ₹{dueAmount.toLocaleString("en-IN")}
    </Text>

    {dueAmount > 0 ? (
      <View style={styles.buttonContainer}>
        <ActionButton
          title="Pay Now"
          onPress={() => setActiveTab("payments")}
        />
      </View>
    ) : (
      <View style={styles.successBox}>
        <Text style={styles.successText}>
          Your account is up to date
        </Text>
      </View>
    )}
  </View>
);
}

const styles = StyleSheet.create({

  accountCard: {
    backgroundColor: "#0F1836",
    borderRadius: 22,
    paddingHorizontal: 20,
    paddingVertical: 18,
    borderWidth: 1.5,
  },

  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  heading: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "800",
  },

  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
  },

  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },

  accountTitle: {
    fontSize: 12,
    fontWeight: "800",
  },

  accountMessage: {
    color: "#B9C5ED",
    fontSize: 14,
    lineHeight: 20,
    marginTop: 14,
  },

  dueLabel: {
    color: "#8FA2D8",
    textAlign: "center",
    marginTop: 22,
    fontSize: 13,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 1,
  },

  dueAmount: {
    color: "#D4AF37",
    fontSize: 34,
    fontWeight: "900",
    textAlign: "center",
    marginTop: 8,
  },

  buttonContainer: {
    marginTop: 20,
  },

  successBox: {
    marginTop: 20,
    backgroundColor: "rgba(22,199,132,0.12)",
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: "center",
  },

  successText: {
    color: "#16C784",
    fontSize: 14,
    fontWeight: "700",
  },

});

