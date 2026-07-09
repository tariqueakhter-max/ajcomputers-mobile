import React from "react";
import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function CompanyInformationScreen() {

  return (

    <SafeAreaView style={styles.container}>

      <Text style={styles.title}>
        Company Information
      </Text>

      <View style={styles.card}>

        <InfoRow
          label="Company"
          value="AJCOMPUTERS Cable & Broadband Services"
        />

        <InfoRow
          label="Business"
          value="Broadband • IPTV • OTT • IP Telephony"
        />

        <InfoRow
          label="Support"
          value="+91 9007778382"
        />

        <InfoRow
          label="App Version"
          value="1.0.0"
        />

      </View>

    </SafeAreaView>

  );

}

function InfoRow({
  label,
  value,
}: any) {

  return (

    <View style={styles.row}>

      <Text style={styles.label}>
        {label}
      </Text>

      <Text style={styles.value}>
        {value}
      </Text>

    </View>

  );

}

const styles = StyleSheet.create({

  container:{
    flex:1,
    backgroundColor:"#0F172A",
    padding:16,
  },

  title:{
    color:"#FFFFFF",
    fontSize:22,
    fontWeight:"700",
    marginBottom:20,
  },

  card:{
    backgroundColor:"#1E293B",
    borderRadius:16,
    padding:18,
  },

  row:{
    marginBottom:18,
  },

  label:{
    color:"#94A3B8",
    fontSize:13,
    marginBottom:4,
  },

  value:{
    color:"#FFFFFF",
    fontSize:16,
    fontWeight:"600",
  },

});