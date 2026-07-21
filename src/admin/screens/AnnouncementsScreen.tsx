

import React, { useEffect, useState } from "react";

import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Modal,
  TextInput,
} from "react-native";


import { useNavigation } from "@react-navigation/native";

import {
  MaterialCommunityIcons,
} from "@expo/vector-icons";

import {
  RefreshControl,
} from "react-native";

import {
  getAnnouncements,
} from "../services/announcementService";

import {
  getDashboardStats,
  DashboardStats,
} from "../services/dashboardService";

export default function AnnouncementsScreen() {

const navigation = useNavigation<any>();

const [announcements, setAnnouncements] =
  useState<any[]>([]);

const [loadingAnnouncements, setLoadingAnnouncements] =
  useState(true);

const [refreshing, setRefreshing] =
  useState(false);

const [searchText, setSearchText] =
  useState("");

const [stats, setStats] =
  useState<DashboardStats | null>(null);

const [selectedAnnouncement, setSelectedAnnouncement] =
  useState<any | null>(null);

const [viewVisible, setViewVisible] =
  useState(false);

useEffect(() => {

  loadStats();
  loadAnnouncements();

  const unsubscribe =
    navigation.addListener(
      "focus",
      () => {

        loadStats();
        loadAnnouncements();

      }
    );

  return unsubscribe;

}, [navigation]);


async function loadStats() {

  try {

    const data =
      await getDashboardStats();

    setStats(data);

  } catch (e) {

    console.error(e);

  }

}

async function loadAnnouncements() {

  try {

    setLoadingAnnouncements(true);

    const data =
      await getAnnouncements();

    setAnnouncements(data);

  } catch (e) {

    console.error(e);

  } finally {

    setLoadingAnnouncements(false);

  }

}

async function onRefresh() {

  setRefreshing(true);

  await Promise.all([
    loadStats(),
    loadAnnouncements(),
  ]);

  setRefreshing(false);

}



const filteredAnnouncements =
  announcements.filter((item) => {

    const search =
      searchText.toLowerCase();

    return (
      item.title?.toLowerCase().includes(search) ||
      item.message?.toLowerCase().includes(search)
    );

  });

const announcementCount =
  filteredAnnouncements.length;

  return (

    <SafeAreaView style={styles.container}>

<ScrollView
  showsVerticalScrollIndicator={false}
  refreshControl={
    <RefreshControl
      refreshing={refreshing}
      onRefresh={onRefresh}
      tintColor="#D4AF37"
    />
  }
>


        <View style={styles.heroCard}>

  <View style={styles.heroIcon}>
    
<MaterialCommunityIcons
  name="bullhorn"
  size={30}
  color="#FFFFFF"
/>

  </View>

  <View style={{ flex: 1, marginLeft: 16 }}>

    <Text style={styles.heroTitle}>
      Announcements
    </Text>

    <Text style={styles.heroSubtitle}>
      Broadcast updates and notifications to your customers.
    </Text>

  </View>

</View>

<TouchableOpacity
  style={styles.createButton}
  onPress={() =>
    navigation.navigate("CreateAnnouncement")
  }
>

  <MaterialCommunityIcons
    name="plus-circle"
    size={26}
    color="#FFFFFF"
  />

  <View style={{ marginLeft: 14 }}>

    <Text style={styles.createButtonTitle}>
      New Announcement
    </Text>

    <Text style={styles.createButtonSubtitle}>
      Send Push Notification
    </Text>

  </View>

</TouchableOpacity>

<View
  style={{
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#182234",
    borderRadius: 16,
    paddingHorizontal: 16,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: "#2B3B56",
  }}
>

  <MaterialCommunityIcons
    name="magnify"
    size={22}
    color="#94A3B8"
  />

  <TextInput
    placeholder="Search announcements..."
    placeholderTextColor="#64748B"
    value={searchText}
    onChangeText={setSearchText}
    style={{
      flex: 1,
      color: "#FFFFFF",
      marginLeft: 12,
      height: 50,
      fontSize: 15,
    }}
  />

</View>


<View style={styles.sectionHeader}>

  <View style={styles.sectionAccent} />

  <Text style={styles.sectionTitle}>
    Recent Announcements
  </Text>

  <View style={{ flex: 1 }} />

<Text style={styles.sectionCount}>
  {announcementCount} Total
</Text>

</View>

{loadingAnnouncements ? (

  <Text
    style={{
      color: "#94A3B8",
      textAlign: "center",
      marginTop: 40,
      marginBottom: 40,
    }}
  >
    Loading announcements...
  </Text>

) : announcements.length === 0 ? (

  <Text
    style={{
      color: "#94A3B8",
      textAlign: "center",
      marginTop: 40,
      marginBottom: 40,
    }}
  >
    No announcements available.
  </Text>

) : (

filteredAnnouncements.map((item) => (

    <View
      key={item.id}
      style={styles.announcementCard}
    >

      <View style={styles.announcementHeader}>

        <View style={styles.announcementIcon}>

          <MaterialCommunityIcons
            name="bullhorn"
            size={22}
            color="#3B82F6"
          />

        </View>

        <View
          style={{
            flex: 1,
            marginLeft: 14,
          }}
        >

          <Text style={styles.announcementTitle}>
            {item.title}
          </Text>

<Text style={styles.announcementAudience}>
  {(item.priority ?? "Normal").toUpperCase()} Priority
</Text>

<Text
  style={{
    color: "#CBD5E1",
    fontSize: 13,
    marginTop: 8,
    lineHeight: 20,
  }}
  numberOfLines={2}
>
  {item.message}
</Text>


        </View>

        <View style={styles.deliveredBadge}>

<Text style={styles.deliveredText}>
  {item.is_active ? "Active" : "Inactive"}
</Text>

        </View>

      </View>

<View style={styles.announcementFooter}>

  <Text style={styles.announcementDate}>
    {new Date(item.created_at).toLocaleDateString()}
  </Text>

  <View style={styles.footerRight}>

<TouchableOpacity
      style={{
        flexDirection: "row",
        alignItems: "center",
        marginRight: 12,
      }}
      onPress={() => {
        setSelectedAnnouncement(item);
        setViewVisible(true);
      }}
>

      <MaterialCommunityIcons
        name="eye-outline"
        size={18}
        color="#3B82F6"
      />

      <Text
        style={{
          color: "#3B82F6",
          fontSize: 13,
          fontWeight: "700",
          marginLeft: 4,
        }}
      >
        View
      </Text>
    </TouchableOpacity>

    <View
      style={[
        styles.deliveredBadge,
        {
          backgroundColor: item.is_active
            ? "rgba(34,197,94,0.15)"
            : "rgba(239,68,68,0.15)",
        },
      ]}
    >
      <Text
        style={[
          styles.deliveredText,
          {
            color: item.is_active
              ? "#22C55E"
              : "#EF4444",
          },
        ]}
      >
        {item.is_active ? "ACTIVE" : "INACTIVE"}
      </Text>
    </View>

  </View>

</View>



    </View>

  ))

)}

<Modal
  visible={viewVisible}
  transparent
  animationType="fade"
  onRequestClose={() => setViewVisible(false)}
>

  <View
    style={{
      flex: 1,
      backgroundColor: "rgba(0,0,0,0.65)",
      justifyContent: "center",
      padding: 24,
    }}
  >

    <View
      style={{
        backgroundColor: "#182234",
        borderRadius: 22,
        padding: 22,
      }}
    >

      <Text
        style={{
          color: "#FFFFFF",
          fontSize: 20,
          fontWeight: "800",
        }}
      >
        {selectedAnnouncement?.title}
      </Text>

      <Text
        style={{
          color: "#94A3B8",
          marginTop: 12,
          lineHeight: 22,
        }}
      >
        {selectedAnnouncement?.message}
      </Text>

      <Text
        style={{
          color: "#D4AF37",
          marginTop: 18,
          fontWeight: "700",
        }}
      >
        Priority: {selectedAnnouncement?.priority}
      </Text>

      <TouchableOpacity
        onPress={() => setViewVisible(false)}
        style={{
          marginTop: 24,
          backgroundColor: "#2563EB",
          paddingVertical: 14,
          borderRadius: 14,
          alignItems: "center",
        }}
      >

        <Text
          style={{
            color: "#FFFFFF",
            fontWeight: "700",
          }}
        >
          Close
        </Text>

      </TouchableOpacity>

    </View>

  </View>

</Modal>


      </ScrollView>

    </SafeAreaView>

  );

}


const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#0F172A",
    paddingHorizontal: 18,
  },

  heroCard: {
    flexDirection: "row",
    alignItems: "center",

    backgroundColor: "#172235",

    borderRadius: 22,

    padding: 20,

    marginTop: 20,
    marginBottom: 20,

    borderWidth: 1,
    borderColor: "#2B3B56",
  },

  heroIcon: {
    width: 58,
    height: 58,

    borderRadius: 29,

    backgroundColor: "#2563EB",

    justifyContent: "center",
    alignItems: "center",
  },

  heroTitle: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "800",
  },

  heroSubtitle: {
    color: "#94A3B8",
    fontSize: 12,
    marginTop: 4,
    lineHeight: 20,
  },

  createButton: {
    flexDirection: "row",
    alignItems: "center",

    backgroundColor: "#2563EB",

    borderRadius: 18,

    padding: 18,

    marginBottom: 22,
  },

  createButtonTitle: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
  },

  createButtonSubtitle: {
    color: "rgba(255,255,255,0.75)",
    fontSize: 13,
    marginTop: 2,
  },

  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",

    marginBottom: 24,
  },

  statCard: {
    width: "48%",

    backgroundColor: "#182234",

    borderRadius: 18,

    paddingVertical: 18,

    alignItems: "center",

    marginBottom: 14,

    borderWidth: 1,
    borderColor: "#2B3B56",
  },

  statValue: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "800",
    marginTop: 10,
  },

  statLabel: {
    color: "#94A3B8",
    fontSize: 10,
    marginTop: 6,
  },

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 18,
  },

  sectionAccent: {
    width: 4,
    height: 22,
    borderRadius: 3,
    backgroundColor: "#D4AF37",
    marginRight: 10,
  },

  sectionTitle: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "800",
  },

  sectionCount: {
    color: "#94A3B8",
    fontSize: 10,
    fontWeight: "600",
  },

  announcementCard: {
    backgroundColor: "#182234",

    borderRadius: 20,

    padding: 18,

    marginBottom: 16,

    borderWidth: 1,
    borderColor: "#2B3B56",

    shadowColor: "#000",
    shadowOpacity: 0.18,
    shadowRadius: 10,
    shadowOffset: {
      width: 0,
      height: 5,
    },

    elevation: 6,
  },

  announcementHeader: {
    flexDirection: "row",
    alignItems: "center",
  },

  announcementIcon: {
    width: 40,
    height: 40,

    borderRadius: 24,

    backgroundColor: "rgba(59,130,246,0.12)",

    justifyContent: "center",
    alignItems: "center",
  },

  announcementTitle: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "800",
  },

  announcementAudience: {
    color: "#94A3B8",
    fontSize: 10,
    marginTop: 4,
  },

  deliveredBadge: {
    flexDirection: "row",
    alignItems: "center",

    backgroundColor: "rgba(34,197,94,0.12)",

    borderRadius: 20,

    paddingHorizontal: 10,
    paddingVertical: 6,
  },

  deliveredText: {
    color: "#22C55E",
    fontSize: 11,
    fontWeight: "700",
    marginLeft: 4,
  },

  announcementFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",

    marginTop: 18,

    paddingTop: 14,

    borderTopWidth: 1,
    borderTopColor: "#2B3B56",
  },

  announcementDate: {
    color: "#94A3B8",
    fontSize: 10,
  },

  footerRight: {
    flexDirection: "row",
    alignItems: "center",
  },

  viewText: {
    color: "#2563EB",
    fontSize: 13,
    fontWeight: "700",
    marginRight: 4,
  },

});
