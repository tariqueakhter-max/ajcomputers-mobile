import React from "react";

import {

Modal,

View,

ActivityIndicator,

Text,

StyleSheet,

} from "react-native";

export default function PaymentProcessingOverlay({

visible,

}:any){

return(

<Modal

visible={visible}

transparent

animationType="fade"

>

<View style={styles.overlay}>

<ActivityIndicator

size="large"

color="#D4AF37"

/>

<Text style={styles.text}>

Processing Payment...

</Text>

</View>

</Modal>

);

}

const styles=StyleSheet.create({

overlay:{

flex:1,

justifyContent:"center",

alignItems:"center",

backgroundColor:"rgba(0,0,0,.65)",

},

text:{

marginTop:20,

fontSize:18,

fontWeight:"800",

color:"#FFF",

},

});