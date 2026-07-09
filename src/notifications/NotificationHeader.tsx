import React from "react";
import {
  View,
  Text,
  StyleSheet,
} from "react-native";

import { COLORS } from "../constants/colors";

type Props = {
  unread: number;
};

export default function NotificationHeader({
  unread,
}: Props) {

return(

<View style={styles.container}>

<Text style={styles.title}>
Notifications
</Text>

<View style={styles.badge}>

<Text style={styles.badgeText}>
{unread}
</Text>

</View>

</View>

);

}

const styles=StyleSheet.create({

container:{
flexDirection:"row",
justifyContent:"space-between",
alignItems:"center",
marginBottom:22,
},

title:{
fontSize:28,
fontWeight:"900",
color:COLORS.gold,
},

badge:{
backgroundColor:COLORS.danger,
minWidth:30,
height:30,
borderRadius:15,
justifyContent:"center",
alignItems:"center",
paddingHorizontal:8,
},

badgeText:{
color:"#FFF",
fontWeight:"900",
},

});