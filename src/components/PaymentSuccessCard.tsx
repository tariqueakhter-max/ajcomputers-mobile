import React from "react";

import {
Modal,
View,
Text,
TouchableOpacity,
StyleSheet,
} from "react-native";

import GradientButton from "./GradientButton";

import { formatCurrency } from "../utils/currency";

type Props={

visible:boolean;

amount:number;

onClose:()=>void;

};

export default function PaymentSuccessCard({

visible,

amount,

onClose,

}:Props){

return(

<Modal

visible={visible}

transparent

animationType="fade"

>

<View style={styles.overlay}>

<View style={styles.card}>

<Text style={styles.icon}>
🎉
</Text>

<Text style={styles.title}>
Payment Successful
</Text>

<Text style={styles.amount}>
{formatCurrency(amount)}
</Text>

<Text style={styles.message}>

Thank you for your payment.

</Text>

<GradientButton

title="Continue"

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

fontSize:70,

textAlign:"center",

},

title:{

marginTop:18,

fontSize:26,

fontWeight:"900",

textAlign:"center",

color:"#D4AF37",

},

amount:{

marginTop:16,

fontSize:38,

fontWeight:"900",

textAlign:"center",

color:"#FFFFFF",

},

message:{

marginVertical:24,

textAlign:"center",

color:"#AAB4D6",

},

});