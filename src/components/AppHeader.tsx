import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

type Props = {
  title: string;
  onBack: () => void;
};

export default function AppHeader({
  title,
  onBack,
}: Props) {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.backButton}
        onPress={onBack}
        activeOpacity={0.8}
      >
        <Ionicons
          name="arrow-back"
          size={24}
          color="#D4AF37"
        />
      </TouchableOpacity>

      <Text style={styles.title}>
        {title}
      </Text>

      <View style={{ width: 40 }} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 58,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#071126",
    borderBottomWidth: 1,
    borderBottomColor: "rgba(212,175,55,0.15)",
    paddingHorizontal: 16,
    marginBottom: 16,
  },

  backButton: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    flex: 1,
    textAlign: "center",
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "800",
    marginRight: 40,
  },
});