import React from "react";

import {

Text,

StyleSheet,

} from "react-native";

import { APP } from "../config/app";

export default function AppVersion(){

return(

<Text style={styles.text}>

Version {APP.VERSION}

</Text>

);

}

const styles=

StyleSheet.create({

text:{

textAlign:"center",

color:"#94A3B8",

marginTop:30,

marginBottom:20,

},

});