import React from "react";
import {
  View,
  Image,
  Text,
  StyleSheet,
} from "react-native";

export default function AnimatedLogo() {
  return (
    <View style={styles.container}>
      <Image
        source={require("../assets/images/logo.png")}
        style={styles.logo}
        resizeMode="contain"
      />

      <Text style={styles.brand}>
        AJCOMPUTERS
      </Text>

      <Text style={styles.subtitle}>
        Cable & Broadband Services
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
  },

  logo: {
    width: 140,
    height: 140,
  },

  brand: {
    marginTop: 20,
    fontSize: 34,
    fontWeight: "900",
    color: "#D4AF37",
    letterSpacing: 1,
  },

  subtitle: {
    marginTop: 8,
    fontSize: 15,
    color: "#94A3B8",
  },
});