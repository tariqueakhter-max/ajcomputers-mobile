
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
👤 Customer Information
</Text>

<View style={styles.item}>
<Text style={styles.label}>
📞 Mobile Number
</Text>

<Text style={styles.value}>
{customer.mobile_number}
</Text>
</View>

<View style={styles.item}>
<Text style={styles.label}>
🏠 Address
</Text>

<Text style={styles.value}>
{customer.address}
</Text>
</View>

<View style={styles.item}>
<Text style={styles.label}>
📡 ISP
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
padding:20,
marginBottom:18,
},

heading:{
color:"#D4AF37",
fontSize:18,
fontWeight:"800",
marginBottom:18,
},

item:{
marginBottom:18,
},

label:{
color:"#94A3B8",
fontSize:12,
},

value:{
color:"#FFFFFF",
fontSize:15,
fontWeight:"700",
marginTop:6,
},

row:{
flexDirection:"row",
justifyContent:"space-between",
},

dateCard:{
width:"48%",
backgroundColor:"#16213E",
padding:16,
borderRadius:16,
},

date:{
color:"#16C784",
fontWeight:"800",
fontSize:16,
marginTop:8,
},

});