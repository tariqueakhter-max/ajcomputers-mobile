import React from "react";
import {
View,
Text,
StyleSheet,
} from "react-native";

import { COLORS } from "../constants/colors";

export default function WorkingHoursCard(){

return(

<View style={styles.card}>

<Text style={styles.title}>
Working Hours
</Text>

<Text style={styles.text}>
Monday - Saturday
</Text>

<Text style={styles.time}>
9:00 AM - 8:00 PM
</Text>

</View>

);

}

const styles=StyleSheet.create({

card:{
backgroundColor:COLORS.card,
borderRadius:20,
padding:20,
marginTop:24,
},

title:{
fontSize:18,
fontWeight:"800",
color:COLORS.gold,
},

text:{
marginTop:12,
color:COLORS.white,
},

time:{
marginTop:6,
fontSize:22,
fontWeight:"800",
color:COLORS.success,
},

});