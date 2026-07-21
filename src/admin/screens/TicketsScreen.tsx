import {
  formatDisplayDate,
} from "../../services/dateService";

import React, { useEffect, useState } from "react";
import {
  SafeAreaView,
  Linking,
  TextInput,
  FlatList,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  RefreshControl,
} from "react-native";

import {
  getTickets,
  resolveTicket,
} from "../services/ticketService";

import { useNavigation } from "@react-navigation/native";
import { useToast } from "../../context/ToastContext";

import {
  MaterialCommunityIcons,
} from "@expo/vector-icons";

import {
  subscribeTickets,
  unsubscribeChannel,
} from "../services/realtimeService";

export default function TicketsScreen() {
  const navigation = useNavigation<any>();
  const [tickets, setTickets] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [refreshing, setRefreshing] = useState(false);
const { showToast } = useToast();

useEffect(() => {
  loadTickets();

  const channel = subscribeTickets(() => {
    loadTickets();
  });

  return () => {
    unsubscribeChannel(channel);
  };
}, []);


  async function loadTickets() {
    try {
      const data = await getTickets();
      setTickets(data);
    } catch (err) {
console.error(err);
    }
  }

function callCustomer(phone?: string) {

  if (!phone) {
    return;
  }

  Linking.openURL(
    `tel:${phone}`
  );

}

async function markResolved(
  ticketId: string
) {

  try {

    await resolveTicket(ticketId);

    showToast(
      "Ticket resolved",
      "success"
    );

    loadTickets();

  } catch {

    showToast(
      "Unable to resolve ticket",
      "error"
    );

  }

}

  async function refresh() {
    setRefreshing(true);
    await loadTickets();
    setRefreshing(false);
  }

  function badgeColor(status: string) {
    switch (status) {
      case "Open":
        return "#ef4444";
      case "In Progress":
        return "#f59e0b";
      case "Resolved":
        return "#16a34a";
      case "Closed":
        return "#64748b";
      default:
        return "#2563eb";
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>
        Support Tickets
      </Text>

<TextInput
  style={styles.search}
  placeholder="Search customer or subject..."
  placeholderTextColor="#94A3B8"
  value={search}
  onChangeText={setSearch}
/>


      <FlatList
        data={
  tickets.filter(ticket => {

const text =
  `${ticket.customer_name ?? ""} ${ticket.subject ?? ""}`
    .toLowerCase();


    return text.includes(
      search.toLowerCase()
    );

  })
}

        keyExtractor={(item) => item.id}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={refresh}
            tintColor="#3b82f6"
          />
        }
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card}>

            <View style={styles.header}>

              <View style={{ flex: 1 }}>
                <Text style={styles.customer}>
                  {item.customer_name}
                </Text>

                <Text style={styles.ticket}>
                  #{item.id}
                </Text>
              </View>

              <View
                style={[
                  styles.badge,
                  {
                    backgroundColor: badgeColor(item.status),
                  },
                ]}
              >
                <Text style={styles.badgeText}>
                  {item.status}
                </Text>
              </View>

            </View>

            <Text style={styles.subject}>
              {item.subject}
            </Text>

            <Text
              numberOfLines={2}
              style={styles.message}
            >
              {item.message}
            </Text>

            <View style={styles.footer}>
              <Text style={styles.date}>
                {formatDisplayDate(item.created_at)}

              </Text>

<View style={styles.actions}>

  <TouchableOpacity
  style={styles.smallButton}
  onPress={() =>
    navigation.navigate(
      "TicketDetails",
      {
        ticket: item,
      }
    )
  }
>

    <Text style={styles.smallButtonText}>
<MaterialCommunityIcons
  name="eye-outline"
  size={18}
  color="#FFFFFF"
/>
    </Text>
  </TouchableOpacity>

  <TouchableOpacity
  style={styles.smallButton}
  onPress={() =>
    callCustomer(
      item.mobile_number
    )
  }
>

    <Text style={styles.smallButtonText}>
<MaterialCommunityIcons
  name="phone"
  size={18}
  color="#FFFFFF"
/>
    </Text>
  </TouchableOpacity>

<TouchableOpacity
  disabled={item.status === "Resolved"}
  style={[
    styles.smallButton,
    {
      backgroundColor:
        item.status === "Resolved"
          ? "#64748B"
          : "#16A34A",
    },
  ]}
  onPress={() =>
    markResolved(item.id)
  }
>



    <Text style={styles.smallButtonText}>
<MaterialCommunityIcons
  name="check-circle-outline"
  size={18}
  color="#FFFFFF"
/>
    </Text>
  </TouchableOpacity>

</View>

</View>

</TouchableOpacity>

)}

      />
    </SafeAreaView>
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
  fontWeight: "700",
  marginBottom: 12,
},

search:{
  backgroundColor:"#1E293B",
  borderRadius:14,
  color:"#FFF",
  paddingHorizontal:14,
  paddingVertical:10,
  marginBottom:14,
  borderWidth:1,
  borderColor:"#334155",
},


  card: {
    backgroundColor: "#1e293b",
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#334155",

    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 10,
    shadowOffset: {
      width: 0,
      height: 5,
    },

    elevation: 8,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  customer: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },

  ticket: {
    color: "#94a3b8",
    marginTop: 4,
    fontSize: 13,
  },

  badge: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
  },

  badgeText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "700",
  },

  subject: {
    color: "#38bdf8",
    fontSize: 15,
    fontWeight: "700",
    marginTop: 18,
  },

  message: {
    color: "#cbd5e1",
    marginTop: 10,
    lineHeight: 18,
    fontSize: 13,
  },

  footer: {
    marginTop: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  date: {
    color: "#94a3b8",
    fontSize: 13,
  },

actions:{
  flexDirection:"row",
},

smallButton:{
  backgroundColor:"#2563EB",
  height:40,
  borderRadius:10,
  justifyContent:"center",
  alignItems:"center",
  marginLeft:8,
},

smallButtonText:{
  color:"#FFFFFF",
  fontSize:13,
  fontWeight:"700",
},


  button: {
    backgroundColor: "#2563eb",
    borderRadius: 14,
    paddingHorizontal: 18,
    paddingVertical: 10,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 14,
  },
});