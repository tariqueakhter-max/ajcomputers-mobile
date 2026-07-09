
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
        {customer.customer_id}
      </Text>

      <View
        style={[
          styles.status,
          {
            backgroundColor: active
              ? "#16C784"
              : "#EF4444",
          },
        ]}
      >
        <Text style={styles.statusText}>
          {active
            ? "ACTIVE SERVICE"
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
padding:24,
alignItems:"center",
marginBottom:18,
},

avatar:{
width:90,
height:90,
borderRadius:45,
backgroundColor:"#16213E",
justifyContent:"center",
alignItems:"center",
},

logo:{
width:55,
height:55,
},

name:{
color:"#FFFFFF",
fontSize:24,
fontWeight:"900",
marginTop:16,
},

id:{
color:"#94A3B8",
marginTop:8,
},

status:{
marginTop:18,
paddingHorizontal:18,
paddingVertical:8,
borderRadius:20,
},

statusText:{
color:"#FFFFFF",
fontWeight:"800",
},

});