import React, { useState } from "react";
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Switch,
  ScrollView,
} from "react-native";

import { useNavigation } from "@react-navigation/native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useToast } from "../../context/ToastContext";

import {
  publishUpdate,
} from "../services/appUpdateService";

import { pickAndUploadApk } from "../services/storageService";

export default function PublishUpdateScreen() {

const { showToast } = useToast();

const [uploading, setUploading] = useState(false);

  const navigation = useNavigation<any>();

  const [appName, setAppName] =
    useState<"customer" | "admin">("customer");

  const [version, setVersion] =
    useState("");

  const [minimumVersion, setMinimumVersion] =
    useState("");

  const [apkUrl, setApkUrl] =
    useState("");

  const [changelog, setChangelog] =
    useState("");

  const [forceUpdate, setForceUpdate] =
    useState(false);

  const [active, setActive] =
    useState(true);

async function uploadApk() {
  try {
    setUploading(true);

    const url = await pickAndUploadApk();

    if (url) {
      setApkUrl(url);
    }
  } catch (e) {
    console.log(e);
  }

  setUploading(false);
}

async function handlePublish() {

  if (!version.trim()) {
    showToast(
      "Enter a version number",
      "error"
    );
    return;
  }

  if (!apkUrl.trim()) {
    showToast(
      "Please upload an APK",
      "error"
    );
    return;
  }

  if (!changelog.trim()) {
    showToast(
      "Please enter the changelog",
      "error"
    );
    return;
  }

  try {

    await publishUpdate({

      appName,
      version,
      minimumVersion,
      apkUrl,
      changelog,
      forceUpdate,
      active,

    });

await fetch(
  `${process.env.EXPO_PUBLIC_SUPABASE_URL}/functions/v1/send-push-all`,
  {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      title: "📲 New App Update",
      body: `Version ${version} is now available. Tap to update.`,
      data: {
        type: "app_update",
        version,
      },
    }),
  }
);

    showToast(
      "Version published successfully",
      "success"
    );

    navigation.goBack();

  } catch (e) {

    console.log(e);

    showToast(
      "Unable to publish version",
      "error"
    );

  }

}



  return (
    
<SafeAreaView style={styles.container}>

  <View style={{ flex: 1 }}>

    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{
        paddingBottom: 120,
      }}
    >


        <View style={styles.header}>

          <TouchableOpacity
            onPress={() => navigation.goBack()}
          >
            <MaterialCommunityIcons
              name="arrow-left"
              size={28}
              color="#D4AF37"
            />
          </TouchableOpacity>

          <View style={styles.hero}>

  <View style={styles.heroIcon}>

    <MaterialCommunityIcons
      name="cloud-upload-outline"
      size={30}
      color="#D4AF37"
    />

  </View>

  <Text style={styles.heroTitle}>
    Publish Update
  </Text>

  <Text style={styles.heroSubtitle}>
    Release a new version for Customer or
    Admin applications.
  </Text>

</View>


          <View style={{ width: 28 }} />

        </View>

<View style={styles.inputCard}>

  <View style={styles.inputHeader}>

    <MaterialCommunityIcons
      name="apps"
      size={20}
      color="#D4AF37"
    />

    <Text style={styles.inputTitle}>
      Select Application
    </Text>

  </View>

  <View style={styles.segmentContainer}>

    <TouchableOpacity
      activeOpacity={0.9}
      style={[
        styles.segmentButton,
        appName === "customer" &&
          styles.segmentButtonActive,
      ]}
      onPress={() =>
        setAppName("customer")
      }
    >

      <MaterialCommunityIcons
        name="account-group"
        size={20}
        color={
          appName === "customer"
            ? "#071126"
            : "#CBD5E1"
        }
      />

      <Text
        style={[
          styles.segmentText,
          appName === "customer" &&
            styles.segmentTextActive,
        ]}
      >
        Customer
      </Text>

    </TouchableOpacity>

    <TouchableOpacity
      activeOpacity={0.9}
      style={[
        styles.segmentButton,
        appName === "admin" &&
          styles.segmentButtonActive,
      ]}
      onPress={() =>
        setAppName("admin")
      }
    >

      <MaterialCommunityIcons
        name="shield-account"
        size={20}
        color={
          appName === "admin"
            ? "#071126"
            : "#CBD5E1"
        }
      />

      <Text
        style={[
          styles.segmentText,
          appName === "admin" &&
            styles.segmentTextActive,
        ]}
      >
        Admin
      </Text>

    </TouchableOpacity>

  </View>

</View>


<View style={styles.inputCard}>

  <View style={styles.inputHeader}>

    <MaterialCommunityIcons
      name="tag-outline"
      size={20}
      color="#D4AF37"
    />

    <Text style={styles.inputTitle}>
      Version
    </Text>

  </View>

  <TextInput
    value={version}
    onChangeText={setVersion}
    placeholder="1.0.3"
    placeholderTextColor="#64748B"
    style={styles.input}
  />

</View>


<View style={styles.inputCard}>

  <View style={styles.inputHeader}>
    <MaterialCommunityIcons
      name="cellphone-arrow-down"
      size={20}
      color="#D4AF37"
    />

    <Text style={styles.inputTitle}>
      Minimum Version
    </Text>
  </View>

  <TextInput
    value={minimumVersion}
    onChangeText={setMinimumVersion}
    placeholder="1.0.0"
    placeholderTextColor="#64748B"
    style={styles.input}
  />

</View>

<View style={styles.inputCard}>

  <View style={styles.inputHeader}>

    <MaterialCommunityIcons
      name="file-download-outline"
      size={20}
      color="#D4AF37"
    />

    <Text style={styles.inputTitle}>
      APK Package
    </Text>

  </View>

  <TouchableOpacity
    style={styles.input}
    onPress={uploadApk}
  >

    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >

      <Text
        style={{
          color: apkUrl ? "#FFFFFF" : "#64748B",
          flex: 1,
        }}
        numberOfLines={1}
      >
        {uploading
          ? "Uploading APK..."
          : apkUrl
          ? "✅ APK uploaded successfully"
          : "Tap to select APK"}
      </Text>

      <MaterialCommunityIcons
        name="upload"
        size={22}
        color="#D4AF37"
      />

    </View>

  </TouchableOpacity>

</View>

<TouchableOpacity
  style={styles.input}
  onPress={uploadApk}
>

  <View
    style={{
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
    }}
  >

    <Text
      style={{
        color: apkUrl ? "#FFFFFF" : "#64748B",
        flex: 1,
      }}
      numberOfLines={1}
    >
      {uploading
        ? "Uploading APK..."
        : apkUrl
        ? "✅ APK uploaded successfully"
        : "Tap to select APK"}
    </Text>

    <MaterialCommunityIcons
      name="upload"
      size={22}
      color="#D4AF37"
    />

  </View>

</TouchableOpacity>


<View style={styles.inputCard}>

  <View style={styles.inputHeader}>

    <MaterialCommunityIcons
      name="text-box-edit-outline"
      size={20}
      color="#D4AF37"
    />

    <Text style={styles.inputTitle}>
      Release Notes
    </Text>

  </View>

  <TextInput
    value={changelog}
    onChangeText={setChangelog}
    multiline
    placeholder="Describe what's new..."
    placeholderTextColor="#64748B"
    style={[
      styles.input,
      { height: 140 }
    ]}
  />

</View>

        <TextInput
          value={changelog}
          onChangeText={setChangelog}
          multiline
          style={[styles.input, { height: 140 }]}
          placeholder="Describe what's new..."
          placeholderTextColor="#64748B"
        />

        <View style={styles.inputCard}>

  <View style={styles.settingRow}>

    <View style={styles.settingLeft}>

      <View style={styles.settingIcon}>

        <MaterialCommunityIcons
          name="alert-decagram-outline"
          size={22}
          color="#F59E0B"
        />

      </View>

      <View style={{ flex: 1 }}>

        <Text style={styles.settingTitle}>
          Force Update
        </Text>

        <Text style={styles.settingDescription}>
          Users below the minimum version
          must update before using the app.
        </Text>

      </View>

    </View>

    <Switch
      value={forceUpdate}
      onValueChange={setForceUpdate}
    />

  </View>

</View>

<View style={styles.inputCard}>

  <View style={styles.settingRow}>

    <View style={styles.settingLeft}>

      <View style={styles.settingIcon}>

        <MaterialCommunityIcons
          name="check-decagram"
          size={22}
          color="#22C55E"
        />

      </View>

      <View style={{ flex: 1 }}>

        <Text style={styles.settingTitle}>
          Active Version
        </Text>

        <Text style={styles.settingDescription}>
          Make this version the live release
          immediately after publishing.
        </Text>

      </View>

    </View>

    <Switch
      value={active}
      onValueChange={setActive}
    />

  </View>

</View>


   

        </ScrollView>

<View style={styles.bottomBar}>

  <TouchableOpacity
    activeOpacity={0.9}
    style={styles.publishButton}
    onPress={handlePublish}
  >

    <View style={styles.publishIconContainer}>

      <MaterialCommunityIcons
        name="cloud-upload-outline"
        size={24}
        color="#071126"
      />

    </View>

    <View
      style={{
        flex: 1,
        marginLeft: 14,
      }}
    >

      <Text style={styles.publishTitle}>
        Publish Version
      </Text>

      <Text style={styles.publishSubtitle}>
        Release this update to users
      </Text>

    </View>

    <MaterialCommunityIcons
      name="chevron-right"
      size={26}
      color="#071126"
    />

  </TouchableOpacity>

</View>

</View>

</SafeAreaView>


  );
}

const styles = StyleSheet.create({

  container:{
    flex:1,
    backgroundColor:"#071126",
    padding:20,
  },

  header:{
    flexDirection:"row",
    justifyContent:"space-between",
    alignItems:"center",
    marginBottom:30,
  },

  title:{
    color:"#D4AF37",
    fontSize:24,
    fontWeight:"bold",
  },

  label:{
    color:"#D4AF37",
    marginBottom:8,
    marginTop:20,
    fontWeight:"700",
  },

  input:{
    backgroundColor:"#0F1B3D",
    borderRadius:14,
    borderWidth:1,
    borderColor:"#1D2E5C",
    color:"#FFF",
    padding:14,
  },

  switchRow:{
    flexDirection:"row",
    justifyContent:"space-between",
    alignItems:"center",
    marginTop:20,
  },

  switchLabel:{
    color:"#FFF",
    fontSize:16,
  },

  button:{
    backgroundColor:"#D4AF37",
    borderRadius:18,
    paddingVertical:18,
    alignItems:"center",
    marginTop:40,
    marginBottom:40,
  },

  buttonText:{
    color:"#071126",
    fontWeight:"bold",
    fontSize:18,
  },

hero: {
  alignItems: "center",
  marginBottom: 28,
},

heroIcon: {
  width: 64,
  height: 64,
  borderRadius: 18,

  backgroundColor: "#0B1730",

  justifyContent: "center",
  alignItems: "center",

  borderWidth: 1,
  borderColor: "rgba(212,175,55,0.35)",

  shadowColor: "#D4AF37",
  shadowOpacity: 0.35,
  shadowRadius: 18,
  shadowOffset: {
    width: 0,
    height: 8,
  },

  elevation: 12,
},

heroTitle: {
  marginTop: 10,
  fontSize: 22,
  fontWeight: "700",
  color: "#FFFFFF",
},

heroSubtitle: {
  marginTop: 4,
  color: "#94A3B8",
  fontSize: 13,
  textAlign: "center",
  lineHeight: 20,
  paddingHorizontal: 30,
},

inputCard: {
  backgroundColor: "#0B1730",

  borderRadius: 22,

  padding: 16,

  marginBottom: 18,

  borderWidth: 1,

  borderColor: "rgba(255,255,255,0.08)",

  shadowColor: "#000",

  shadowOpacity: 0.25,

  shadowRadius: 14,

  shadowOffset: {
    width: 0,
    height: 6,
  },

  elevation: 8,
},

inputHeader: {
  flexDirection: "row",
  alignItems: "center",

  marginBottom: 12,
},

inputTitle: {
  marginLeft: 10,

  color: "#D4AF37",

  fontSize: 15,

  fontWeight: "700",
},

segmentContainer: {
  flexDirection: "row",
  backgroundColor: "#071126",
  borderRadius: 18,
  padding: 5,

  borderWidth: 1,
  borderColor: "rgba(255,255,255,0.08)",
},

segmentButton: {
  flex: 1,
  height: 54,

  borderRadius: 14,

  flexDirection: "row",
  justifyContent: "center",
  alignItems: "center",
},

segmentButtonActive: {
  backgroundColor: "#D4AF37",
},

segmentText: {
  marginLeft: 8,
  color: "#CBD5E1",
  fontSize: 14,
  fontWeight: "700",
},

segmentTextActive: {
  color: "#071126",
},

settingRow: {
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
},

settingLeft: {
  flexDirection: "row",
  alignItems: "center",
  flex: 1,
},

settingIcon: {
  width: 48,
  height: 48,
  borderRadius: 14,

  backgroundColor: "rgba(255,255,255,0.05)",

  justifyContent: "center",
  alignItems: "center",

  marginRight: 14,
},

settingTitle: {
  color: "#FFFFFF",
  fontSize: 16,
  fontWeight: "700",
},

settingDescription: {
  marginTop: 4,
  color: "#94A3B8",
  fontSize: 12,
  lineHeight: 18,
},

bottomBar: {
  backgroundColor: "#071126",

  paddingTop: 12,
  paddingBottom: 20,

  borderTopWidth: 1,
  borderTopColor: "rgba(255,255,255,0.08)",
},

publishButton: {
  flexDirection: "row",
  alignItems: "center",

  backgroundColor: "#D4AF37",

  borderRadius: 22,

  paddingVertical: 18,
  paddingHorizontal: 18,

  shadowColor: "#D4AF37",
  shadowOpacity: 0.45,
  shadowRadius: 18,
  shadowOffset: {
    width: 0,
    height: 8,
  },

  elevation: 12,
},

publishIconContainer: {
  width: 52,
  height: 52,
  borderRadius: 26,

  justifyContent: "center",
  alignItems: "center",

  backgroundColor: "rgba(255,255,255,0.35)",
},

publishTitle: {
  color: "#071126",
  fontSize: 18,
  fontWeight: "800",
},

publishSubtitle: {
  marginTop: 3,
  color: "rgba(7,17,38,0.75)",
  fontSize: 12,
},


});