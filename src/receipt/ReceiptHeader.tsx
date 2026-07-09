import React from "react";
import {
  View,
  Text,
  StyleSheet,
} from "react-native";

import { COLORS } from "../constants/colors";

export default function ReceiptHeader() {

  return (

    <View style={styles.container}>

      <Text style={styles.title}>
        Payment Receipt
      </Text>

      <Text style={styles.subtitle}>
        Thank you for your payment
      </Text>

    </View>

  );

}

const styles = StyleSheet.create({

  container:{
    alignItems:"center",
    marginBottom:24,
  },

  title:{
    fontSize:28,
    fontWeight:"900",
    color:COLORS.gold,
  },

  subtitle:{
    marginTop:8,
    color:COLORS.gray,
  },

});