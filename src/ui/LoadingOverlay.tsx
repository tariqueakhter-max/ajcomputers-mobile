import React from "react";

import {
View,
ActivityIndicator,
Text,
StyleSheet,
} from "react-native";

import { COLORS } from "../constants/colors";

export default function LoadingOverlay({

visible,

text="Loading..."

}:any){

if(!visible) return null;

return(

<View style={styles.overlay}>

<ActivityIndicator
size="large"
color={COLORS.gold}
/>

<Text style={styles.text}>
{text}
</Text>

</View>

);

}

const styles=StyleSheet.create({

overlay:{
position:"absolute",
top:0,
left:0,
right:0,
bottom:0,
backgroundColor:"rgba(7,17,38,.75)",
justifyContent:"center",
alignItems:"center",
zIndex:999,
},

text:{
marginTop:16,
color:"#FFF",
fontSize:16,
fontWeight:"700",
},

});