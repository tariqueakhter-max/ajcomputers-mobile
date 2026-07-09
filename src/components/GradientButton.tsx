import React from "react";
import {
TouchableOpacity,
Text,
StyleSheet,
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";

type Props={

title:string;

onPress:()=>void;

disabled?:boolean;

};

export default function GradientButton({

title,

onPress,

disabled,

}:Props){

return(

<TouchableOpacity

activeOpacity={0.85}

disabled={disabled}

onPress={onPress}

>

<LinearGradient

colors={[
"#D4AF37",
"#F7D774",
"#B68B16",
]}

start={{
x:0,
y:0,
}}

end={{
x:1,
y:1,
}}

style={styles.button}

>

<Text style={styles.text}>

{title}

</Text>

</LinearGradient>

</TouchableOpacity>

);

}

const styles=StyleSheet.create({

button:{

paddingVertical:18,

borderRadius:20,

alignItems:"center",

},

text:{

fontSize:17,

fontWeight:"900",

color:"#071126",

},

});