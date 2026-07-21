import React from "react";

import {
  View,
  TouchableOpacity,
  Text,
  StyleSheet,
} from "react-native";

type Props = {
  selected: "all" | "unread" | "read";
  onChange: (value: "all" | "unread" | "read") => void;
};

export default function NotificationFilter({
  selected,
  onChange,
}: Props) {
  return (
    <View style={styles.container}>

      <Chip
        label="All"
        active={selected === "all"}
        onPress={() => onChange("all")}
      />

      <Chip
        label="Unread"
        active={selected === "unread"}
        onPress={() => onChange("unread")}
      />

      <Chip
        label="Read"
        active={selected === "read"}
        onPress={() => onChange("read")}
      />

    </View>
  );
}

function Chip({
  label,
  active,
  onPress,
}: any) {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      style={[
        styles.chip,
        active && styles.activeChip,
      ]}
    >
      <Text
        style={[
          styles.text,
          active && styles.activeText,
        ]}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({

  container: {
    flexDirection: "row",
    marginBottom: 20,
    justifyContent: "space-between",
  },

  chip: {
    flex: 1,
    marginHorizontal: 4,
    paddingVertical: 12,
    borderRadius: 14,
    backgroundColor: "#172235",
    borderWidth: 1,
    borderColor: "#31445F",
    alignItems: "center",
  },

  activeChip: {
    backgroundColor: "#D4AF37",
    borderColor: "#D4AF37",
  },

  text: {
    color: "#94A3B8",
    fontWeight: "700",
    fontSize: 14,
  },

  activeText: {
    color: "#071126",
  },

});