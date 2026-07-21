import React from "react";
import {
  View,
  Text,
  StyleSheet,
} from "react-native";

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

<View style={styles.topRow}>

<View>

<Text style={styles.label}>
Outstanding Balance
</Text>

<Text style={styles.amount}>
₹{dueAmount.toLocaleString()}
</Text>

</View>

<View style={styles.iconCircle}>
<Text style={styles.icon}>
💳
</Text>
</View>

</View>

<View style={styles.divider} />

<Text style={styles.message}>
Pay now to keep your broadband service active
</Text>

</View>

);



}



const styles = StyleSheet.create({

card:{
backgroundColor:"#0F1836",
borderRadius:24,
padding:22,
marginBottom:22,
borderWidth:1,
borderColor:"#23325A",
},

topRow:{
flexDirection:"row",
justifyContent:"space-between",
alignItems:"center",
},

label:{
color:"#94A3B8",
fontSize:14,
fontWeight:"600",
},

amount:{
color:"#FFFFFF",
fontSize:34,
fontWeight:"900",
marginTop:8,
},

iconCircle:{
width:58,
height:58,
borderRadius:29,
backgroundColor:"#D4AF3720",
justifyContent:"center",
alignItems:"center",
},

icon:{
fontSize:28,
},

divider:{
height:1,
backgroundColor:"#22325C",
marginVertical:18,
},

message:{
color:"#16C784",
fontSize:13,
fontWeight:"600",
},

});