
import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
} from "react-native";

type Props = {
  customer: any;
  active: boolean;
};

export default function ProfileHeader({
  customer,
  active,
}: Props) {
  return (
    
<View style={styles.card}>

  <View style={styles.avatar}>
    <Image
      source={require("../assets/images/logo.png")}
      style={styles.logo}
      resizeMode="contain"
    />
  </View>

  <Text style={styles.name}>
    {customer.customer_name}
  </Text>

  <Text style={styles.id}>
    Customer ID • {customer.customer_id}
  </Text>

  <View
    style={[
      styles.statusBadge,
      {
        backgroundColor: active
          ? "#16A34A"
          : "#DC2626",
      },
    ]}
  >
    <Text style={styles.statusText}>
      {active
        ? "ACTIVE CONNECTION"
        : "SERVICE EXPIRED"}
    </Text>
  </View>

</View>



  );
}

const styles = StyleSheet.create({

card:{
backgroundColor:"#0F1836",
borderRadius:28,
paddingVertical:30,
paddingHorizontal:24,
alignItems:"center",
marginBottom:18,
borderWidth:1,
borderColor:"#1E2A52",
},


avatar:{
width:100,
height:100,
borderRadius:50,
backgroundColor:"#16213E",
justifyContent:"center",
alignItems:"center",
borderWidth:2,
borderColor:"#D4AF37",
},


logo:{
width:62,
height:62,
},


name:{
color:"#FFFFFF",
fontSize:26,
fontWeight:"900",
marginTop:18,
letterSpacing:0.5,
},

id:{
color:"#94A3B8",
marginTop:8,
fontSize:14,
},

statusBadge:{
marginTop:18,
paddingHorizontal:18,
paddingVertical:8,
borderRadius:999,
},

statusText:{
color:"#FFFFFF",
fontWeight:"700",
fontSize:12,
letterSpacing:1,
},



});