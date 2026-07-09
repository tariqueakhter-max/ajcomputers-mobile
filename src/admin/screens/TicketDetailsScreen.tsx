import React from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
} from "react-native";

import { useRoute } from "@react-navigation/native";

export default function TicketDetailsScreen() {

  const route = useRoute<any>();

  const ticket = route.params?.ticket;

  return (

    <SafeAreaView style={styles.container}>

      <View style={styles.card}>

        <Text style={styles.title}>
          {ticket?.subject}
        </Text>

        <Info
          label="Customer"
          value={ticket?.customer_name}
        />

        <Info
          label="Status"
          value={ticket?.status}
        />

        <Info
          label="Created"
          value={ticket?.created_at}
        />

        <Info
          label="Message"
          value={ticket?.message}
        />

      </View>

    </SafeAreaView>

  );

}

function Info({ label, value }: any) {

  return (

    <View style={styles.row}>

      <Text style={styles.label}>
        {label}
      </Text>

      <Text style={styles.value}>
        {value}
      </Text>

    </View>

  );

}

const styles = StyleSheet.create({

container:{
flex:1,
backgroundColor:"#0F172A",
padding:16,
},

card:{
backgroundColor:"#1E293B",
borderRadius:16,
padding:18,
},

title:{
color:"#FFF",
fontSize:20,
fontWeight:"700",
marginBottom:20,
},

row:{
marginBottom:16,
},

label:{
color:"#94A3B8",
fontSize:12,
},

value:{
color:"#FFF",
fontSize:16,
fontWeight:"600",
marginTop:4,
},

});