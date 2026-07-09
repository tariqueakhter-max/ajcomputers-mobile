import React from "react";

import {
View,
Text,
StyleSheet,
} from "react-native";

export default function NetworkBanner({

online=true,

}:any){

if(online)return null;

return(

<View style={styles.banner}>

<Text style={styles.text}>

⚠ No Internet Connection

</Text>

</View>

);

}

const styles=StyleSheet.create({

banner:{

backgroundColor:"#DC2626",

padding:10,

alignItems:"center",

},

text:{

color:"#FFF",

fontWeight:"800",

},

});