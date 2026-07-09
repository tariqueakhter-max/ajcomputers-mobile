import React from "react";
import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function AboutScreen() {

  return (

    <SafeAreaView style={styles.container}>

      <View style={styles.card}>

        <Text style={styles.title}>
          AJCOMPUTERS
        </Text>

        <Text style={styles.version}>
          Version 1.0.0
        </Text>

        <Text style={styles.text}>
          Cable & Broadband Services
        </Text>

        <Text style={styles.text}>
          Broadband • IPTV • OTT • IP Telephony
        </Text>

        <Text style={styles.footer}>
          © 2017–2026 AJCOMPUTERS
        </Text>

      </View>

    </SafeAreaView>

  );

}

const styles = StyleSheet.create({

container:{
flex:1,
backgroundColor:"#0F172A",
padding:16,
justifyContent:"center",
},

card:{
backgroundColor:"#1E293B",
borderRadius:18,
padding:24,
alignItems:"center",
},

title:{
color:"#FFF",
fontSize:26,
fontWeight:"700",
},

version:{
color:"#38BDF8",
marginTop:6,
marginBottom:20,
fontSize:16,
},

text:{
color:"#CBD5E1",
fontSize:15,
marginBottom:8,
textAlign:"center",
},

footer:{
marginTop:24,
color:"#94A3B8",
fontSize:13,
},

});