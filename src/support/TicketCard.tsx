import React, { useState } from "react";

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

import { formatDateTime } from "../services/dateService";

type Props = {
  ticket: any;
  onPress: () => void;
};


export default function TicketCard({
  ticket,
  onPress,
}: Props)

{

  const [expanded, setExpanded] =
    useState(false);

  let color = "#D4AF37";

  if (ticket.status === "Open")
    color = "#EF4444";

  if (ticket.status === "In Progress")
    color = "#F59E0B";

  if (ticket.status === "Resolved")
    color = "#22C55E";

  return (

<TouchableOpacity
style={styles.card}
activeOpacity={0.9}
onPress={onPress}
>

<View style={styles.header}>

<View style={{flex:1}}>

<Text style={styles.subject}>
{ticket.subject}
</Text>

<Text style={styles.issue}>
{ticket.issue_type}
</Text>

</View>

<View
style={[
styles.badge,
{
backgroundColor:color,
},
]}
>

<Text style={styles.badgeText}>
{ticket.status}
</Text>

</View>

</View>

<Text style={styles.date}>
{formatDateTime(ticket.created_at)}
</Text>

{expanded && (

<View>

<View style={styles.divider}/>

<Text style={styles.description}>
{ticket.description}
</Text>

</View>

)}

</TouchableOpacity>

);

}

const styles = StyleSheet.create({

card:{
backgroundColor:"#0F1836",
borderRadius:22,
padding:18,
marginBottom:14,
borderWidth:1,
borderColor:"rgba(255,255,255,.08)",
},

header:{
flexDirection:"row",
alignItems:"center",
},

subject:{
color:"#FFFFFF",
fontWeight:"800",
fontSize:18,
},

issue:{
marginTop:5,
color:"#94A3B8",
},

badge:{
paddingHorizontal:12,
paddingVertical:6,
borderRadius:30,
},

badgeText:{
color:"#FFFFFF",
fontWeight:"800",
fontSize:11,
},

date:{
marginTop:14,
color:"#94A3B8",
},

divider:{
height:1,
backgroundColor:"rgba(255,255,255,.08)",
marginVertical:14,
},

description:{
color:"#FFFFFF",
lineHeight:24,
},

});