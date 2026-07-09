import React from "react";
import {
  View,
  Text,
  StyleSheet,
} from "react-native";

import { COLORS } from "../constants/colors";

type Props = {
  title: string;
  subtitle?: string;
};

export default function ScreenHeader({
  title,
  subtitle,
}: Props) {

return(

<View style={styles.container}>

<Text style={styles.title}>
{title}
</Text>

{!!subtitle&&(

<Text style={styles.subtitle}>
{subtitle}
</Text>

)}

</View>

);

}

const styles=StyleSheet.create({

container:{
marginBottom:24,
},

title:{
fontSize:28,
fontWeight:"900",
color:COLORS.gold,
},

subtitle:{
marginTop:6,
fontSize:14,
color:COLORS.gray,
},

});