import React from "react";

import {
TouchableOpacity,
Text,
StyleSheet,
View,
} from "react-native";

import { COLORS } from "../constants/colors";

type Props={

icon:string;

title:string;

onPress:()=>void;

};

export default function SettingsItem({

icon,

title,

onPress,

}:Props){

return(

<TouchableOpacity
style={styles.item}
onPress={onPress}
>

<View>

<Text style={styles.text}>

{icon}   {title}

</Text>

</View>

<Text style={styles.arrow}>
›
</Text>

</TouchableOpacity>

);

}

const styles=StyleSheet.create({

item:{
backgroundColor:COLORS.card,
padding:18,
borderRadius:18,
marginBottom:14,
flexDirection:"row",
justifyContent:"space-between",
alignItems:"center",
},

text:{
fontSize:17,
fontWeight:"700",
color:COLORS.white,
},

arrow:{
fontSize:24,
color:COLORS.gold,
},

});