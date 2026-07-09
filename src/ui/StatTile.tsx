import React from "react";
import {
  Text,
  StyleSheet,
} from "react-native";

import { COLORS } from "../constants/colors";

export default function SectionTitle({
  title,
}: any){

return(

<Text style={styles.title}>
{title}
</Text>

);

}

const styles=StyleSheet.create({

title:{
color:COLORS.gold,
fontSize:20,
fontWeight:"900",
marginBottom:16,
},

});