import React from "react";
import {
  View,
  Text,
  StyleSheet,
} from "react-native";

import { formatCurrency } from "../utils/currency";

type Props = {
  dueAmount: number;
};

export default function PaymentSummaryCard({
  dueAmount,
}: Props) {

  const status =
    dueAmount === 0
      ? "✅ Account Clear"
      : dueAmount <= 2000
      ? "⚠ Payment Pending"
      : "🚨 Immediate Attention";

  const statusColor =
    dueAmount === 0
      ? "#16C784"
      : dueAmount <= 2000
      ? "#F59E0B"
      : "#EF4444";

  return (

<View style={styles.card}>

<Text style={styles.heading}>
Outstanding Due
</Text>

<Text style={styles.amount}>
{formatCurrency(dueAmount)}
</Text>

<View
style={[
styles.statusBox,
{
backgroundColor:statusColor,
},
]}
>

<Text style={styles.status}>
{status}
</Text>

</View>

<View style={styles.divider}/>

<View style={styles.footer}>

<Text style={styles.footerTitle}>
Powered by
</Text>

<Text style={styles.footerValue}>
Razorpay Secure Payment
</Text>

</View>

</View>

  );

}

const styles=StyleSheet.create({

card:{
backgroundColor:"#0F1836",

borderRadius:30,

padding:24,

marginBottom:20,

borderWidth:2,

borderColor:"rgba(212,175,55,0.25)",

shadowColor:"#D4AF37",

shadowOpacity:.30,

shadowRadius:18,

shadowOffset:{
width:0,
height:8,
},

elevation:12,
},

heading:{
color:"#9AA8D8",

fontSize:14,

textAlign:"center",

letterSpacing:1,
},

amount:{
color:"#D4AF37",

fontSize:44,

fontWeight:"900",

textAlign:"center",

marginTop:14,
},

statusBox:{
alignSelf:"center",

paddingHorizontal:18,

paddingVertical:8,

borderRadius:30,

marginTop:18,
},

status:{
color:"#FFFFFF",

fontWeight:"800",
},

divider:{
height:1,

backgroundColor:"rgba(255,255,255,.08)",

marginVertical:22,
},

footer:{
alignItems:"center",
},

footerTitle:{
color:"#7C8DB8",

fontSize:12,
},

footerValue:{
color:"#FFFFFF",

fontWeight:"700",

marginTop:4,
},

});