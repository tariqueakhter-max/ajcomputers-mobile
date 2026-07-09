import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

const SCREEN_WIDTH = Dimensions.get("window").width;

// DashboardSection:
// 16 + 16 outer margin
// 12 + 12 inner padding
// 3 gaps (6px)
const CARD_WIDTH = (SCREEN_WIDTH - 74) / 4;

type Props = {
  title: string;
  value: string;
  subtitle?: string;
  icon: any;
  color: string;
  onPress?: () => void;
};

export default function StatCard({
  title,
  value,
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
  numberOfLines={1}
  adjustsFontSizeToFit
  minimumFontScale={0.55}
  style={[
    styles.value,
    {
      color: color,
    },
  ]}
>

        {value}
      </Text>

      <Text
        numberOfLines={1}
        style={styles.title}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({

  card: {

    width: CARD_WIDTH,

    height: 94,

    backgroundColor: "#172235",

    borderRadius: 12,

    borderWidth: 1,

    borderColor: "#26364D",

    justifyContent: "center",

    alignItems: "center",

    marginHorizontal: 2,

    paddingVertical: 8,
  },

  iconBox: {

    width: 30,

    height: 30,

    borderRadius: 8,

    justifyContent: "center",

    alignItems: "center",

    marginBottom: 6,
  },

  value: {

    color: "#FFFFFF",

    fontSize: 18,

    fontWeight: "900",
  },

  title: {

    marginTop: 3,

    color: "#CBD5E1",

    fontSize: 10,

    textAlign: "center",
  },

});