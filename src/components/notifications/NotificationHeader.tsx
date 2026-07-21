import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

type Props = {
  unreadCount: number;
};

export default function NotificationHeader({
  unreadCount,
}: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <MaterialCommunityIcons
          name="bell-badge"
          size={34}
          color="#D4AF37"
        />
      </View>

      <View style={styles.textContainer}>
        <Text style={styles.title}>
          Notification Center
        </Text>

        <Text style={styles.subtitle}>
          {unreadCount === 0
            ? "You're all caught up"
            : `${unreadCount} unread notification${unreadCount > 1 ? "s" : ""}`}
        </Text>
      </View>

      {unreadCount > 0 && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>
            {unreadCount}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#172235",
    borderRadius: 22,
    padding: 18,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#31445F",
  },

  iconContainer: {
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: "rgba(212,175,55,0.12)",
    justifyContent: "center",
    alignItems: "center",
  },

  textContainer: {
    flex: 1,
    marginLeft: 16,
  },

  title: {
    color: "#FFFFFF",
    fontSize: 21,
    fontWeight: "800",
  },

  subtitle: {
    color: "#94A3B8",
    marginTop: 6,
    fontSize: 14,
  },

  badge: {
    backgroundColor: "#EF4444",
    minWidth: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 8,
  },

  badgeText: {
    color: "#FFF",
    fontWeight: "800",
    fontSize: 14,
  },
});