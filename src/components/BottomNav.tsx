import { COLORS } from "../theme";
import React from "react"; 
import { View, TouchableOpacity, Text, StyleSheet, } from "react-native";
import { Ionicons, } from "@expo/vector-icons";

type Props = {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  ticketCount?: number;
  notificationCount?: number;
};


export default function BottomNav({
  activeTab,
  setActiveTab,
  ticketCount = 0,
notificationCount = 0,

}: Props)

{

  return (

<View style={styles.container}>

<Tab
icon="home"
label="Home"
active={activeTab==="home"}
onPress={()=>setActiveTab("home")}
/>

<Tab
icon="card"
label="Payments"
active={activeTab==="payments"}
onPress={()=>setActiveTab("payments")}
/>

<Tab
icon="notifications"
label="Alerts"
active={activeTab==="notifications"}
badge={notificationCount}
onPress={()=>setActiveTab("notifications")}
/>


<Tab
icon="chatbubble-ellipses"
label="Tickets"
active={activeTab==="tickets"}
badge={ticketCount}
onPress={()=>setActiveTab("tickets")}
/>


<Tab
icon="person"
label="Profile"
active={activeTab==="profile"}
onPress={()=>setActiveTab("profile")}
/>

</View>

  );

}

function Tab({
  icon,
  label,
  active,
  badge,
  onPress,
}: any) {

return(

<TouchableOpacity
style={[
  styles.tab,
  active && styles.activeTab,
]}

onPress={onPress}
activeOpacity={0.8}
>

<View>

<Ionicons
name={icon}
size={22}
color={
active
? "#D4AF37"
: "#7F8BB3"
}
/>

{!!badge && badge>0 && (

<View style={styles.badge}>

<Text style={styles.badgeText}>
{badge}
</Text>

</View>

)}

</View>

<Text
style={[
styles.label,
active && styles.activeLabel,
]}
>

{label}

</Text>

</TouchableOpacity>

);

}

const styles=StyleSheet.create({

container:{
position:"absolute",
left:16,
right:16,
bottom:14,

flexDirection:"row",

backgroundColor:COLORS.surface,

borderRadius:24,

paddingVertical:10,

borderWidth:1,

borderColor:"rgba(212,175,55,.18)",

shadowColor:"#000",

shadowOpacity:.22,

shadowRadius:20,

shadowOffset:{
width:0,
height:6,
},

elevation:15,
},

tab:{
flex:1,
alignItems:"center",
},

activeTab:{
  backgroundColor:"rgba(212,175,55,0.12)",
  borderRadius:18,
  paddingVertical:8,
},


label:{
marginTop:2,
fontSize:11,
color:COLORS.gray,
},

activeLabel:{
color:COLORS.gold,
fontWeight:"800",
},

badge:{
position:"absolute",
right:-8,
top:-5,
backgroundColor:"#EF4444",
borderRadius:9,
minWidth:18,
height:18,
justifyContent:"center",
alignItems:"center",
paddingHorizontal:4,
},

badgeText:{
fontSize:10,
fontWeight:"800",
color:"#FFF",
},

});