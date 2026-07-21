import React from "react";
import {
  TouchableOpacity,
  View,
  Text,
  StyleSheet,
} from "react-native";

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

<View style={styles.titleRow}>

<View style={{ flex: 1 }}>

<Text style={styles.title}>
{
title.includes("50")
? "50% Payment"
: title.includes("75")
? "75% Payment"
: "Full Payment"
}
</Text>

<Text style={styles.subtitle}>
{
title.includes("Full")
? "Recommended"
: "Partial Payment"
}
</Text>

</View>

<Text style={styles.percentBadge}>
{
title.includes("50")
? "50%"
: title.includes("75")
? "75%"
: "100%"
}
</Text>

</View>


<Text
style={[
styles.amount,
{
color,
},
]}
>
₹{amount.toLocaleString("en-IN")}
</Text>

<View style={styles.divider}/>


<View style={styles.payButton}>

<Text style={styles.payNowText}>
⚡ PAY ₹{amount.toLocaleString("en-IN")} NOW
</Text>

<Text style={styles.paySubText}>
Secure payment via Razorpay
</Text>

</View>


</TouchableOpacity>

  );
}

const styles = StyleSheet.create({

card:{
  backgroundColor:"#0D152B",

  borderRadius:22,

  paddingHorizontal:16,
  paddingVertical:15,

  marginBottom:10,

  borderWidth:1,
  borderColor:"rgba(212,175,55,0.18)",

  overflow:"hidden",
},

header:{
  flexDirection:"row",
  justifyContent:"space-between",
  alignItems:"center",
},

iconCircle:{
  width:42,
  height:42,
  borderRadius:21,

  justifyContent:"center",
  alignItems:"center",

  borderWidth:1,
  borderColor:"rgba(255,255,255,0.10)",
},

icon:{
  fontSize:18,
},

badge:{
  backgroundColor:"#D4AF37",

  paddingHorizontal:10,
  paddingVertical:5,

  borderRadius:20,
},

badgeText:{
  color:"#071126",

  fontSize:10,

  fontWeight:"900",

  letterSpacing:.6,
},

titleRow:{
  flexDirection:"row",
  justifyContent:"space-between",
  alignItems:"flex-start",

  marginTop:14,
},

title:{
  color:"#FFFFFF",

  fontSize:17,

  fontWeight:"900",
},

subtitle:{
  color:"#7D8CB3",

  fontSize:12,

  marginTop:3,
},

percentBadge:{
  backgroundColor:"#1B274A",

  color:"#FFD66E",

  fontSize:11,

  fontWeight:"900",

  paddingHorizontal:10,

  paddingVertical:5,

  borderRadius:14,

  overflow:"hidden",
},

amount:{
  color:"#FFFFFF",

  fontSize:31,

  fontWeight:"900",

  marginTop:12,

  letterSpacing:-0.8,
},

divider:{
  height:1,

  backgroundColor:"rgba(255,255,255,0.07)",

  marginVertical:14,
},

payButton:{
  backgroundColor:"#D4AF37",

  borderRadius:16,

  paddingVertical:12,

  justifyContent:"center",

  alignItems:"center",
},

payNowText:{
  color:"#071126",

  fontSize:15,

  fontWeight:"900",

  letterSpacing:.8,
},

paySubText:{
  color:"#5E4700",

  fontSize:10,

  marginTop:3,

  fontWeight:"700",

  opacity:.9,
},

});

