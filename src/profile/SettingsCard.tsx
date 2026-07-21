
import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

type Props = {
  onChangePassword: () => void;
  onSupport: () => void;
  onCheckUpdates: () => void;
  onLogout: () => void;
};


export default function SettingsCard({
  onChangePassword,
  onSupport,
  onCheckUpdates,
  onLogout,
}: Props) {


  return (

<View style={styles.card}>

<Text style={styles.heading}>
Account & Settings
</Text>


<TouchableOpacity
style={styles.item}
onPress={onChangePassword}
>

<Text style={styles.icon}>
🔐
</Text>

<View style={styles.textArea}>
<Text style={styles.title}>
Change Password
</Text>

<Text style={styles.subtitle}>
Update your portal password
</Text>
</View>

<Text style={styles.arrow}>›</Text>

</TouchableOpacity>

<TouchableOpacity
style={styles.item}
onPress={onSupport}
>

<Text style={styles.icon}>
📞
</Text>

<View style={styles.textArea}>
<Text style={styles.title}>
Contact Support
</Text>

<Text style={styles.subtitle}>
Need help? Contact AJCOMPUTERS
</Text>
</View>

<Text style={styles.arrow}>›</Text>

</TouchableOpacity>

<TouchableOpacity
style={styles.item}
onPress={onCheckUpdates}
>

<Text style={styles.icon}>
⬆️
</Text>

<View style={styles.textArea}>
<Text style={styles.title}>
Check for Updates
</Text>

<Text style={styles.subtitle}>
Download the latest AJCOMPUTERS app
</Text>
</View>

<Text style={styles.arrow}>›</Text>

</TouchableOpacity>

<TouchableOpacity
style={[
styles.item,
styles.logout,
]}
onPress={onLogout}
>

<Text style={styles.icon}>
🚪
</Text>

<View style={styles.textArea}>
<Text
style={[
styles.title,
{
color:"#EF4444",
},
]}
>
Logout
</Text>

<Text style={styles.subtitle}>
Sign out safely
</Text>
</View>

<Text style={styles.arrow}>›</Text>

</TouchableOpacity>

<View style={styles.footer}>

<Text style={styles.version}>
AJCOMPUTERS Mobile
</Text>

<Text style={styles.build}>
Version 1.0.0
</Text>

</View>

</View>

  );

}

const styles = StyleSheet.create({

card:{
backgroundColor:"#0F1836",
borderRadius:24,
padding:22,
marginBottom:30,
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
flexDirection:"row",
alignItems:"center",
paddingVertical:18,
borderBottomWidth:1,
borderBottomColor:"#1E2A52",
},


logout:{
borderBottomWidth:0,
paddingTop:18,
},


icon:{
fontSize:26,
width:42,
textAlign:"center",
},


textArea:{
flex:1,
},

title:{
color:"#FFFFFF",
fontSize:16,
fontWeight:"800",
},

subtitle:{
color:"#94A3B8",
marginTop:5,
fontSize:13,
},


arrow:{
color:"#D4AF37",
fontSize:22,
fontWeight:"800",
},


footer:{
marginTop:28,
paddingTop:20,
borderTopWidth:1,
borderTopColor:"#1E2A52",
alignItems:"center",
},

version:{
color:"#D4AF37",
fontWeight:"800",
fontSize:15,
},


build:{
color:"#94A3B8",
marginTop:6,
fontSize:13,
},


});