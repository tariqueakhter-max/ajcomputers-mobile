import React from "react";
import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function AdminProfileScreen() {

  return (

    <SafeAreaView style={styles.container}>

      <Text style={styles.title}>
        Admin Profile
      </Text>

      <View style={styles.card}>

        <InfoRow
          label="Administrator"
          value="AJCOMPUTERS Admin"
        />

        <InfoRow
          label="Role"
          value="Super Administrator"
        />

        <InfoRow
          label="Status"
          value="Active"
        />

        <InfoRow
          label="Application"
          value="AJCOMPUTERS Mobile Admin v1.0.0"
        />

      </View>

    </SafeAreaView>

  );

}

function InfoRow({ label, value }: any) {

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
    color:"#FFF",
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
    color:"#FFF",
    fontSize:16,
    fontWeight:"600",
  },

});