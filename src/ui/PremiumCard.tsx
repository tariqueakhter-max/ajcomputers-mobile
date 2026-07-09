import React from "react";
import {
  View,
  StyleSheet,
} from "react-native";

import { COLORS } from "../constants/colors";
import { RADIUS } from "../constants/radius";

export default function PremiumCard({
  children,
  style,
}: any) {
  return (
    <View
      style={[
        styles.card,
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({

card:{
backgroundColor:COLORS.card,

borderRadius:RADIUS.lg,

padding:20,

marginBottom:18,

borderWidth:1,

borderColor:"rgba(255,255,255,.08)",

shadowColor:"#000",

shadowOpacity:.25,

shadowRadius:12,

shadowOffset:{
width:0,
height:6,
},

elevation:10,
},

});