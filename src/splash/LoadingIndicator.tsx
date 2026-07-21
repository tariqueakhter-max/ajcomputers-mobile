import React from "react";
import {
View,
Text,
StyleSheet,
ActivityIndicator,
} from "react-native";

export default function LoadingIndicator(){

return(

<View style={styles.container}>

<ActivityIndicator
size="large"
color="#D4AF37"
/>

<Text style={styles.text}>
Connecting you to AJCOMPUTERS...
</Text>

</View>

);

}

const styles=StyleSheet.create({

container:{
marginTop:42,
alignItems:"center",
},

text:{
marginTop:18,
color:"#FFFFFF",
fontSize:14,
},

});