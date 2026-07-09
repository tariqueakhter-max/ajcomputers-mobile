import React from "react";
import {
View,
Text,
TouchableOpacity,
StyleSheet,
} from "react-native";

import { COLORS } from "../constants/colors";

type Props={

title:string;

message:string;

date:string;

read:boolean;

onPress:()=>void;

};

export default function NotificationCard({

title,

message,

date,

read,

onPress,

}:Props){

return(

<TouchableOpacity
style={[
styles.card,
!read&&styles.unread,
]}
onPress={onPress}
>

<Text style={styles.title}>
{title}
</Text>

<Text style={styles.message}>
{message}
</Text>

<Text style={styles.date}>
{date}
</Text>

</TouchableOpacity>

);

}

const styles=StyleSheet.create({

card:{
backgroundColor:COLORS.card,
padding:18,
borderRadius:18,
marginBottom:14,
},

unread:{
borderLeftWidth:4,
borderLeftColor:COLORS.gold,
},

title:{
fontSize:16,
fontWeight:"800",
color:COLORS.white,
},

message:{
marginTop:8,
color:COLORS.gray,
lineHeight:20,
},

date:{
marginTop:14,
fontSize:12,
color:COLORS.gold,
},

});