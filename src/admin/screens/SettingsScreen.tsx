import React from "react";
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

import {
  MaterialCommunityIcons,
} from "@expo/vector-icons";

import { useNavigation } from "@react-navigation/native";

import { useToast } from "../../context/ToastContext";

import {
  clearAdminSession,
} from "../services/adminAuthService";

export default function SettingsScreen() {

  const navigation = useNavigation<any>();

  const { showToast } = useToast();

  async function logout() {

try {
  await clearAdminSession();

  showToast(
    "Logged out successfully",
    "success"
  );

  navigation.reset({
    index: 0,
    routes: [{ name: "Login" }],
  });
} catch {
  showToast(
    "Unable to logout",
    "error"
  );
}

}

async function syncDatabase() {

  try {

    showToast(
      "Synchronizing database...",
      "info"
    );

    // Simulate refresh (replace with real sync later)

    await new Promise(resolve =>
      setTimeout(resolve, 1000)
    );

    showToast(
      "Database synchronized successfully",
      "success"
    );

  } catch {

    showToast(
      "Synchronization failed",
      "error"
    );

  }

}

  return (

    <SafeAreaView style={styles.container}>

      <ScrollView
        showsVerticalScrollIndicator={false}
      >

        <Text style={styles.title}>
          Settings
        </Text>

        <Text style={styles.subtitle}>
Version 1.0.0 (Build 1)
</Text>

        <View style={styles.card}>

          <Text style={styles.section}>
            General
          </Text>

          <SettingItem
  title="Admin Profile"
  icon="account-circle"
  onPress={() =>
    navigation.navigate(
      "AdminProfile"
    )
  }
/>



          <SettingItem
  title="Change Password"
  icon="lock-reset"
  onPress={() =>
    navigation.navigate(
      "AdminChangePassword"
    )
  }
/>



<SettingItem
  title="Company Information"
  icon="office-building"
  last
  onPress={() =>
    navigation.navigate("CompanyInformation")
  }
/>


        </View>

        <View style={styles.card}>

          <Text style={styles.section}>
            Management
          </Text>

          <SettingItem
  title="Broadband Plans"
  icon="wifi"
  onPress={() =>
    navigation.navigate(
      "Plans"
    )
  }
/>


          <SettingItem
  title="Notifications"
  icon="bell-outline"
  onPress={() =>
    navigation.navigate("Announcements")
  }
/>


          <SettingItem
  title="Reports Dashboard"
  icon="chart-box"
  onPress={() =>
    navigation.navigate(
      "ReportsDashboard"
    )
  }
/>

<SettingItem
  title="Tickets"
  icon="ticket-confirmation"
  onPress={() =>
    navigation.navigate("Tickets")
  }
/>

<SettingItem
  title="Backup"
  icon="database-export"
  onPress={() =>
    navigation.navigate("Backup")
  }
/>

<SettingItem
  title="Analytics"
  icon="chart-line"
  last
  onPress={() =>
    navigation.navigate("Analytics")
  }
/>
        </View>

        <View style={styles.card}>

          <Text style={styles.section}>
            System
          </Text>

<SettingItem
  title="Sync Database"
  icon="cloud-sync"
  onPress={syncDatabase}
/>


<SettingItem
  title="App Updates"
  icon="update"
  onPress={() =>
    navigation.navigate("AppUpdates")
  }
/>


<SettingItem
  title="About AJCOMPUTERS"
  icon="information-outline"
  last
  onPress={() =>
    navigation.navigate("About")
  }
/>

</View>


        <TouchableOpacity
          style={styles.logout}
          onPress={logout}
        >
          <Text style={styles.logoutText}>
            Logout
          </Text>
        </TouchableOpacity>

      </ScrollView>

    </SafeAreaView>

  );

}

type SettingItemProps = {
  title: string;
  icon: React.ComponentProps<typeof MaterialCommunityIcons>["name"];
  color?: string;
  onPress: () => void;
  last?: boolean;
};

function SettingItem({
  title,
  icon,
  color = "#2563EB",
  onPress,
  last = false,
}: SettingItemProps) {

  return (

    <TouchableOpacity
      style={[
        styles.item,
        last && {
          borderBottomWidth: 0,
        },
      ]}
      onPress={onPress}
    >

      <View style={styles.itemLeft}>

        <MaterialCommunityIcons
          name={icon}
          size={22}
          color={color}
        />

        <Text style={styles.itemText}>
          {title}
        </Text>

      </View>

      <MaterialCommunityIcons
        name="chevron-right"
        size={22}
        color="#94A3B8"
      />

    </TouchableOpacity>

  );

}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#0f172a",
    padding: 16,
  },

  title: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "800",
    marginBottom: 6,
  },

subtitle: {
  color: "#94a3b8",
  fontSize: 12,
    marginBottom: 24,
  },

card: {
  backgroundColor: "#1e293b",
  borderRadius: 16,
    borderWidth: 1,
    borderColor: "#334155",
    padding: 14,
    marginBottom: 20,
  },

  section: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 14,
  },

  item: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#334155",
  },

itemLeft:{
flexDirection:"row",
alignItems:"center",
},

  itemText: {
  color:"#fff",
  marginLeft:14,
    fontSize: 15,
    fontWeight: "600",
  },


  logout: {
    backgroundColor: "#dc2626",
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 18,
    marginTop: 12,
    marginBottom: 40,
  },

  logoutText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "800",
  },

});