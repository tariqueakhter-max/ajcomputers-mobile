import React from "react";
import {
  View,
  Text,
  StyleSheet,
} from "react-native";

import { COLORS } from "../constants/colors";

export default function SettingsHeader(){

return(

<View style={styles.container}>

<Text style={styles.title}>
Settings
</Text>

<Text style={styles.subtitle}>
Customize your app experience
</Text>

</View>

);

}

const styles=StyleSheet.create({

container:{
marginBottom:25,
},

title:{
fontSize:30,
fontWeight:"900",
color:COLORS.gold,
},

subtitle:{
marginTop:6,
color:COLORS.gray,
fontSize:15,
},

});