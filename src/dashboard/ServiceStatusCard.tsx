import React from "react";
import {
  View,
  Text,
  StyleSheet,
} from "react-native";

type Props = {
  daysRemaining: number;
  planValidity: number;
  active: boolean;
  planSpeed: string;
};

export default function ServiceStatusCard({
  daysRemaining,
  planValidity,
  active,
  planSpeed,
}: Props) {

  const progress = Math.min(
    100,
    Math.max(
      0,
      (daysRemaining / planValidity) * 100
    )
  );

  return (

<View style={styles.statsRow}>

  <View style={styles.expiryCard}>

    <Text style={styles.expiryTitle}>
      Days Remaining
    </Text>

    <Text style={styles.expiryValue}>
      {daysRemaining}
    </Text>

    <View style={styles.progressBar}>
      <View
        style={[
          styles.progressFill,
          {
            width: `${progress}%`,
          },
        ]}
      />
    </View>

  </View>

  <View style={styles.serviceCard}>

    <Text style={styles.serviceTitle}>
      Service Status
    </Text>

    <Text
      style={[
        styles.serviceValue,
        {
          color: active
            ? "#16C784"
            : "#FF4D4F",
        },
      ]}
    >
      {active ? "ACTIVE" : "EXPIRED"}
    </Text>

    <Text style={styles.servicePlan}>
      {planSpeed}
    </Text>

  </View>

</View>

  );

}

const styles = StyleSheet.create({

statsRow:{
  flexDirection:"row",
  gap:10,
  marginTop:12,
},


expiryCard:{
  flex:1,
  backgroundColor:"#0F1836",
  padding:16,
  borderRadius:18,
  borderWidth:1,
  borderColor:"rgba(212,175,55,0.18)",
},

expiryTitle:{
color:"#9AA8D8",
fontSize:12,
},

expiryValue:{
  color:"#D4AF37",
  fontSize:26,
  fontWeight:"800",
  marginTop:4,
},


progressFill:{
  height:6,
  backgroundColor:"#16C784",
  borderRadius:20,
},

progressBar:{
  height:6,
  backgroundColor:"#1E293B",
  borderRadius:20,
  marginTop:10,
  overflow:"hidden",
},


serviceCard:{
  flex:1,
  backgroundColor:"#0F1836",
  padding:16,
  borderRadius:18,
  borderWidth:1,
  borderColor:"rgba(212,175,55,0.18)",
},


serviceTitle:{
color:"#9AA8D8",
fontSize:12,
},

serviceValue:{
  fontSize:20,
  fontWeight:"800",
  marginTop:6,
},


servicePlan:{
  color:"#D4AF37",
  marginTop:8,
  fontWeight:"700",
  fontSize:13,
},


});