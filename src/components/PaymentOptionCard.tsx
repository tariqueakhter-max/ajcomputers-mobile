import React from "react";
import {
  TouchableOpacity,
  View,
  Text,
  StyleSheet,
} from "react-native";

import { formatCurrency } from "../utils/currency";

type Props = {
  title: string;
  amount: number;
  color: string;
  onPress: () => void;
};

export default function PaymentOptionCard({
  title,
  amount,
  color,
  onPress,
}: Props) {

  const icon =
    title.includes("50")
      ? "💳"
      : title.includes("75")
      ? "⚡"
      : "⭐";

  const badge =
    title.includes("Full")
      ? "BEST VALUE"
      : "";

  return (

<TouchableOpacity
style={styles.card}
activeOpacity={0.85}
onPress={onPress}
>

<View style={styles.header}>

<View
style={[
styles.iconCircle,
{
backgroundColor:color,
},
]}
>

<Text style={styles.icon}>
{icon}
</Text>

</View>

{!!badge && (

<View style={styles.badge}>

<Text style={styles.badgeText}>
{badge}
</Text>

</View>

)}

</View>

<Text style={styles.title}>
{title}
</Text>

<Text
style={[
styles.amount,
{
color,
},
]}
>
{formatCurrency(amount)}
</Text>

<Text style={styles.tapText}>
Tap to Pay
</Text>

</TouchableOpacity>

  );
}

const styles = StyleSheet.create({

card:{
backgroundColor:"#0F1836",

borderRadius:24,

padding:20,

marginBottom:16,

borderWidth:1,

borderColor:"rgba(255,255,255,0.08)",

shadowColor:"#000",

shadowOpacity:.35,

shadowRadius:10,

shadowOffset:{
width:0,
height:5,
},

elevation:8,
},

header:{
flexDirection:"row",

justifyContent:"space-between",

alignItems:"center",
},

iconCircle:{
width:44,

height:44,

borderRadius:22,

justifyContent:"center",

alignItems:"center",
},

icon:{
fontSize:20,
},

badge:{
backgroundColor:"#D4AF37",

paddingHorizontal:10,

paddingVertical:4,

borderRadius:20,
},

badgeText:{
color:"#071126",

fontSize:10,

fontWeight:"800",
},

title:{
color:"#FFFFFF",

fontSize:18,

fontWeight:"800",

marginTop:16,
},

amount:{
fontSize:32,

fontWeight:"900",

marginTop:10,
},

tapText:{
color:"#94A3B8",

fontSize:12,

marginTop:10,
},

});