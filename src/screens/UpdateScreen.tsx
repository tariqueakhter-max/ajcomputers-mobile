import { useToast } from "../context/ToastContext";

import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  ScrollView,
} from "react-native";

import { MaterialCommunityIcons } from "@expo/vector-icons";

import * as Application from "expo-application";

import { checkForUpdates } from "../services/updateService";

export default function UpdateScreen({
  setActiveTab,
}: any) {

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const { showToast } = useToast();

  async function handleCheck() {
    setLoading(true);

    try {
      const data = await checkForUpdates("customer");
      setResult(data);
    } catch (e) {
      console.log(e);
    }

    setLoading(false);
  }


async function downloadUpdate() {

  if (!result?.apkUrl) {

    showToast(
      "Download link not found.",
      "error"
    );

    return;

  }

  console.log("APK URL:", result.apkUrl);

  showToast(
    "Download feature coming in the next step.",
    "success"
  );

}


return (
  <ScrollView
    contentContainerStyle={styles.container}
  >

    <View style={styles.header}>

      <TouchableOpacity
        onPress={() => setActiveTab("profile")}
      >
        <MaterialCommunityIcons
          name="arrow-left"
          size={28}
          color="#D4AF37"
        />
      </TouchableOpacity>

      <Text style={styles.headerTitle}>
        App Updates
      </Text>

      <View style={{ width: 28 }} />

    </View>
      
<View style={styles.currentCard}>

  <MaterialCommunityIcons
    name="cellphone-arrow-down"
    size={46}
    color="#D4AF37"
  />

  <Text style={styles.currentLabel}>
    Installed Version
  </Text>

  <Text style={styles.currentVersion}>
    {Application.nativeApplicationVersion ?? "Unknown"}
  </Text>

</View>

      <TouchableOpacity
        style={styles.button}
        onPress={handleCheck}
      >
        <Text style={styles.buttonText}>
          Check for Updates
        </Text>
      </TouchableOpacity>

      {loading && (
        <ActivityIndicator
          size="large"
          color="#D4AF37"
          style={{ marginTop: 20 }}
        />
      )}

      {result && (
  <View style={styles.card}>

    <Text style={styles.versionTitle}>
      {result.hasUpdate
        ? "🎉 New Version Available"
        : "✅ You're Up To Date"}
    </Text>

    <View style={styles.row}>
      <Text style={styles.label}>
        Current
      </Text>

      <Text style={styles.value}>
        {Application.nativeApplicationVersion}
      </Text>
    </View>

    <View style={styles.row}>
      <Text style={styles.label}>
        Latest
      </Text>

      <Text style={styles.value}>
        {result.latestVersion}
      </Text>
    </View>

    <Text style={styles.sectionTitle}>
      What's New
    </Text>

    <Text style={styles.changelog}>
      {result.changelog || "No changelog available."}
    </Text>

    {result.hasUpdate && (
      <TouchableOpacity
  style={styles.downloadButton}
  onPress={downloadUpdate}
>

        <Text style={styles.downloadText}>
          Download Update
        </Text>
      </TouchableOpacity>
    )}

  </View>
)}


    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#050D23",
    padding: 20,
    alignItems: "center",
  },

  title: {
    color: "#D4AF37",
    fontSize: 28,
    fontWeight: "bold",
    marginTop: 30,
  },

  version: {
    color: "#AAB4D6",
    marginTop: 40,
    fontSize: 15,
  },

  current: {
    color: "#FFF",
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 6,
  },

  button: {
    backgroundColor: "#D4AF37",
    paddingHorizontal: 30,
    paddingVertical: 14,
    borderRadius: 14,
    marginTop: 30,
  },

  buttonText: {
    color: "#050D23",
    fontWeight: "bold",
    fontSize: 16,
  },

  card: {
    width: "100%",
    backgroundColor: "#0F1B3D",
    borderRadius: 18,
    padding: 20,
    marginTop: 30,
  },

  label: {
    color: "#D4AF37",
    marginTop: 10,
  },

  value: {
    color: "#FFF",
    fontSize: 18,
    fontWeight: "bold",
  },

  changelog: {
    color: "#AAB4D6",
    marginTop: 10,
    lineHeight: 22,
  },

versionTitle: {
  color: "#D4AF37",
  fontSize: 22,
  fontWeight: "bold",
  textAlign: "center",
  marginBottom: 20,
},

row: {
  flexDirection: "row",
  justifyContent: "space-between",
  marginBottom: 12,
},

sectionTitle: {
  color: "#D4AF37",
  marginTop: 20,
  marginBottom: 10,
  fontSize: 16,
  fontWeight: "bold",
},

downloadButton: {
  backgroundColor: "#D4AF37",
  marginTop: 25,
  borderRadius: 14,
  paddingVertical: 14,
  alignItems: "center",
},

downloadText: {
  color: "#050D23",
  fontWeight: "bold",
  fontSize: 16,
},

header: {
  width: "100%",
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  marginTop: 20,
  marginBottom: 30,
},

headerTitle: {
  color: "#D4AF37",
  fontSize: 24,
  fontWeight: "bold",
},

currentCard: {
  width: "100%",
  backgroundColor: "#0F1B3D",
  borderRadius: 20,
  paddingVertical: 24,
  alignItems: "center",
  marginTop: 25,
  borderWidth: 1,
  borderColor: "#1D2E5C",
},

currentLabel: {
  color: "#94A3B8",
  marginTop: 12,
  fontSize: 14,
},

currentVersion: {
  color: "#FFFFFF",
  fontSize: 24,
  fontWeight: "bold",
  marginTop: 6,
},



});