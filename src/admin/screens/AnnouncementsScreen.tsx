import React from "react";

import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { useNavigation } from "@react-navigation/native";

import {
  MaterialCommunityIcons,
} from "@expo/vector-icons";

export default function AnnouncementsScreen() {

  const navigation = useNavigation<any>();

  return (

    <SafeAreaView style={styles.container}>

      <ScrollView
        showsVerticalScrollIndicator={false}
      >

        <View
  style={{
    flexDirection: "row",
    alignItems: "center",
    marginTop: 20,
  }}
>
  <MaterialCommunityIcons
    name="bullhorn"
    size={30}
    color="#2563EB"
  />

  <Text
    style={[
      styles.title,
      {
        marginTop: 0,
        marginLeft: 12,
      },
    ]}
  >
    Announcements
  </Text>
</View>


        <Text style={styles.subtitle}>
          Send announcements and reminders to customers.
        </Text>

        <TouchableOpacity
          style={styles.newButton}
          onPress={() =>
            navigation.navigate(
              "CreateAnnouncement"
            )
          }
        >

          <View
  style={{
    flexDirection: "row",
    alignItems: "center",
  }}
>
  <MaterialCommunityIcons
    name="plus-circle"
    size={22}
    color="#FFFFFF"
  />

  <Text
    style={[
      styles.newButtonText,
      {
        marginLeft: 8,
      },
    ]}
  >
    New Announcement
  </Text>
</View>


        </TouchableOpacity>

        <View
  style={{
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 18,
  }}
>
  <Text style={styles.section}>
    Recent Announcements
  </Text>

  <Text
    style={{
      color: "#94A3B8",
      fontSize: 13,
    }}
  >
    3 Total
  </Text>
</View>


        <View style={styles.card}>

          <View
  style={{
    flexDirection: "row",
    alignItems: "center",
  }}
>
  <MaterialCommunityIcons
    name="wifi"
    size={20}
    color="#2563EB"
  />

  <Text
    style={[
      styles.cardTitle,
      {
        marginLeft: 10,
      },
    ]}
  >
    Broadband Maintenance
  </Text>
</View>


          <Text style={styles.cardBody}>
            Sent to All Customers
          </Text>

          <Text style={styles.cardDate}>
            Today • 09:00 AM
          </Text>

        </View>

        <View style={styles.card}>

          <View
  style={{
    flexDirection: "row",
    alignItems: "center",
  }}
>
  <MaterialCommunityIcons
    name="cash"
    size={20}
    color="#22C55E"
  />

  <Text
    style={[
      styles.cardTitle,
      {
        marginLeft: 10,
      },
    ]}
  >
    Payment Reminder
  </Text>
</View>


          <Text style={styles.cardBody}>
            Sent to Due Customers
          </Text>

          <Text style={styles.cardDate}>
            Yesterday
          </Text>

        </View>

        <View style={styles.card}>

          <View
  style={{
    flexDirection: "row",
    alignItems: "center",
  }}
>
  <MaterialCommunityIcons
    name="rocket-launch"
    size={20}
    color="#F59E0B"
  />

  <Text
    style={[
      styles.cardTitle,
      {
        marginLeft: 10,
      },
    ]}
  >
    Network Upgrade
  </Text>
</View>


          <Text style={styles.cardBody}>
            Sent to Selected Customers
          </Text>

          <Text style={styles.cardDate}>
            3 Days Ago
          </Text>

        </View>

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

  title: {
    color: "#FFFFFF",
    fontSize: 30,
    fontWeight: "800",
    marginTop: 20,
  },

  subtitle: {
    color: "#94A3B8",
    marginTop: 8,
    marginBottom: 22,
    fontSize: 15,
  },

  newButton: {
    backgroundColor: "#2563EB",
    borderRadius: 18,
    paddingVertical: 18,
    alignItems: "center",
    marginBottom: 28,
  },

  newButtonText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 18,
  },

  section: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 18,
  },

  card: {
    backgroundColor: "#1E293B",
    borderRadius: 18,
    padding: 18,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#334155",
  },

  cardTitle: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "700",
  },

  cardBody: {
    color: "#CBD5E1",
    marginTop: 8,
    fontSize: 15,
  },

  cardDate: {
    color: "#94A3B8",
    marginTop: 12,
    fontSize: 13,
  },

});