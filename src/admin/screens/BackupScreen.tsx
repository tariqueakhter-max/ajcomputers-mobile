import React from "react";
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { useToast } from "../../context/ToastContext";

export default function BackupScreen() {

  const { showToast } = useToast();

  return (

    <SafeAreaView style={styles.container}>

      <Text style={styles.title}>
        Backup & Export
      </Text>

      <BackupButton
        title="Export Customers"
        onPress={() =>
          showToast("Coming Soon", "info")
        }
      />

      <BackupButton
        title="Export Payments"
        onPress={() =>
          showToast("Coming Soon", "info")
        }
      />

      <BackupButton
        title="Export Reports"
        onPress={() =>
          showToast("Coming Soon", "info")
        }
      />

      <BackupButton
        title="Backup Database"
        onPress={() =>
          showToast("Coming Soon", "info")
        }
      />

    </SafeAreaView>

  );

}

function BackupButton({ title, onPress }: any) {
  return (
    <TouchableOpacity
      style={styles.button}
      onPress={onPress}
    >
      <Text style={styles.buttonText}>
        {title}
      </Text>
    </TouchableOpacity>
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

  button:{
    backgroundColor:"#1E293B",
    borderRadius:14,
    padding:18,
    marginBottom:12,
  },

  buttonText:{
    color:"#FFF",
    fontSize:16,
    fontWeight:"600",
  },

});