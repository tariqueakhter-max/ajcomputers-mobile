
import React from "react";
import {
  View,
  Text,
  StyleSheet,
} from "react-native";

type Props = {
  customer: any;
  renewalDate: string;
  expiryDate: string;
};

export default function CustomerInfoCard({
  customer,
  renewalDate,
  expiryDate,
}: Props) {

  return (

<View style={styles.card}>

<Text style={styles.heading}>
Customer Information
</Text>


<View style={styles.item}>
<Text style={styles.label}>
Mobile Number
</Text>

<Text style={styles.value}>
{customer.mobile_number}
</Text>
</View>

<View style={styles.item}>

<Text style={styles.label}>
Installation Address
</Text>


<Text style={styles.value}>
{customer.address}
</Text>
</View>

<View style={styles.item}>
<Text style={styles.label}>
Service Provider
</Text>


<Text style={styles.value}>
{customer.isp_name}
</Text>
</View>

<View style={styles.row}>

<View style={styles.dateCard}>
<Text style={styles.label}>
Renewal
</Text>

<Text style={styles.date}>
{renewalDate}
</Text>
</View>

<View style={styles.dateCard}>
<Text style={styles.label}>
Expiry
</Text>

<Text style={styles.date}>
{expiryDate}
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


item:{
marginBottom:20,
paddingBottom:16,
borderBottomWidth:1,
borderBottomColor:"#1E2A52",
},


label:{
color:"#94A3B8",
fontSize:12,
fontWeight:"600",
},


value:{
color:"#FFFFFF",
fontSize:16,
fontWeight:"700",
marginTop:8,
},


row:{
flexDirection:"row",
justifyContent:"space-between",
},

dateCard:{
width:"48%",
backgroundColor:"#16213E",
paddingVertical:18,
paddingHorizontal:16,
borderRadius:18,
borderWidth:1,
borderColor:"#22325C",
},


date:{
color:"#16C784",
fontWeight:"900",
fontSize:17,
marginTop:8,
},


});