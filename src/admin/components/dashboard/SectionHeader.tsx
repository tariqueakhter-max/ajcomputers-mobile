import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";

type Props = {
  title: string;
  subtitle?: string;
  icon: any;
  color?: string;
};

export default function SectionHeader({
  title,
  icon,
  color = "#3B82F6",
}: Props) {
  
return (
  <View style={styles.container}>
    <View
      style={[
        styles.iconBox,
        { backgroundColor: color + "18" },
      ]}
    >
      <MaterialCommunityIcons
        name={icon}
        size={16}
        color={color}
      />
    </View>

    <Text style={styles.title}>
      {title}
    </Text>
  </View>
);


}

const styles = StyleSheet.create({

container:{
  flexDirection:"row",
  alignItems:"center",
  marginBottom:10,
},

iconBox:{
  width:34,
  height:34,
  borderRadius:10,
  justifyContent:"center",
  alignItems:"center",
  marginRight:10,
},

title:{
  color:"#FFFFFF",
  fontSize:18,
  fontWeight:"800",
},

});
