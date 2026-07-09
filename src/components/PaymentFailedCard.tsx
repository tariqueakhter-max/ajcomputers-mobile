import React from "react";

import {

Modal,

View,

Text,

StyleSheet,

} from "react-native";

import GradientButton from "./GradientButton";

export default function PaymentFailedCard({

visible,

message,

onClose,

}:any){

return(

<Modal

visible={visible}

transparent

animationType="fade"

>

<View style={styles.overlay}>

<View style={styles.card}>

<Text style={styles.icon}>
❌
</Text>

<Text style={styles.title}>
Payment Failed
</Text>

<Text style={styles.message}>
{message}
</Text>

<GradientButton

title="Close"

onPress={onClose}

/>

</View>

</View>

</Modal>

);

}

const styles=StyleSheet.create({

overlay:{

flex:1,

justifyContent:"center",

alignItems:"center",

backgroundColor:"rgba(0,0,0,.55)",

},

card:{

width:"88%",

backgroundColor:"#0F1836",

borderRadius:28,

padding:28,

},

icon:{

fontSize:64,

textAlign:"center",

},

title:{

marginTop:18,

fontSize:24,

fontWeight:"900",

textAlign:"center",

color:"#DC2626",

},

message:{

marginVertical:22,

textAlign:"center",

color:"#FFFFFF",

},

});