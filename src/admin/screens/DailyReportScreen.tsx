import React, {
  useEffect,
  useState,
} from "react";

import {
  SafeAreaView,
  TextInput,
  StyleSheet,
  Text,
  View,
  FlatList,
} from "react-native";

import { getPayments } from "../services/billing/payment";

import { formatCurrency } from "../../utils/currency";


export default function DailyReportScreen() {

const [payments, setPayments] = useState<any[]>([]);
const [search, setSearch] = useState("");

useEffect(() => {
  loadReport();
}, []);

async function loadReport() {
  const data = await getPayments("today");
  setPayments(data);
}

const total = payments.reduce(
  (sum, p) => sum + Number(p.amount),
  0
);

const cashTotal = payments
  .filter(
    p => p.payment_mode === "Cash"
  )
  .reduce(
    (sum, p) => sum + Number(p.amount),
    0
  );

const onlineTotal = payments
  .filter(
    p => p.payment_mode !== "Cash"
  )
  .reduce(
    (sum, p) => sum + Number(p.amount),
    0
  );

  return (

    <SafeAreaView style={styles.container}>

      <View style={styles.summary}>

<Text style={styles.amount}>
{formatCurrency(total)}
</Text>

<Text style={styles.subtitle}>
Today's Collection
</Text>

<Text style={styles.count}>
{payments.length} Payments
</Text>

<View style={styles.row}>

<View style={styles.smallCard}>

<Text style={styles.smallTitle}>
Cash
</Text>

<Text style={styles.smallValue}>
{formatCurrency(cashTotal)}
</Text>

</View>

<View style={styles.smallCard}>

<Text style={styles.smallTitle}>
Online
</Text>

<Text style={styles.smallValue}>
{formatCurrency(onlineTotal)}
</Text>

</View>

</View>


</View>

<TextInput
  style={styles.search}
  placeholder="Search customer..."
  placeholderTextColor="#94A3B8"
  value={search}
  onChangeText={setSearch}
/>

<FlatList
data={
  payments.filter(payment =>
    payment.billing_customers?.customer_name
      ?.toLowerCase()
      .includes(search.toLowerCase())
  )
}
keyExtractor={(item) => item.id}
renderItem={({ item }) => (

<View style={styles.card}>

<Text style={styles.customer}>
{item.billing_customers?.customer_name}
</Text>

<Text style={styles.details}>
{formatCurrency(item.amount)} • {item.payment_mode}
</Text>

</View>

)}
/>

    </SafeAreaView>

  );

}

const styles = StyleSheet.create({

search:{
  backgroundColor:"#1E293B",
  borderRadius:14,
  color:"#FFF",
  paddingHorizontal:14,
  paddingVertical:10,
  marginBottom:14,
  borderWidth:1,
  borderColor:"#334155",
},

row:{
flexDirection:"row",
justifyContent:"space-between",
marginBottom:20,
},

smallCard:{
backgroundColor:"#1E293B",
width:"48%",
padding:14,
borderRadius:14,
alignItems:"center",
},

smallTitle:{
color:"#94A3B8",
fontSize:13,
},

smallValue:{
color:"#FFF",
fontSize:20,
fontWeight:"700",
marginTop:6,
},

container:{
flex:1,
backgroundColor:"#0F172A",
justifyContent:"center",
alignItems:"center",
},

title:{
color:"#FFF",
fontSize:24,
fontWeight:"700",
},

subtitle:{
color:"#94A3B8",
marginTop:10,
fontSize:15,
},

summary:{
alignItems:"center",
marginBottom:24,
},

amount:{
color:"#22C55E",
fontSize:34,
fontWeight:"800",
},

count:{
color:"#94A3B8",
marginTop:6,
},

card:{
backgroundColor:"#1E293B",
padding:16,
borderRadius:14,
marginBottom:10,
},

customer:{
color:"#FFF",
fontSize:16,
fontWeight:"700",
},

details:{
color:"#94A3B8",
marginTop:4,
},

});