
import React from "react";
import {
  View,
  Text,
  StyleSheet,
} from "react-native";

import { formatCurrency } from "../utils/currency";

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
💰 Account Statistics
</Text>

<View style={styles.statBox}>

<Text style={styles.label}>
Lifetime Paid
</Text>

<Text style={styles.amount}>
{formatCurrency(totalPaid)}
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
padding:20,
marginBottom:18,
},

heading:{
color:"#D4AF37",
fontSize:18,
fontWeight:"800",
marginBottom:18,
},

statBox:{
backgroundColor:"#16213E",
borderRadius:18,
padding:20,
marginBottom:16,
},

label:{
color:"#94A3B8",
fontSize:13,
},

amount:{
color:"#16C784",
fontSize:34,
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
borderRadius:16,
padding:16,
},

smallLabel:{
color:"#94A3B8",
fontSize:12,
},

smallValue:{
color:"#FFFFFF",
fontWeight:"800",
fontSize:18,
marginTop:8,
},

});