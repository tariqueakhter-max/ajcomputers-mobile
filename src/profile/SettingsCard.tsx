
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
  onLogout: () => void;
};

export default function SettingsCard({
  onChangePassword,
  onSupport,
  onLogout,
}: Props) {

  return (

<View style={styles.card}>

<Text style={styles.heading}>
⚙ Settings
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
padding:20,
marginBottom:30,
},

heading:{
color:"#D4AF37",
fontSize:18,
fontWeight:"800",
marginBottom:18,
},

item:{
flexDirection:"row",
alignItems:"center",
paddingVertical:16,
borderBottomWidth:1,
borderBottomColor:"rgba(255,255,255,.06)",
},

logout:{
borderBottomWidth:0,
},

icon:{
fontSize:24,
width:40,
},

textArea:{
flex:1,
},

title:{
color:"#FFFFFF",
fontSize:16,
fontWeight:"700",
},

subtitle:{
color:"#94A3B8",
marginTop:4,
fontSize:12,
},

arrow:{
color:"#D4AF37",
fontSize:24,
fontWeight:"700",
},

footer:{
marginTop:24,
alignItems:"center",
},

version:{
color:"#D4AF37",
fontWeight:"800",
},

build:{
color:"#94A3B8",
marginTop:6,
fontSize:12,
},

});