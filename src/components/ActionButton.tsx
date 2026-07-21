
import React from "react";
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  View,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";


type Props = {
  title: string;
  onPress?: () => void;
};

export default function ActionButton({
  title,
  onPress,
}: Props) {
  
return (
  <TouchableOpacity
    style={styles.button}
    onPress={onPress}
    activeOpacity={0.9}
  >
    <LinearGradient
      colors={["#F4D35E", "#D4AF37", "#B8891D"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      style={styles.gradient}
    >
      <View style={styles.innerContent}>
        <Text style={styles.icon}>
          💳
        </Text>

        <Text style={styles.text}>
          {title}
        </Text>
      </View>
    </LinearGradient>
  </TouchableOpacity>
);

}

const styles = StyleSheet.create({

button:{
  borderRadius:20,
  overflow:"hidden",
  elevation:8,
  shadowColor:"#D4AF37",
  shadowOpacity:0.35,
  shadowRadius:12,
  shadowOffset:{
    width:0,
    height:5,
  },
},

gradient:{
  borderRadius:20,
  paddingVertical:14,
  paddingHorizontal:20,
},

innerContent:{
  flexDirection:"row",
  justifyContent:"center",
  alignItems:"center",
},

icon:{
  fontSize:18,
  marginRight:10,
},

text:{
  color:"#071126",
  fontSize:16,
  fontWeight:"800",
  textAlign:"center",
},

});

