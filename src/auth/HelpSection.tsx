import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Linking,
} from "react-native";

export default function HelpSection() {

return(

<View style={styles.container}>

<Text style={styles.title}>
Need Help?
</Text>

<TouchableOpacity
style={styles.button}
onPress={()=>
Linking.openURL(
"tel:9007778382"
)
}
>

<Text style={styles.buttonText}>
📞 Call Support
</Text>

</TouchableOpacity>

<TouchableOpacity
style={styles.button}
onPress={()=>
Linking.openURL(
"https://wa.me/919007778382"
)
}
>

<Text style={styles.buttonText}>
💬 WhatsApp Support
</Text>

</TouchableOpacity>

<Text style={styles.version}>
AJCOMPUTERS Mobile v1.0.0
</Text>

</View>

);

}

const styles=StyleSheet.create({

container:{
marginTop:28,
alignItems:"center",
},

title:{
color:"#D4AF37",
fontWeight:"800",
fontSize:16,
marginBottom:18,
},

button:{
backgroundColor:"#101A3A",
width:"100%",
paddingVertical:15,
borderRadius:18,
marginBottom:12,
borderWidth:1,
borderColor:"#1E2B52",
},

buttonText:{
textAlign:"center",
color:"#FFFFFF",
fontWeight:"700",
},

version:{
marginTop:18,
color:"#94A3B8",
fontSize:12,
},

});