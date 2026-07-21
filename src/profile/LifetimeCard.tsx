
import React from "react";
import {
  View,
  Text,
  StyleSheet,
} from "react-native";

type Props = {
  totalPaid: number;
  paymentCount: number;
  memberSince: string;
};

export default function LifetimeCard({
  totalPaid,
  paymentCount,
  memberSince,
}: Props) {

  return (

<View style={styles.card}>

<Text style={styles.heading}>
Account Statistics
</Text>


<View style={styles.statBox}>

<Text style={styles.label}>
Lifetime Paid
</Text>

<Text style={styles.amount}>
₹{totalPaid.toLocaleString("en-IN")}
</Text>

</View>

<View style={styles.row}>

<View style={styles.smallCard}>

<Text style={styles.smallLabel}>
Payments
</Text>

<Text style={styles.smallValue}>
{paymentCount}
</Text>

</View>

<View style={styles.smallCard}>

<Text style={styles.smallLabel}>
Member Since
</Text>

<Text style={styles.smallValue}>
{memberSince}
</Text>

</View>

</View>

</View>

  );

}

const styles = StyleSheet.create({

card:{
backgroundColor:"#0F1836",
borderRadius:24,
padding:22,
marginBottom:18,
borderWidth:1,
borderColor:"#1E2A52",
},

heading:{
color:"#D4AF37",
fontSize:17,
fontWeight:"800",
marginBottom:20,
letterSpacing:0.5,
},


statBox:{
backgroundColor:"#16213E",
borderRadius:18,
paddingVertical:22,
paddingHorizontal:20,
marginBottom:18,
borderWidth:1,
borderColor:"#22325C",
},

label:{
color:"#94A3B8",
fontSize:13,
fontWeight:"600",
},

amount:{
color:"#16C784",
fontSize:36,
fontWeight:"900",
marginTop:10,
},


row:{
flexDirection:"row",
justifyContent:"space-between",
},

smallCard:{
width:"48%",
backgroundColor:"#16213E",
borderRadius:18,
paddingVertical:18,
paddingHorizontal:16,
borderWidth:1,
borderColor:"#22325C",
},


smallLabel:{
color:"#94A3B8",
fontSize:12,
fontWeight:"600",
},


smallValue:{
color:"#FFFFFF",
fontWeight:"800",
fontSize:20,
marginTop:8,
},


});