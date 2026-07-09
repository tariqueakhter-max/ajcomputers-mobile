import React from "react";
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  View,
} from "react-native";

import { COLORS } from "../constants/colors";

type Props = {
  icon: string;
  title: string;
  active: boolean;
  badge?: number;
  onPress: () => void;
};

export default function NavButton({
  icon,
  title,
  active,
  badge,
  onPress,
}: Props) {

  return (

<TouchableOpacity
style={styles.container}
onPress={onPress}
activeOpacity={0.8}
>

<View>

<Text
style={[
styles.icon,
active && styles.activeIcon,
]}
>

{icon}

</Text>

{!!badge && badge > 0 && (

<View style={styles.badge}>

<Text style={styles.badgeText}>
{badge}
</Text>

</View>

)}

</View>

<Text
style={[
styles.title,
active && styles.activeTitle,
]}
>

{title}

</Text>

</TouchableOpacity>

  );

}

const styles = StyleSheet.create({

container:{
flex:1,
alignItems:"center",
},

icon:{
fontSize:24,
color:"#94A3B8",
},

activeIcon:{
color:"#D4AF37",
},

title:{
marginTop:4,
fontSize:11,
color:"#94A3B8",
},

activeTitle:{
color:"#D4AF37",
fontWeight:"700",
},

badge:{
position:"absolute",
right:-8,
top:-4,
backgroundColor:"#EF4444",
borderRadius:10,
minWidth:18,
height:18,
justifyContent:"center",
alignItems:"center",
paddingHorizontal:4,
},

badgeText:{
fontSize:10,
color:"#FFF",
fontWeight:"800",
},

});