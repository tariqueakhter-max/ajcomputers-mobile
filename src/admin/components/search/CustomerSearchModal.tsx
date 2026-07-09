import React, { useEffect, useState } from "react";

import {
  Modal,
  View,
  Text,
  TextInput,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from "react-native";

import { MaterialCommunityIcons } from "@expo/vector-icons";

import { getCustomers } from "../../services/customerService";

const GLOBAL_SEARCH_INDEX = [

  // Dashboard
  {
    type: "screen",
    title: "Dashboard",
    subtitle: "Home",
    icon: "view-dashboard",
    keywords: [
      "dashboard",
      "home",
      "overview",
    ],
    screen: "Dashboard",
  },

  // Customers
  {
    type: "screen",
    title: "Customers",
    subtitle: "Customer Management",
    icon: "account-group",
    keywords: [
      "customer",
      "customers",
      "subscriber",
      "client",
    ],
    screen: "Customers",
  },

  // Payments
  {
    type: "screen",
    title: "Receive Payment",
    subtitle: "Payment",
    icon: "cash-fast",
    keywords: [
      "payment",
      "receive",
      "cash",
      "money",
      "collect",
    ],
    screen: "QuickReceivePayment",
  },

  {
    type: "screen",
    title: "Payments Explorer",
    subtitle: "Collections",
    icon: "cash",
    keywords: [
      "payments",
      "history",
      "collection",
      "collections",
    ],
    screen: "PaymentsExplorer",
  },

  // Renew
  {
    type: "screen",
    title: "Renew Customer",
    subtitle: "Renewal",
    icon: "calendar-refresh",
    keywords: [
      "renew",
      "renewal",
      "expiry",
      "expired",
    ],
    screen: "QuickRenewCustomer",
  },

  // Reports
  {
    type: "screen",
    title: "Reports Dashboard",
    subtitle: "Reports",
    icon: "chart-box",
    keywords: [
      "report",
      "reports",
      "daily",
      "monthly",
      "statistics",
    ],
    screen: "ReportsDashboard",
  },

  {
    type: "screen",
    title: "Daily Report",
    subtitle: "Reports",
    icon: "calendar-today",
    keywords: [
      "daily",
      "report",
    ],
    screen: "DailyReport",
  },

  {
    type: "screen",
    title: "Monthly Report",
    subtitle: "Reports",
    icon: "calendar-month",
    keywords: [
      "monthly",
      "report",
    ],
    screen: "MonthlyReport",
  },

];

type Props = {
  visible: boolean;
  onClose: () => void;
  navigation: any;
};

export default function CustomerSearchModal({
  visible,
  onClose,
  navigation,
}: Props) {

  const [customers, setCustomers] = useState<any[]>([]);
  const [results, setResults] = useState<any[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {

    if (visible) {

      loadCustomers();

    }

  }, [visible]);

  async function loadCustomers() {

    const data = await getCustomers();

    setCustomers(data);

  }

function onSearch(text: string) {

  setSearch(text);

if (!text.trim()) {

    setResults([]);

    return;

}

  const q = text.toLowerCase();

const customerResults = customers

  .map((c) => {

    const name =
      (c.customer_name ?? "").toLowerCase();

    const id =
      String(c.customer_id ?? "").toLowerCase();

    const mobile =
      String(c.mobile_number ?? "");

    let score = -1;

    if (name === q) {

      score = 100;

    } else if (name.startsWith(q)) {

      score = 90;

    } else if (name.includes(q)) {

      score = 80;

    } else if (id.includes(q)) {

      score = 70;

    } else if (mobile.includes(q)) {

      score = 60;

    }

    return {

      type: "customer",

      title: c.customer_name,

      subtitle: c.customer_id,

      customer: c,

      score,

    };

  })

  .filter((c) => c.score >= 0)

  .sort((a, b) => b.score - a.score);


const screenResults = GLOBAL_SEARCH_INDEX
  .map((item) => {

    const title = item.title.toLowerCase();

    const subtitle = item.subtitle.toLowerCase();

    const keywords = item.keywords.join(" ").toLowerCase();

    let score = -1;

    if (title === q) {

      score = 100;

    } else if (title.startsWith(q)) {

      score = 90;

    } else if (title.includes(q)) {

      score = 80;

    } else if (subtitle.includes(q)) {

      score = 70;

    } else if (keywords.includes(q)) {

      score = 60;

    }

    return {

      ...item,

      score,

    };

  })

  .filter((item) => item.score >= 0)

  .sort((a, b) => b.score - a.score);

setResults(

  [...screenResults, ...customerResults]

    .sort((a, b) => {

      if (b.score !== a.score) {
        return b.score - a.score;
      }

      if (a.type === "customer" && b.type !== "customer") {
        return -1;
      }

      if (b.type === "customer" && a.type !== "customer") {
        return 1;
      }

      return 0;

    })

);

}

  return (

    <Modal
      visible={visible}
      animationType="slide"
      transparent
    >

      <View style={styles.overlay}>

        <View style={styles.modal}>

          <View style={styles.header}>

            <Text style={styles.title}>
              Dashboard Search
            </Text>

            <TouchableOpacity
              onPress={onClose}
            >
              <MaterialCommunityIcons
                name="close"
                size={24}
                color="#FFF"
              />
            </TouchableOpacity>

          </View>

          <View style={styles.searchBox}>

            <MaterialCommunityIcons
              name="magnify"
              size={22}
              color="#94A3B8"
            />

            <TextInput
              style={styles.input}
              placeholder="Search Dashboard..."
              placeholderTextColor="#64748B"
              value={search}
              onChangeText={onSearch}
            />

          </View>



<FlatList
  data={results}
  keyExtractor={(_, index) => index.toString()}
  keyboardShouldPersistTaps="handled"
  renderItem={({ item }) => (

    <TouchableOpacity
      style={styles.card}
      onPress={() => {

        onClose();

        if (item.type === "customer") {

          navigation.navigate(
            "CustomerDetails",
            {
              customerId: item.customer.id,
            }
          );

        } else {

          navigation.navigate(item.screen);

        }

      }}
    >

      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
        }}
      >

        <MaterialCommunityIcons
          name={
            item.type === "customer"
              ? "account"
              : item.icon
          }
          size={22}
          color="#3B82F6"
        />

        <View
          style={{
            marginLeft: 12,
            flex: 1,
          }}
        >

          <Text style={styles.name}>
            {item.title}
          </Text>

          <Text style={styles.mobile}>
            {item.subtitle}
          </Text>

        </View>

      </View>

    </TouchableOpacity>

  )}
/>

        

        </View>

      </View>

    </Modal>

  );

}

const styles = StyleSheet.create({

overlay:{
flex:1,
backgroundColor:"rgba(0,0,0,0.6)",
justifyContent:"center",
padding:18,
},

modal:{
backgroundColor:"#172235",
borderRadius:18,
maxHeight:"80%",
padding:16,
},

header:{
flexDirection:"row",
justifyContent:"space-between",
alignItems:"center",
marginBottom:16,
},

title:{
color:"#FFF",
fontSize:20,
fontWeight:"700",
},

searchBox:{
height:50,
backgroundColor:"#0F172A",
borderRadius:12,
paddingHorizontal:14,
flexDirection:"row",
alignItems:"center",
marginBottom:16,
},

input:{
flex:1,
color:"#FFF",
marginLeft:10,
},

card:{
backgroundColor:"#1E293B",
borderRadius:12,
padding:14,
marginBottom:10,
},

name:{
color:"#FFF",
fontWeight:"700",
fontSize:16,
},

id:{
color:"#60A5FA",
marginTop:3,
},

mobile:{
color:"#94A3B8",
marginTop:2,
},


});