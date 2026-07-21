import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  StatusBar,
} from "react-native";

type Props = {
  onSelectAdmin: () => void;
  onSelectCustomer: () => void;
};

export default function PortalSelectorScreen({
  onSelectAdmin,
  onSelectCustomer,
}: Props) {
  const fade = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.9)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fade, {
        toValue: 1,
        duration: 700,
        useNativeDriver: true,
      }),
      Animated.spring(scale, {
        toValue: 1,
        friction: 7,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor="#071126"
      />

      <Animated.View
        style={{
          opacity: fade,
          transform: [{ scale }],
          width: "100%",
        }}
      >
        <Text style={styles.logo}>
          AJCOMPUTERS
        </Text>

        <Text style={styles.subtitle}>
          Cable • Broadband • IPTV
        </Text>

        <Text style={styles.title}>
          Choose Your Portal
        </Text>

        <TouchableOpacity
          activeOpacity={0.9}
          style={styles.customerCard}
          onPress={onSelectCustomer}
        >
          <Text style={styles.icon}>👤</Text>

          <View style={{ flex: 1 }}>
            <Text style={styles.cardTitle}>
              Customer Portal
            </Text>

            <Text style={styles.cardSubtitle}>
              View account, bills and support
            </Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.9}
          style={styles.adminCard}
          onPress={onSelectAdmin}
        >
          <Text style={styles.icon}>🛠️</Text>

          <View style={{ flex: 1 }}>
            <Text style={styles.cardTitle}>
              Admin Portal
            </Text>

            <Text style={styles.cardSubtitle}>
              Billing & Network Management
            </Text>
          </View>
        </TouchableOpacity>

        <Text style={styles.footer}>
          AJCOMPUTERS Mobile
        </Text>

        <Text style={styles.version}>
          Version 2.0
        </Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#071126",
    justifyContent: "center",
    alignItems: "center",
    padding: 22,
  },

  logo: {
    color: "#D4AF37",
    fontSize: 34,
    fontWeight: "800",
    textAlign: "center",
    letterSpacing: 1,
  },

  subtitle: {
    color: "#8B949E",
    fontSize: 15,
    textAlign: "center",
    marginTop: 6,
  },

  title: {
    color: "#FFF",
    fontSize: 23,
    fontWeight: "700",
    textAlign: "center",
    marginTop: 55,
    marginBottom: 35,
  },

  customerCard: {
    backgroundColor: "#13233E",
    borderRadius: 18,
    padding: 22,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 18,
    borderWidth: 1,
    borderColor: "#1D4ED8",
  },

  adminCard: {
    backgroundColor: "#13233E",
    borderRadius: 18,
    padding: 22,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#D4AF37",
  },

  icon: {
    fontSize: 34,
    marginRight: 18,
  },

  cardTitle: {
    color: "#FFF",
    fontSize: 20,
    fontWeight: "700",
  },

  cardSubtitle: {
    color: "#A1A1AA",
    marginTop: 6,
    fontSize: 14,
  },

  footer: {
    color: "#D4AF37",
    textAlign: "center",
    marginTop: 60,
    fontWeight: "700",
  },

  version: {
    color: "#6B7280",
    textAlign: "center",
    marginTop: 5,
  },
});

