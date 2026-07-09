import React from "react";
import {
ScrollView,
TouchableOpacity,
Text,
StyleSheet,
} from "react-native";

import { COLORS } from "../constants/colors";

const FILTERS=[
"All",
"Unread",
"Payments",
"Announcements",
];

type Props={

selected:string;

onSelect:(value:string)=>void;

};

export default function NotificationFilter({

selected,

onSelect,

}:Props){

return(

<ScrollView
horizontal
showsHorizontalScrollIndicator={false}
style={styles.container}
>

{FILTERS.map(filter=>(

<TouchableOpacity
key={filter}
style={[
styles.button,
selected===filter&&styles.active,
]}
onPress={()=>
onSelect(filter)
}
>

<Text
style={[
styles.text,
selected===filter&&styles.activeText,
]}
>

{filter}

</Text>

</TouchableOpacity>

))}

</ScrollView>

);

}

const styles=StyleSheet.create({

container:{
marginBottom:20,
},

button:{
paddingHorizontal:18,
paddingVertical:10,
borderRadius:20,
backgroundColor:COLORS.card,
marginRight:10,
},

active:{
backgroundColor:COLORS.gold,
},

text:{
color:COLORS.white,
fontWeight:"700",
},

activeText:{
color:"#071126",
},

});