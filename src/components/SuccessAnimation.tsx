import React, { useEffect, useRef } from "react";
import {
View,
Text,
Animated,
StyleSheet,
} from "react-native";

import { COLORS } from "../constants/colors";

export default function SuccessAnimation({

visible,

title="Success",

message="Operation Completed"

}:any){

const scale=useRef(
new Animated.Value(0)
).current;

useEffect(()=>{

if(visible){

Animated.spring(
scale,
{
toValue:1,
useNativeDriver:true,
}
).start();

}else{

scale.setValue(0);

}

},[visible]);

if(!visible)return null;

return(

<View style={styles.overlay}>

<Animated.View
style={[
styles.card,
{
transform:[
{
scale,
},
],
},
]}
>

<Text style={styles.icon}>
✅
</Text>

<Text style={styles.title}>
{title}
</Text>

<Text style={styles.message}>
{message}
</Text>

</Animated.View>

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
backgroundColor:"rgba(0,0,0,.45)",
justifyContent:"center",
alignItems:"center",
zIndex:999,
},

card:{
width:280,
padding:30,
borderRadius:24,
backgroundColor:"#0F1836",
alignItems:"center",
},

icon:{
fontSize:70,
},

title:{
marginTop:16,
fontSize:24,
fontWeight:"900",
color:COLORS.gold,
},

message:{
marginTop:10,
color:"#FFF",
textAlign:"center",
},

});