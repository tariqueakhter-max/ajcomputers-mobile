import React from "react";

import {
Animated,
StyleSheet,
Text,
} from "react-native";

import { COLORS } from "../constants/colors";

export default function Toast({

visible,

message,

type,

}:any){

if(!visible)return null;

const background=

type==="success"

?"#16A34A"

:type==="error"

?"#DC2626"

:"#2563EB";

return(

<Animated.View
style={[
styles.container,
{
backgroundColor:background,
},
]}
>

<Text style={styles.text}>
{message}
</Text>

</Animated.View>

);

}

const styles=
StyleSheet.create({

container:{

position:"absolute",

left:20,

right:20,

top:55,

padding:18,

borderRadius:18,

zIndex:9999,

},

text:{

color:"#FFF",

fontSize:15,

fontWeight:"700",

textAlign:"center",

},

});