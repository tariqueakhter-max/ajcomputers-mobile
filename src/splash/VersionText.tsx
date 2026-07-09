import React from "react";
import {
Text,
StyleSheet,
} from "react-native";

export default function VersionText(){

return(

<Text style={styles.text}>
Version 1.0.0
</Text>

);

}

const styles=StyleSheet.create({

text:{
marginTop:60,
textAlign:"center",
color:"#7C8DB8",
fontSize:12,
},

});