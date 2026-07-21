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
    width: 165,
    height: 165,
  },

  brand: {
    marginTop: 14,
    fontSize: 30,
    fontWeight: "900",
    color: "#D4AF37",
    letterSpacing: 2,
  },

  subtitle: {
    marginTop: 6,
    fontSize: 15,
    color: "#94A3B8",
  },
});