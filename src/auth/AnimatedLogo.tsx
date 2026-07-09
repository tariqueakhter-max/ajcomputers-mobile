import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
} from "react-native";

export default function AnimatedLogo() {

  return (

<View style={styles.container}>

<Image
source={require("../assets/images/logo.png")}
style={styles.logo}
/>

<Text style={styles.brand}>
AJCOMPUTERS
</Text>

<Text style={styles.subtitle}>
Cable & Broadband Services
</Text>

</View>

  );

}

const styles = StyleSheet.create({

container:{
alignItems:"center",
marginBottom:40,
},

logo:{
width:110,
height:110,
marginBottom:18,
},

brand:{
fontSize:34,
fontWeight:"900",
color:"#D4AF37",
letterSpacing:1,
},

subtitle:{
color:"#94A3B8",
marginTop:10,
fontSize:15,
},

});