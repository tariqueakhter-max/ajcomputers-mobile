import React from "react";

import {
View,
Text,
StyleSheet,
} from "react-native";

import { COLORS } from "../constants/colors";

export default function AboutCard(){

return(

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

</View>

);

}

const styles=StyleSheet.create({

card:{
marginTop:30,
padding:22,
borderRadius:22,
backgroundColor:COLORS.card,
alignItems:"center",
},

title:{
fontSize:24,
fontWeight:"900",
color:COLORS.gold,
},

version:{
marginTop:8,
color:COLORS.gray,
},

text:{
marginTop:12,
color:COLORS.white,
},

});