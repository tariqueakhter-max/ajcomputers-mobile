import React from "react";
import {
  TouchableOpacity,
  View,
  Text,
  StyleSheet,
} from "react-native";

import {
  formatDate,
  formatTime,
} from "../services/dateService";
import { COLORS } from "../theme";
import { Payment } from "../types/Payment";

import { formatCurrency } from "../utils/currency";

type Props = {
  payment: Payment & {
    payment_date?: string;
    razorpay_payment_id?: string;
  };
  onPress: () => void;
};

export default function PaymentHistoryCard({
  payment,
  onPress,
}: Props) {

  return (

    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.85}
      onPress={onPress}
    >

      <View style={styles.header}>

        <View>

          <Text style={styles.success}>
            🟢 SUCCESS
          </Text>

          <Text style={styles.amount}>
            {formatCurrency(payment.amount)}
          </Text>

        </View>

        <View style={styles.sourceBox}>

          <Text style={styles.source}>
            CUSTOMER APP
          </Text>

        </View>

      </View>

      <Text style={styles.date}>
        📅 {formatDate(payment.payment_date || payment.created_at)}
      </Text>

      <Text style={styles.time}>
        🕒 {formatTime(payment.created_at)}
      </Text>

      <View style={styles.divider} />

      <Text style={styles.label}>
        Transaction ID
      </Text>

      <Text
        style={styles.transaction}
        numberOfLines={1}
      >
        {payment.razorpay_payment_id || "N/A"}
      </Text>

    </TouchableOpacity>

  );

}

const styles = StyleSheet.create({

  card:{
    backgroundColor:COLORS.surface,
    borderRadius:22,
    padding:18,
    marginBottom:14,
    borderWidth:1,
    borderColor:"rgba(255,255,255,.08)",
  },

  header:{
    flexDirection:"row",
    justifyContent:"space-between",
    alignItems:"center",
  },

  success:{
    color:COLORS.success,
    fontWeight:"800",
    fontSize:12,
  },

  amount:{
    color:COLORS.gold,
    fontSize:28,
    fontWeight:"900",
    marginTop:8,
  },

  sourceBox:{
    backgroundColor:COLORS.card,
    paddingHorizontal:10,
    paddingVertical:6,
    borderRadius:20,
  },

  source:{
    color:COLORS.white,
    fontSize:11,
    fontWeight:"700",
  },

  date:{
    color:COLORS.white,
    marginTop:16,
  },

  time:{
    color:COLORS.gray,
    marginTop:6,
  },

  divider:{
    height:1,
    backgroundColor:"rgba(255,255,255,.08)",
    marginVertical:16,
  },

  label:{
    color:"#7C8DB8",
    fontSize:11,
  },

  transaction:{
    color:COLORS.white,
    fontWeight:"700",
    marginTop:6,
  },

});