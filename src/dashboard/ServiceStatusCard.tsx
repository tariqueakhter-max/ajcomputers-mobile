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

    <Text style={styles.cardHeading}>
      ⏳ Validity
    </Text>

    <Text style={styles.expiryValue}>
      {daysRemaining}
    </Text>

    <Text style={styles.expirySubTitle}>
      Days Remaining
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

    <Text style={styles.progressText}>
      {progress.toFixed(0)}% Remaining
    </Text>

  </View>

  <View style={styles.serviceCard}>

    <Text style={styles.cardHeading}>
      📶 Service
    </Text>

    <View
      style={[
        styles.statusBadge,
        {
          backgroundColor: active
            ? "rgba(22,199,132,0.12)"
            : "rgba(255,77,79,0.12)",
        },
      ]}
    >

      <View
        style={[
          styles.statusDot,
          {
            backgroundColor: active
              ? "#16C784"
              : "#FF4D4F",
          },
        ]}
      />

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

    </View>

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
  gap:12,
  marginTop:18,
},

expiryCard:{
  flex:1,
  backgroundColor:"#0F1836",
  borderRadius:20,
  padding:18,
  borderWidth:1,
  borderColor:"rgba(212,175,55,0.18)",
},

serviceCard:{
  flex:1,
  backgroundColor:"#0F1836",
  borderRadius:20,
  padding:18,
  borderWidth:1,
  borderColor:"rgba(212,175,55,0.18)",
},

cardHeading:{
  color:"#FFFFFF",
  fontSize:16,
  fontWeight:"800",
},

expiryValue:{
  color:"#D4AF37",
  fontSize:34,
  fontWeight:"900",
  marginTop:14,
},

expirySubTitle:{
  color:"#9AA8D8",
  marginTop:2,
  fontSize:13,
},

progressBar:{
  height:8,
  backgroundColor:"#1E293B",
  borderRadius:20,
  marginTop:18,
  overflow:"hidden",
},

progressFill:{
  height:8,
  backgroundColor:"#16C784",
  borderRadius:20,
},

progressText:{
  color:"#9AA8D8",
  fontSize:12,
  marginTop:8,
  textAlign:"center",
},

statusBadge:{
  flexDirection:"row",
  alignItems:"center",
  alignSelf:"flex-start",
  borderRadius:18,
  paddingHorizontal:12,
  paddingVertical:8,
  marginTop:18,
},

statusDot:{
  width:8,
  height:8,
  borderRadius:4,
  marginRight:8,
},

serviceValue:{
  fontSize:15,
  fontWeight:"800",
},

servicePlan:{
  color:"#D4AF37",
  fontSize:14,
  fontWeight:"700",
  marginTop:18,
},

});

