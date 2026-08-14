import React, {
  useEffect,
  useState,
} from "react";

import {
  SafeAreaView,
  FlatList,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { getPayments } from "../services/billing/payment";

import { formatCurrency } from "../../utils/currency";

export default function MonthlyReportScreen() {

  const [payments, setPayments] =
    useState<any[]>([]);

  useEffect(() => {
    load();
  }, []);

  async function load() {

    const all =
      await getPayments("all");

    const now = new Date();

    const month =
      now.getMonth();

    const year =
      now.getFullYear();

    setPayments(

      all.filter(payment => {

        const d =
          new Date(payment.payment_date);

        return (
          d.getMonth() === month &&
          d.getFullYear() === year
        );

      })

    );

  }

  const total =
    payments.reduce(
      (sum, p) =>
        sum + Number(p.amount),
      0
    );

  return (

    <SafeAreaView
      style={styles.container}
    >

      <View style={styles.summary}>

        <Text style={styles.amount}>
          {formatCurrency(total)}
        </Text>

        <Text style={styles.title}>
          This Month
        </Text>

      </View>

      <FlatList
        data={payments}
        keyExtractor={i => i.id}
        renderItem={({ item }) => (

          <View style={styles.card}>

            <Text style={styles.customer}>
              {item.billing_customers?.customer_name}
            </Text>

            <Text style={styles.details}>
              {formatCurrency(item.amount)}
            </Text>

          </View>

        )}
      />

    </SafeAreaView>

  );

}

const styles = StyleSheet.create({

container:{
flex:1,
backgroundColor:"#0F172A",
padding:16,
},

summary:{
alignItems:"center",
marginBottom:20,
},

amount:{
color:"#22C55E",
fontSize:34,
fontWeight:"800",
},

title:{
color:"#94A3B8",
},

card:{
backgroundColor:"#1E293B",
padding:16,
borderRadius:14,
marginBottom:10,
},

customer:{
color:"#FFF",
fontWeight:"700",
},

details:{
color:"#94A3B8",
marginTop:4,
},

});