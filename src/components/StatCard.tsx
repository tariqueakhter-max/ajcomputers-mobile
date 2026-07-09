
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

export default function StatCard({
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
  backgroundColor: "#0F1836",
  borderRadius: 20,
  padding: 14,
  borderWidth: 1,
  borderColor: "#1F2B52",
},

title: {
  color: "#8FA2D8",
  fontSize: 11,
  fontWeight: "500",
},

  value: {
  color: "#FFFFFF",
  fontSize: 20,
  fontWeight: "700",
  marginTop: 6,
},

});