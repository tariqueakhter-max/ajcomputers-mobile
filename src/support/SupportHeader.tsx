import React from "react";
import {
  View,
  Text,
  StyleSheet,
} from "react-native";

import { COLORS } from "../constants/colors";

export default function SupportHeader(){

return(

<View style={styles.container}>

<Text style={styles.title}>
Help Center
</Text>

<Text style={styles.subtitle}>
We're here to help you anytime.
</Text>

</View>

);

}

const styles=StyleSheet.create({

container:{
marginBottom:24,
},

title:{
fontSize:30,
fontWeight:"900",
color:COLORS.gold,
},

subtitle:{
marginTop:8,
fontSize:15,
color:COLORS.gray,
},

});