import React from "react";

import {
View,
Text,
StyleSheet,
} from "react-native";

import { COLORS } from "../constants/colors";

export default function EmptyState({

icon="📂",

title,

subtitle,

}:any){

return(

<View style={styles.container}>

<Text style={styles.icon}>
{icon}
</Text>

<Text style={styles.title}>
{title}
</Text>

<Text style={styles.subtitle}>
{subtitle}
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

fontSize:64,

},

title:{

marginTop:18,

fontSize:24,

fontWeight:"900",

color:COLORS.white,

},

subtitle:{

marginTop:10,

color:COLORS.gray,

textAlign:"center",

paddingHorizontal:40,

},

});