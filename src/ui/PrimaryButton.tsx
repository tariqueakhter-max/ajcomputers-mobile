import React from "react";
import {
  TouchableOpacity,
  Text,
  StyleSheet,
} from "react-native";

import { COLORS } from "../constants/colors";
import { RADIUS } from "../constants/radius";

export default function PrimaryButton({
  title,
  onPress,
}: any) {

return(

<TouchableOpacity
style={styles.button}
onPress={onPress}
activeOpacity={0.85}
>

<Text style={styles.text}>
{title}
</Text>

</TouchableOpacity>

);

}

const styles=StyleSheet.create({

button:{
backgroundColor:COLORS.gold,
paddingVertical:16,
borderRadius:RADIUS.md,
},

text:{
textAlign:"center",
color:"#071126",
fontWeight:"900",
fontSize:16,
},

});