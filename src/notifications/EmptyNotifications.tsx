import React from "react";
import {
View,
Text,
StyleSheet,
} from "react-native";

import { COLORS } from "../constants/colors";

export default function EmptyNotifications(){

return(

<View style={styles.container}>

<Text style={styles.icon}>
🔔
</Text>

<Text style={styles.title}>
No Notifications
</Text>

<Text style={styles.subtitle}>
You're all caught up.
We'll notify you when something important happens.
</Text>

</View>

);

}

const styles=StyleSheet.create({

container:{
paddingVertical:80,
alignItems:"center",
},

icon:{
fontSize:70,
},

title:{
marginTop:20,
fontSize:24,
fontWeight:"900",
color:COLORS.white,
},

subtitle:{
marginTop:12,
textAlign:"center",
color:COLORS.gray,
lineHeight:22,
paddingHorizontal:30,
},

});