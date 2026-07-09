import React from "react";
import {
  View,
  Text,
  StyleSheet,
} from "react-native";

import { COLORS } from "../constants/colors";

type Props = {
  title: string;
  color?: string;
};

export default function StatusBadge({
  title,
  color = COLORS.success,
}: Props) {

return(

<View
style={[
styles.badge,
{
backgroundColor:color,
},
]}
>

<Text style={styles.text}>
{title}
</Text>

</View>

);

}

const styles=StyleSheet.create({

badge:{
alignSelf:"flex-start",
paddingHorizontal:16,
paddingVertical:8,
borderRadius:999,
},

text:{
color:"#FFF",
fontWeight:"800",
fontSize:12,
},

});