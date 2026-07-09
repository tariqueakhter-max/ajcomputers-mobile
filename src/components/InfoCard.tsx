
import React from "react";
import {
  View,
  Text,
  StyleSheet,
} from "react-native";

type Props = {
  title: string;
  value: string | number;
};

export default function InfoCard({
  title,
  value,
}: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>
        {title}
      </Text>

      <Text style={styles.value}>
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: "#101A3A",
    borderRadius: 24,
    padding: 18,
    borderWidth: 1,
    borderColor: "#1E2B52",
  },

  title: {
    color: "#8D99C0",
    fontSize: 13,
    marginBottom: 10,
  },

  value: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "800",
  },
});