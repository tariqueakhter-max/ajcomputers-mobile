import React from "react";

import {
View,
StyleSheet,
} from "react-native";

export default function SkeletonCard(){

return(

<View style={styles.card}>

<View style={styles.line1}/>

<View style={styles.line2}/>

<View style={styles.line3}/>

</View>

);

}

const styles=StyleSheet.create({

card:{

backgroundColor:"#101A3A",

padding:20,

borderRadius:20,

marginBottom:16,

},

line1:{

height:22,

width:"55%",

backgroundColor:"#233255",

borderRadius:8,

},

line2:{

marginTop:18,

height:16,

width:"100%",

backgroundColor:"#233255",

borderRadius:8,

},

line3:{

marginTop:10,

height:16,

width:"70%",

backgroundColor:"#233255",

borderRadius:8,

},

});