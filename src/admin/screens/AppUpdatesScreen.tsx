import React, { useEffect, useState } from "react";
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

import {
  getAppVersions,
  AppVersion,
  activateVersion,
  deleteVersion,
} from "../services/appUpdateService";

import { useToast } from "../../context/ToastContext";
import { Alert } from "react-native";


export default function AppUpdatesScreen() {
  const navigation = useNavigation<any>();
const { showToast } = useToast();

  const [versions, setVersions] = useState<AppVersion[]>([]);

const [selectedApp, setSelectedApp] =
  useState<"customer" | "admin">("customer");
  const [loading, setLoading] = useState(true);
const [expandedVersion, setExpandedVersion] =
  useState<string | null>(null);

useEffect(() => {
  loadVersions();
}, [selectedApp]);


  async function loadVersions() {
    try {
      const data =
  await getAppVersions(selectedApp);

      setVersions(data);
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  }

async function handleActivate(
  version: AppVersion
) {

  try {

    await activateVersion(
      version.id,
      version.app_name
    );

    showToast(
      "Version activated",
      "success"
    );

    loadVersions();

  } catch (e) {

    console.log(e);

    showToast(
      "Unable to activate version",
      "error"
    );

  }

}

function handleDelete(
  version: AppVersion
) {

  Alert.alert(

    "Delete Version",

    `Delete version ${version.latest_version}?`,

    [
      {
        text: "Cancel",
        style: "cancel",
      },

      {
        text: "Delete",

        style: "destructive",

        onPress: async () => {

          try {

            await deleteVersion(
              version.id
            );

            showToast(
              "Version deleted",
              "success"
            );

            loadVersions();

          } catch (e) {

            console.log(e);

            showToast(
              "Unable to delete",
              "error"
            );

          }

        },

      },

    ]

  );

}

  return (
    <SafeAreaView style={styles.container}>

      <View style={styles.header}>

  <TouchableOpacity
    style={styles.backButton}
    onPress={() => navigation.goBack()}
  >
    <MaterialCommunityIcons
      name="arrow-left"
      size={20}
      color="#FFFFFF"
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
      App Update Manager
    </Text>

    <Text style={styles.heroSubtitle}>
      Publish, activate and manage Customer &
      Admin app releases.
    </Text>

  </View>

</View>

<View style={styles.segmentContainer}>

  <TouchableOpacity
    activeOpacity={0.9}
    style={[
      styles.segmentButton,
      selectedApp === "customer" &&
        styles.segmentButtonActive,
    ]}
    onPress={() => setSelectedApp("customer")}
  >
    <MaterialCommunityIcons
      name="account-group"
      size={20}
      color={
        selectedApp === "customer"
          ? "#071126"
          : "#CBD5E1"
      }
    />

    <Text
      style={[
        styles.segmentText,
        selectedApp === "customer" &&
          styles.segmentTextActive,
      ]}
    >
      Customer App
    </Text>
  </TouchableOpacity>

  <TouchableOpacity
    activeOpacity={0.9}
    style={[
      styles.segmentButton,
      selectedApp === "admin" &&
        styles.segmentButtonActive,
    ]}
    onPress={() => setSelectedApp("admin")}
  >
    <MaterialCommunityIcons
      name="shield-account"
      size={20}
      color={
        selectedApp === "admin"
          ? "#071126"
          : "#CBD5E1"
      }
    />

    <Text
      style={[
        styles.segmentText,
        selectedApp === "admin" &&
          styles.segmentTextActive,
      ]}
    >
      Admin App
    </Text>
  </TouchableOpacity>

</View>




      {loading ? (
        <ActivityIndicator
          size="large"
          color="#D4AF37"
          style={{ marginTop: 40 }}
        />
      ) : (
<ScrollView
  showsVerticalScrollIndicator={false}
  contentContainerStyle={{ paddingBottom: 24 }}
>

  {versions
    .filter((v) => v.is_active)
    .map((version) => (

            <View
              key={version.id}
              style={styles.card}
            >

              <View
  style={{
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  }}
>

  <View style={{ flex: 1 }}>

    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
      }}
    >

      <View style={styles.appIconMini}>
        <MaterialCommunityIcons
          name={
            version.app_name === "customer"
              ? "account-group"
              : "shield-account"
          }
          size={24}
          color="#D4AF37"
        />
      </View>

      <View style={{ marginLeft: 10 }}>

        <View style={styles.versionBadge}>
          <Text style={styles.versionBadgeText}>
            v{version.latest_version}
          </Text>
        </View>

        <Text style={styles.version}>
          {version.app_name.toUpperCase()}
        </Text>

<View style={styles.activeBanner}>

  <MaterialCommunityIcons
    name="check-decagram"
    size={18}
    color="#16A34A"
  />

  <Text style={styles.activeBannerText}>
    Currently Live Version
  </Text>

</View>

      </View>

    </View>

  </View>


{/* moved into premium badge */}

<View
  style={[
    styles.statusBadge,
    version.is_active
      ? styles.statusLive
      : styles.statusArchived,
  ]}
>

  <MaterialCommunityIcons
    name={
      version.is_active
        ? "check-decagram"
        : "archive-outline"
    }
    size={15}
    color="#FFFFFF"
  />

  <Text style={styles.statusBadgeText}>
    {version.is_active ? "LIVE" : "ARCHIVED"}
  </Text>

</View>

</View>

<View
  style={{
    flexDirection: "row",
    alignItems: "center",
    marginTop: 12,
  }}
>

  <MaterialCommunityIcons
    name="calendar-month-outline"
    size={16}
    color="#D4AF37"
  />

  <Text
    style={{
      marginLeft: 8,
      color: "#CBD5E1",
      fontSize: 13,
      fontWeight: "600",
    }}
  >
    {new Date(version.created_at).toLocaleDateString(
      "en-GB",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }
    )}
  </Text>

  <View
    style={{
      width: 4,
      height: 4,
      borderRadius: 2,
      backgroundColor: "#64748B",
      marginHorizontal: 8,
    }}
  />

  <MaterialCommunityIcons
    name="clock-outline"
    size={15}
    color="#D4AF37"
  />

  <Text
    style={{
      marginLeft: 6,
      color: "#94A3B8",
      fontSize: 12,
    }}
  >
    {new Date(version.created_at).toLocaleTimeString(
      "en-GB",
      {
        hour: "2-digit",
        minute: "2-digit",
      }
    )}
  </Text>

</View>


<View
  style={{
    flexDirection: "row",
    marginTop: 10,
  }}
>

  <View
    style={{
      backgroundColor: "#1E293B",
      paddingHorizontal: 10,
      paddingVertical: 5,
      borderRadius: 20,
      marginRight: 8,
    }}
  >
    <Text
      style={{
        color: "#FFFFFF",
        fontSize: 12,
      }}
    >
      Min {version.minimum_version}
    </Text>
  </View>

  {version.force_update && (
    <View
      style={{
        backgroundColor: "#DC2626",
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 20,
      }}
    >
      <Text
        style={{
          color: "#FFFFFF",
          fontSize: 12,
          fontWeight: "700",
        }}
      >
        FORCE UPDATE
      </Text>
    </View>
  )}

</View>

<View style={styles.notesCard}>

  <TouchableOpacity
    activeOpacity={0.8}
    style={styles.notesHeader}
    onPress={() =>
      setExpandedVersion(
        expandedVersion === version.id
          ? null
          : version.id
      )
    }
  >

    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        flex: 1,
      }}
    >
      <MaterialCommunityIcons
        name="text-box-outline"
        size={18}
        color="#D4AF37"
      />

      <Text style={styles.notesTitle}>
        Release Notes
      </Text>
    </View>

    <MaterialCommunityIcons
      name={
        expandedVersion === version.id
          ? "chevron-up"
          : "chevron-down"
      }
      size={22}
      color="#94A3B8"
    />

  </TouchableOpacity>

  <Text
    style={styles.changelog}
    numberOfLines={
      expandedVersion === version.id
        ? undefined
        : 2
    }
  >
    {version.changelog}
  </Text>

</View>
  
<View style={styles.actionRow}>

  <TouchableOpacity
  activeOpacity={0.85}
  style={styles.actionItem}
  onPress={() => handleActivate(version)}
>

  <View
    style={[
      styles.actionCircle,
      styles.activateCircle,
    ]}
  >
    <MaterialCommunityIcons
      name="check"
      size={24}
      color="#FFFFFF"
    />
  </View>

  <Text style={styles.activateLabel}>
    Activate
  </Text>

</TouchableOpacity>


<TouchableOpacity
  activeOpacity={0.85}
  style={styles.actionItem}
  onPress={() =>
    navigation.navigate(
      "PublishUpdate",
      { version }
    )
  }
>

  <View
    style={[
      styles.actionCircle,
      styles.editCircle,
    ]}
  >
    <MaterialCommunityIcons
      name="pencil"
      size={22}
      color="#FFFFFF"
    />
  </View>

  <Text style={styles.editLabel}>
    Edit
  </Text>

</TouchableOpacity>


<TouchableOpacity
  activeOpacity={0.85}
  style={styles.actionItem}
  onPress={() => handleDelete(version)}
>

  <View
    style={[
      styles.actionCircle,
      styles.deleteCircle,
    ]}
  >
    <MaterialCommunityIcons
      name="delete-outline"
      size={22}
      color="#FFFFFF"
    />
  </View>

  <Text style={styles.deleteLabel}>
    Delete
  </Text>

</TouchableOpacity>


</View>

</View>

))}


  {versions.some(v => !v.is_active) && (

    <View style={styles.sectionHeader}>

      <Text style={styles.sectionTitle}>
        Previous Releases
      </Text>

      <Text style={styles.sectionSubtitle}>
        Available versions that can be activated
      </Text>

    </View>

  )}


{versions
  .filter((v) => !v.is_active)
  .map((version) => (

    <View
      key={version.id}
      style={styles.card}
    >

      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >

        <View>

          <View style={styles.versionBadge}>
            <Text style={styles.versionBadgeText}>
              v{version.latest_version}
            </Text>
          </View>

        </View>

        <View
  style={[
    styles.statusBadge,
    styles.statusArchived,
  ]}
>


          <MaterialCommunityIcons
  name="archive-outline"
  size={15}
  color="#FFFFFF"
/>

<Text style={styles.statusBadgeText}>
  ARCHIVED
</Text>


        </View>

      </View>

      <Text
        style={{
          color: "#94A3B8",
          fontSize: 13,
          marginTop: 12,
        }}
      >
        Released{" "}
        {new Date(version.created_at).toLocaleString()}
      </Text>

      <View style={styles.notesCard}>

        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            marginBottom: 10,
          }}
        >
          <MaterialCommunityIcons
            name="text-box-outline"
            size={18}
            color="#D4AF37"
          />

          <Text style={styles.notesTitle}>
            Release Notes
          </Text>

        </View>

        <Text
          style={styles.changelog}
          numberOfLines={5}
        >
          {version.changelog}
        </Text>

      </View>

      <View style={styles.actionRow}>

        <TouchableOpacity
          style={styles.actionItem}
          onPress={() => handleActivate(version)}
        >
          <View
            style={[
              styles.actionCircle,
              styles.activateCircle,
            ]}
          >
            <MaterialCommunityIcons
              name="check"
              size={22}
              color="#FFF"
            />
          </View>

          <Text style={styles.activateLabel}>
            Activate
          </Text>

        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionItem}
          onPress={() =>
            navigation.navigate(
              "PublishUpdate",
              { version }
            )
          }
        >
          <View
            style={[
              styles.actionCircle,
              styles.editCircle,
            ]}
          >
            <MaterialCommunityIcons
              name="pencil"
              size={22}
              color="#FFF"
            />
          </View>

          <Text style={styles.editLabel}>
            Edit
          </Text>

        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionItem}
          onPress={() => handleDelete(version)}
        >
          <View
            style={[
              styles.actionCircle,
              styles.deleteCircle,
            ]}
          >
            <MaterialCommunityIcons
              name="delete-outline"
              size={22}
              color="#FFF"
            />
          </View>

          <Text style={styles.deleteLabel}>
            Delete
          </Text>

        </TouchableOpacity>

      </View>

    </View>

))}

<TouchableOpacity
  activeOpacity={0.9}
  style={styles.publishButton}
  onPress={() =>
    navigation.navigate("PublishUpdate")
  }
>

  <View style={styles.publishIconContainer}>
    <MaterialCommunityIcons
      name="cloud-upload-outline"
      size={26}
      color="#071126"
    />
  </View>

  <View
    style={{
      flex: 1,
      marginLeft: 16,
    }}
  >
    <Text style={styles.publishTitle}>
      Publish New Version
    </Text>

    <Text style={styles.publishSubtitle}>
      Upload APK and release it to users
    </Text>
  </View>

  <MaterialCommunityIcons
    name="chevron-right"
    size={28}
    color="#071126"
  />

</TouchableOpacity>


        </ScrollView>
      )}

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

container: {
  flex: 1,
  backgroundColor: "#020817",
  paddingHorizontal: 18,
  paddingTop: 18,
},

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },

  title: {
    color: "#D4AF37",
    fontSize: 24,
    fontWeight: "bold",
  },

card: {
  backgroundColor: "#0B1730",
  borderRadius: 22,
  padding: 18,
  marginBottom: 16,

  borderWidth: 1,
  borderColor: "rgba(255,255,255,0.08)",

  shadowColor: "#3B82F6",
  shadowOpacity: 0.25,
  shadowRadius: 20,
  shadowOffset: {
    width: 0,
    height: 10,
  },

  elevation: 10,
},


  number: {
    color: "#FFFFFF",
    fontSize: 26,
    fontWeight: "bold",
  },

  version: {
    color: "#94A3B8",
    marginTop: 6,
    fontSize: 14,
  },

  status: {
    marginTop: 10,
    fontSize: 15,
    fontWeight: "700",
  },

  changelog: {
    color: "#CBD5E1",
    marginTop: 14,
    lineHeight: 22,
  },

  button: {
    backgroundColor: "#D4AF37",
    borderRadius: 16,
    paddingVertical: 16,
    marginVertical: 20,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },

  buttonText: {
    color: "#071126",
    fontWeight: "bold",
    fontSize: 17,
    marginLeft: 10,
  },

backButton: {
  width: 46,
  height: 46,
  borderRadius: 23,
  backgroundColor: "rgba(255,255,255,0.08)",
  justifyContent: "center",
  alignItems: "center",
  borderWidth: 1,
  borderColor: "rgba(255,255,255,0.08)",
},

hero: {
  alignItems: "center",
  marginTop: 6,
  marginBottom: 18,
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
  fontSize: 20,
  fontWeight: "700",
  color: "#FFFFFF",
  textAlign: "center",
},

heroSubtitle: {
  marginTop: 4,
  fontSize: 12,
  color: "#94A3B8",
  textAlign: "center",
  lineHeight: 18,
  paddingHorizontal: 30,
},

segmentContainer: {
  flexDirection: "row",
  backgroundColor: "#0B1730",
  borderRadius: 22,
  padding: 6,
  marginBottom: 28,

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

segmentButton: {
  flex: 1,
  height: 58,
  borderRadius: 18,

  flexDirection: "row",
  justifyContent: "center",
  alignItems: "center",
},

segmentButtonActive: {
  backgroundColor: "#D4AF37",

  shadowColor: "#D4AF37",
  shadowOpacity: 0.35,
  shadowRadius: 12,
  shadowOffset: {
    width: 0,
    height: 4,
  },

  elevation: 8,
},

segmentText: {
  color: "#CBD5E1",
  fontSize: 15,
  fontWeight: "700",
  marginLeft: 8,
},

segmentTextActive: {
  color: "#071126",
},

appIconMini: {
  width: 46,
  height: 46,
  borderRadius: 14,

  justifyContent: "center",
  alignItems: "center",

  backgroundColor: "rgba(212,175,55,0.10)",

  borderWidth: 1,
  borderColor: "rgba(212,175,55,0.25)",
},

versionBadge: {
  alignSelf: "flex-start",

  paddingHorizontal: 10,
  paddingVertical: 4,

  borderRadius: 20,

  backgroundColor: "#1E3A8A",

  marginBottom: 6,
},

versionBadgeText: {
  color: "#FFFFFF",
  fontSize: 12,
  fontWeight: "800",
},

notesCard: {
  marginTop: 12,
  padding: 12,

  borderRadius: 18,

  backgroundColor: "rgba(255,255,255,0.04)",

  borderWidth: 1,
  borderColor: "rgba(255,255,255,0.06)",
},

notesTitle: {
  marginLeft: 8,

  color: "#FFFFFF",

  fontWeight: "700",

  fontSize: 15,
},

actionRow: {
  flexDirection: "row",
  justifyContent: "space-evenly",
  alignItems: "center",

marginTop: 16,
paddingTop: 14,
  borderTopWidth: 1,
  borderTopColor: "rgba(255,255,255,0.08)",
},

actionItem: {
  alignItems: "center",
},

actionCircle: {
  width: 54,
  height: 54,
  borderRadius: 27,

  justifyContent: "center",
  alignItems: "center",

  borderWidth: 1,

  shadowOpacity: 0.35,
  shadowRadius: 12,
  shadowOffset: {
    width: 0,
    height: 5,
  },

  elevation: 8,
},

activateCircle: {
  backgroundColor: "#16A34A",
  borderColor: "#22C55E",
  shadowColor: "#22C55E",
},

editCircle: {
  backgroundColor: "#2563EB",
  borderColor: "#60A5FA",
  shadowColor: "#3B82F6",
},

deleteCircle: {
  backgroundColor: "#DC2626",
  borderColor: "#F87171",
  shadowColor: "#EF4444",
},

activateLabel: {
  marginTop: 8,
  color: "#4ADE80",
  fontSize: 12,
  fontWeight: "700",
},

editLabel: {
  marginTop: 8,
  color: "#60A5FA",
  fontSize: 12,
  fontWeight: "700",
},

deleteLabel: {
  marginTop: 8,
  color: "#F87171",
  fontSize: 12,
  fontWeight: "700",
},

publishButton: {
  flexDirection: "row",
  alignItems: "center",

  backgroundColor: "#D4AF37",

  borderRadius: 24,

  paddingVertical: 18,
  paddingHorizontal: 18,

  marginTop: 10,
  marginBottom: 30,

  shadowColor: "#D4AF37",
  shadowOpacity: 0.45,
  shadowRadius: 18,
  shadowOffset: {
    width: 0,
    height: 8,
  },

  elevation: 14,
},

publishIconContainer: {
  width: 54,
  height: 54,
  borderRadius: 27,

  backgroundColor: "rgba(255,255,255,0.35)",

  justifyContent: "center",
  alignItems: "center",
},

publishTitle: {
  color: "#071126",
  fontSize: 18,
  fontWeight: "800",
},

publishSubtitle: {
  marginTop: 4,
  color: "rgba(7,17,38,0.75)",
  fontSize: 13,
  lineHeight: 18,
},

sectionHeader: {
  marginTop: 30,
  marginBottom: 18,
},

sectionTitle: {
  color: "#FFFFFF",
  fontSize: 22,
  fontWeight: "800",
},

sectionSubtitle: {
  marginTop: 4,
  color: "#94A3B8",
  fontSize: 13,
},

activeBanner: {
  flexDirection: "row",
  alignItems: "center",

  alignSelf: "flex-start",

marginTop: 8,
marginBottom: 6,
  paddingHorizontal: 12,
  paddingVertical: 6,

  borderRadius: 16,

  backgroundColor: "rgba(22,163,74,0.15)",

  borderWidth: 1,
  borderColor: "rgba(34,197,94,0.35)",
},

activeBannerText: {
  marginLeft: 6,
  color: "#4ADE80",
  fontSize: 12,
  fontWeight: "700",
},

statusBadge: {
  flexDirection: "row",
  alignItems: "center",

  paddingHorizontal: 12,
  paddingVertical: 7,

  borderRadius: 18,

  borderWidth: 1,
},

statusLive: {
  backgroundColor: "rgba(22,163,74,0.18)",
  borderColor: "#22C55E",
},

statusArchived: {
  backgroundColor: "rgba(71,85,105,0.20)",
  borderColor: "#64748B",
},

statusBadgeText: {
  marginLeft: 6,
  color: "#FFFFFF",
  fontSize: 11,
  fontWeight: "800",
  letterSpacing: 0.6,
},

notesHeader: {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
},

});

