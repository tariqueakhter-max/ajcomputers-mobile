import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

type Props = {
  checked: boolean;
  onToggle: () => void;
};

export default function RememberMe({
  checked,
  onToggle,
}: Props) {

  return (

<View style={styles.container}>

<TouchableOpacity
style={styles.row}
onPress={onToggle}
>

<View
style={[
styles.checkbox,
checked && styles.checked,
]}
>

{checked && (
<Text style={styles.tick}>
✓
</Text>
)}

</View>

<Text style={styles.text}>
Remember Customer ID
</Text>

</TouchableOpacity>

<TouchableOpacity>

<Text style={styles.forgot}>
Forgot Password?
</Text>

</TouchableOpacity>

</View>

  );

}

const styles = StyleSheet.create({

container:{
marginTop:18,
marginBottom:18,
flexDirection:"row",
justifyContent:"space-between",
alignItems:"center",
},

row:{
flexDirection:"row",
alignItems:"center",
},

checkbox:{
width:22,
height:22,
borderRadius:6,
borderWidth:2,
borderColor:"#D4AF37",
justifyContent:"center",
alignItems:"center",
},

checked:{
backgroundColor:"#D4AF37",
},

tick:{
fontWeight:"900",
color:"#071126",
},

text:{
marginLeft:10,
color:"#FFFFFF",
fontSize:13,
},

forgot:{
color:"#D4AF37",
fontWeight:"700",
},

});