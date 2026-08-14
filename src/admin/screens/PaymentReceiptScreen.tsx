import React from "react";

import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import {
  useRoute,
} from "@react-navigation/native";

import { formatCurrency } from "../../utils/currency";

export default function PaymentReceiptScreen(){

const route =
  useRoute<any>();

const {
payment,
}=route.params;

return(

<SafeAreaView style={styles.container}>

<View style={styles.card}>

<Text style={styles.title}>
Payment Receipt
</Text>

<DetailRow
label="Amount"
value={formatCurrency(payment.amount)}
/>

<DetailRow
label="Payment Mode"
value={payment.payment_mode}
/>

<DetailRow
label="Payment Date"
value={String(payment.payment_date)
.split("T")[0]}
/>

<DetailRow
label="Transaction ID"
value={
payment.transaction_id
|| "-"
}
/>

<DetailRow
label="Status"
value={
payment.status
|| "SUCCESS"
}
/>

</View>

</SafeAreaView>

);

}

function DetailRow({
label,
value,
}:any){

return(

<View style={styles.row}>

<Text style={styles.label}>
{label}
</Text>

<Text style={styles.value}>
{value}
</Text>

</View>

);

}

const styles=StyleSheet.create({

container:{
flex:1,
backgroundColor:"#0F172A",
padding:20,
},

card:{
backgroundColor:"#1E293B",
borderRadius:20,
padding:20,
},

title:{
color:"#FFFFFF",
fontSize:28,
fontWeight:"800",
marginBottom:20,
},

row:{
flexDirection:"row",
justifyContent:"space-between",
paddingVertical:14,
borderBottomWidth:1,
borderBottomColor:"#334155",
},

label:{
color:"#94A3B8",
fontWeight:"600",
},

value:{
color:"#FFFFFF",
fontWeight:"700",
maxWidth:"60%",
textAlign:"right",
},

});