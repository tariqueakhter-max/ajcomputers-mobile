import React from "react";

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

import {
  MaterialCommunityIcons,
} from "@expo/vector-icons";

import { formatCurrency } from "../../../utils/currency";

type Props = {
  todayCollection: number;
  totalDue: number;
  totalCustomers: number;
  activeCustomers: number;
  onSearchPress?: () => void;
};


export default function HeroCard({
  todayCollection,
  totalDue,
  totalCustomers,
  activeCustomers,
  onSearchPress,
}: Props) {

  const hour = new Date().getHours();

  const greeting =
    hour < 12
      ? "Good Morning"
      : hour < 17
      ? "Good Afternoon"
      : "Good Evening";

return (

<View style={styles.card}>

  <View style={styles.header}>

    <View style={styles.left}>

      <View style={styles.companyRow}>

  <Text style={styles.company}>
    AJCOMPUTERS
  </Text>

  <TouchableOpacity
    style={styles.searchButton}
    onPress={onSearchPress}
  >
    <MaterialCommunityIcons
      name="magnify"
      size={18}
      color="#FFFFFF"
    />
  </TouchableOpacity>

</View>


      <Text style={styles.subtitle}>
        Cable & Broadband Services
      </Text>

      <Text style={styles.greeting}>
        {greeting} 👋
      </Text>

      </View>
 
  </View>

  <View style={styles.topDivider} />

  <View style={styles.statsRow}>

    <View style={styles.statItem}>

      <MaterialCommunityIcons
        name="cash"
        size={18}
        color="#22C55E"
      />

      <Text style={styles.statTitle}>
        TODAY
      </Text>

      <Text
  adjustsFontSizeToFit
  minimumFontScale={0.7}
  numberOfLines={1}
  style={styles.collection}
>

        {formatCurrency(todayCollection)}
      </Text>

    </View>

    <View style={styles.statItem}>

      <MaterialCommunityIcons
        name="wallet"
        size={18}
        color="#EF4444"
      />

      <Text style={styles.statTitle}>
        DUE
      </Text>

      <Text
  adjustsFontSizeToFit
  minimumFontScale={0.7}
  numberOfLines={1}
  style={styles.due}
>

        {formatCurrency(totalDue)}
      </Text>

    </View>

    <View style={styles.statItem}>

      <MaterialCommunityIcons
        name="account-group"
        size={18}
        color="#3B82F6"
      />

      <Text style={styles.statTitle}>
        CUSTOMERS
      </Text>

      <Text style={styles.white}>
        {totalCustomers}
      </Text>

    </View>

    <View style={styles.statItem}>

      <MaterialCommunityIcons
        name="account-check"
        size={18}
        color="#22C55E"
      />

      <Text style={styles.statTitle}>
        ACTIVE
      </Text>

      <Text style={styles.green}>
        {activeCustomers}
      </Text>

    </View>

  </View>

</View>

);



}

const styles = StyleSheet.create({

card: {
  backgroundColor: "#111827",

  borderRadius: 18,

  marginHorizontal: 16,

  marginTop: 8,

  marginBottom: 8,

  paddingVertical: 12,
paddingHorizontal: 14,

  borderWidth: 1,
  borderColor: "#24364E",
},

left:{
  flex:1,
},

header:{
  flexDirection:"row",
  alignItems:"center",
  justifyContent:"space-between",
},

companyRow:{
  flexDirection:"row",
  justifyContent:"space-between",
  alignItems:"center",
},

company:{
  color:"#FFF",
  fontSize:15,
  fontWeight:"800",
  letterSpacing:0.3,
},

subtitle:{
  color:"#94A3B8",
  marginTop:2,
  fontSize:10,
},

greeting:{
  marginTop:5,
  color:"#FFF",
  fontSize:12,
  fontWeight:"700",
},

searchButton:{
  width:40,
  height:40,
  borderRadius:17,
  backgroundColor:"#1E3A8A",
  justifyContent:"center",
  alignItems:"center",
  borderWidth:1,
  borderColor:"#3B82F6",
},

topDivider:{
  height:1,
  backgroundColor:"#22324A",
  marginVertical:8,
},


statsRow: {
  flexDirection: "row",

  justifyContent: "space-between",

  marginTop: 4,
},


statItem:{
  flex:1,
  alignItems:"center",
  paddingHorizontal:4,
},

statTitle: {
  color: "#94A3B8",

  fontSize: 8,

  marginTop: 2,

  fontWeight: "600",
},

collection:{
  color:"#22C55E",
  fontSize:14,
  fontWeight:"800",
},

due:{
  color:"#EF4444",
  fontSize:15,
  fontWeight:"800",
},


white:{
  color:"#FFF",
  fontSize:15,
  fontWeight:"800",
},


green:{
  color:"#22C55E",
  fontSize:15,
  fontWeight:"800",
},

});