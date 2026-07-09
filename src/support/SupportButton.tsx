import React from "react";
import {
TouchableOpacity,
Text,
StyleSheet,
} from "react-native";

import { COLORS } from "../constants/colors";

type Props={

icon:string;

title:string;

onPress:()=>void;

};

export default function SupportButton({

icon,

title,

onPress,

}:Props){

return(

<TouchableOpacity
style={styles.button}
onPress={onPress}
>

<Text style={styles.text}>

{icon}  {title}

</Text>

</TouchableOpacity>

);

}

const styles=StyleSheet.create({

button:{
backgroundColor:COLORS.card,
padding:18,
borderRadius:18,
marginBottom:14,
},

text:{
fontSize:17,
fontWeight:"700",
color:COLORS.white,
},

});