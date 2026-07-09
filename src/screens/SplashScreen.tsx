import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
} from "react-native";

export default function SplashScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        <Text style={styles.logo}>
          AJCOMPUTERS
        </Text>

        <Text style={styles.tagline}>
          Cable & Broadband Services
        </Text>
      </View>

      <ActivityIndicator
        size="large"
        color="#D4AF37"
      />

      <Text style={styles.loading}>
        Loading...
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#050D23",
    justifyContent: "center",
    alignItems: "center",
  },

  logoContainer: {
    alignItems: "center",
    marginBottom: 50,
  },

  logo: {
    color: "#D4AF37",
    fontSize: 34,
    fontWeight: "900",
    letterSpacing: 2,
  },

  tagline: {
    color: "#AAB4D6",
    marginTop: 12,
    fontSize: 15,
  },

  loading: {
    color: "#AAB4D6",
    marginTop: 20,
    fontSize: 14,
  },
});