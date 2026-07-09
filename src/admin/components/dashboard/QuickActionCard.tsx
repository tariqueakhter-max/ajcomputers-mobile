import React from "react";
import {
  TouchableOpacity,
  Text,
  View,
  StyleSheet,
  Dimensions,
} from "react-native";

import { MaterialCommunityIcons } from "@expo/vector-icons";

const SCREEN_WIDTH = Dimensions.get("window").width;

// Same width calculation as StatCard
const CARD_WIDTH = (SCREEN_WIDTH - 74) / 4;

type Props = {
  title: string;
  icon: any;
  color: string;
  onPress: () => void;
};

export default function QuickActionCard({
  title,
  icon,
  color,
  onPress,
}: Props) {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      style={styles.card}
      onPress={onPress}
    >
      <View
        style={[
          styles.iconBox,
          {
            backgroundColor: color + "18",
          },
        ]}
      >
        <MaterialCommunityIcons
          name={icon}
          size={18}
          color={color}
        />
      </View>

      <Text
        numberOfLines={2}
        style={styles.title}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({

  card: {

elevation: 2,

shadowColor: "#000",

shadowOpacity: 0.15,

shadowRadius: 4,

    width: CARD_WIDTH,

    height: 72,

    backgroundColor: "#172235",

    borderRadius: 12,

    borderWidth: 1,

    borderColor: "#31445F",

    justifyContent: "center",

    alignItems: "center",

    marginBottom: 4,
  },

  iconBox: {

    width: 30,

    height: 30,

    borderRadius: 8,

    justifyContent: "center",

    alignItems: "center",

    marginBottom: 6,
  },

  title: {

    color: "#FFFFFF",

    fontSize: 8,

    fontWeight: "600",

    textAlign: "center",

    paddingHorizontal: 2,
  },

});