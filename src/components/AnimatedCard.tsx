import React,{
useEffect,
useRef,
} from "react";

import{

Animated,

StyleSheet,

} from "react-native";

export default function AnimatedCard({

children,

delay=0,

}:any){

const opacity=
useRef(
new Animated.Value(0)
).current;

const translate=
useRef(
new Animated.Value(40)
).current;

useEffect(()=>{

Animated.parallel([

Animated.timing(

opacity,

{

toValue:1,

duration:500,

delay,

useNativeDriver:true,

}

),

Animated.timing(

translate,

{

toValue:0,

duration:500,

delay,

useNativeDriver:true,

}

),

]).start();

},[]);

return(

<Animated.View

style={[

styles.card,

{

opacity,

transform:[

{

translateY:translate,

},

],

},

]}

>

{children}

</Animated.View>

);

}

const styles=
StyleSheet.create({

card:{

marginBottom:16,

},

});