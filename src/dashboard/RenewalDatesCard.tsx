import React from "react";
import {
  View,
  Text,
  StyleSheet,
} from "react-native";

type Props = {
  renewalDate: string;
  expiryDate: string;
  formatDate: (date: string) => string;
};

export default function RenewalDatesCard({
  renewalDate,
  expiryDate,
  formatDate,
}: Props) {


return (

<View style={styles.card}>

<Text style={styles.heading}>
🗓 Renewal & Validity
</Text>

<View style={styles.timeline}>

<View style={styles.item}>

<View style={styles.iconCircle}>
<Text style={styles.icon}>📅</Text>
</View>

<View style={styles.content}>

<Text style={styles.label}>
Renewal Date
</Text>

<Text style={styles.value}>
{formatDate(renewalDate)}
</Text>

</View>

</View>

<View style={styles.divider}/>

<View style={styles.item}>

<View style={styles.iconCircle}>
<Text style={styles.icon}>⏳</Text>
</View>

<View style={styles.content}>

<Text style={styles.label}>
Expiry Date
</Text>

<Text style={styles.value}>
{formatDate(expiryDate)}
</Text>

</View>

</View>

</View>

</View>

);



}


const styles = StyleSheet.create({

card:{
backgroundColor:"#0F1836",
borderRadius:20,
padding:18,
borderWidth:1,
borderColor:"rgba(212,175,55,0.18)",
},

heading:{
color:"#FFFFFF",
fontSize:17,
fontWeight:"800",
marginBottom:18,
},

timeline:{
gap:14,
},

item:{
flexDirection:"row",
alignItems:"center",
},

iconCircle:{
width:42,
height:42,
borderRadius:21,
backgroundColor:"rgba(212,175,55,0.12)",
justifyContent:"center",
alignItems:"center",
marginRight:14,
},

icon:{
fontSize:18,
},

content:{
flex:1,
},

label:{
color:"#9AA8D8",
fontSize:12,
fontWeight:"600",
},

value:{
color:"#FFFFFF",
fontSize:16,
fontWeight:"800",
marginTop:4,
},

divider:{
height:1,
backgroundColor:"rgba(255,255,255,0.08)",
marginLeft:56,
},

});