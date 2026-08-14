
import React from "react";
import {
  View,
  Text,
  StyleSheet,
} from "react-native";

import { formatCurrency } from "../utils/currency";

type Props = {
  planName: string;
  speed: string;
  validity: number;
  planAmount: number;
};

export default function ServiceCard({
  planName,
  speed,
  validity,
  planAmount,
}: Props) {

  return (

<View style={styles.card}>

<Text style={styles.heading}>
📶 Broadband Service
</Text>

<View style={styles.row}>

<View style={styles.box}>
<Text style={styles.label}>
Plan
</Text>

<Text style={styles.value}>
{planName}
</Text>
</View>

<View style={styles.box}>
<Text style={styles.label}>
Speed
</Text>

<Text style={styles.value}>
⚡ {speed}
</Text>
</View>

</View>

<View style={styles.row}>

<View style={styles.box}>
<Text style={styles.label}>
Validity
</Text>

<Text style={styles.value}>
{validity} Days
</Text>
</View>

<View style={styles.box}>
<Text style={styles.label}>
Monthly
</Text>

<Text style={styles.price}>
{formatCurrency(planAmount)}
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

row:{
flexDirection:"row",
justifyContent:"space-between",
marginBottom:14,
},

box:{
width:"48%",
backgroundColor:"#16213E",
padding:14,
borderRadius:16,
},

label:{
color:"#94A3B8",
fontSize:12,
},

value:{
color:"#FFFFFF",
fontWeight:"800",
marginTop:8,
},

price:{
color:"#16C784",
fontWeight:"900",
fontSize:20,
marginTop:8,
},

});