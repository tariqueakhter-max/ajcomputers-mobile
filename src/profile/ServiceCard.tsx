
import React from "react";
import {
  View,
  Text,
  StyleSheet,
} from "react-native";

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
Current Broadband Plan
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
{speed}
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
₹{planAmount}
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


row:{
flexDirection:"row",
justifyContent:"space-between",
marginBottom:14,
},

box:{
width:"48%",
backgroundColor:"#16213E",
paddingVertical:16,
paddingHorizontal:14,
borderRadius:18,
borderWidth:1,
borderColor:"#22325C",
},


label:{
color:"#94A3B8",
fontSize:12,
fontWeight:"600",
},

value:{
color:"#FFFFFF",
fontWeight:"800",
fontSize:16,
marginTop:8,
},

price:{
color:"#16C784",
fontWeight:"900",
fontSize:22,
marginTop:8,
},


});