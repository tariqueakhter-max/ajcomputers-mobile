import {
  subscribeRenewals,
  unsubscribeChannel,
} from "../services/realtimeService";

import React, {
  useEffect,
  useState,
} from "react";

import {
  SafeAreaView,
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from "react-native";

import {
  useRoute,
} from "@react-navigation/native";

import {
  MaterialCommunityIcons,
} from "@expo/vector-icons";

import {
getRenewals,
}
from "../services/renewalHistoryService";

import {
  formatDate,
  formatExpiryDate,
} from "../../utils/dateUtils";

export default function RenewalHistoryScreen() {

  const route = useRoute<any>();

const customerId =
route.params?.customerId;

  const [renewals, setRenewals] =
    useState<any[]>([]);

  const [refreshing, setRefreshing] =
    useState(false);

useEffect(() => {

  loadRenewals();

  let refreshTimer: ReturnType<typeof setTimeout>;

  const renewalChannel =
  subscribeRenewals(() => {

      clearTimeout(refreshTimer);

      refreshTimer = setTimeout(() => {

        loadRenewals();

      }, 300);

    });

  return () => {

    clearTimeout(refreshTimer);

    unsubscribeChannel(renewalChannel);

  };

}, []);

  async function loadRenewals() {

    try {

const data =
await getRenewals(
customerId
);

      const latest = data ?? [];

setRenewals(latest);

    } catch (e) {

      console.log(e);

    }

  }

  async function refresh() {

    setRefreshing(true);

    await loadRenewals();

    setRefreshing(false);

  }

  return (

<SafeAreaView style={styles.container}>

<FlatList

refreshControl={

<RefreshControl
refreshing={refreshing}
onRefresh={refresh}
/>

}

contentContainerStyle={{
padding:16,
}}

data={renewals}

keyExtractor={(item)=>
String(item.id)
}

ListHeaderComponent={

<View style={styles.headerCard}>

<Text style={styles.title}>

Renewal History

</Text>

<Text style={styles.subtitle}>

{renewals.length} Renewal
{renewals.length===1 ? "" : "s"}

</Text>

</View>

}

renderItem={({item})=>(

<View style={styles.card}>

<View style={styles.topRow}>

<View style={{ flex: 1 }}>

<Text
style={{
color:"#FFFFFF",
fontSize:20,
fontWeight:"800",
}}
>

{item.customer_name}

</Text>

<Text
style={{
color:"#94A3B8",
marginTop:4,
}}
>

ID : {item.customer_code}

</Text>

<Text
style={{
color:"#60A5FA",
marginTop:2,
}}
>

📞 {item.mobile_number}

</Text>

<Text
style={{
color:"#22C55E",
marginTop:10,
fontWeight:"700",
fontSize:17,
}}
>

{item.plan_name}

</Text>

</View>

<Text style={styles.price}>

₹{Number(item.plan_price).toLocaleString()}

</Text>

</View>


<View style={styles.row}>
  <Text style={styles.label}>Renewal</Text>
  <Text style={styles.value}>
    {formatDate(item.renewal_date)}
  </Text>
</View>

<View style={styles.row}>
  <Text style={styles.label}>Expiry</Text>
  <Text style={styles.value}>
    {formatExpiryDate(item.expiry_date)}
  </Text>
</View>

<View
  style={{
    marginTop: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  }}
>

  <Text
    style={{
      color:"#60A5FA",
      fontWeight:"700",
      fontSize:15,
    }}
  >
    👤 {item.renewed_by}
  </Text>

  <Text
    style={{
      color:"#22C55E",
      fontWeight:"800",
      fontSize:18,
    }}
  >
    ₹{Number(item.plan_price).toLocaleString()}
  </Text>

</View>


</View>

)}

ListEmptyComponent={

  <View style={styles.empty}>

    <MaterialCommunityIcons
      name="history"
      size={60}
      color="#475569"
    />

    <Text style={styles.emptyTitle}>
      No Renewal History
    </Text>

    <Text style={styles.emptyText}>
      This customer has not been renewed yet.
    </Text>

  </View>

}
/>

</SafeAreaView>

);

}

function InfoRow({
label,
value,
}:{
label:string;
value:any;
}){

return(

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
},

headerCard:{
backgroundColor:"#1E293B",
borderRadius:18,
padding:16,
marginBottom:18,
borderWidth:1,
borderColor:"#334155",
},

title:{
color:"#FFFFFF",
fontSize:22,
fontWeight:"800",
},

subtitle:{
color:"#94A3B8",
fontSize:13,
marginTop:6,
},

card:{
backgroundColor:"#1E293B",
borderRadius:16,
padding:14,
marginBottom:12,
borderWidth:1,
borderColor:"#334155",
},

topRow:{
flexDirection:"row",
justifyContent:"space-between",
alignItems:"center",
marginBottom:18,
},

plan:{
color:"#FFFFFF",
fontSize:20,
fontWeight:"700",
flex:1,
},

price:{
color:"#22C55E",
fontSize:22,
fontWeight:"800",
},

row:{
flexDirection:"row",
justifyContent:"space-between",
alignItems:"center",
paddingVertical:12,
borderBottomWidth:1,
borderBottomColor:"#334155",
},

label:{
color:"#94A3B8",
fontSize:14,
fontWeight:"600",
},

value:{
color:"#FFFFFF",
fontSize:15,
fontWeight:"700",
textAlign:"right",
maxWidth:"55%",
},

totalCard:{
marginTop:18,
paddingTop:18,
borderTopWidth:1,
borderTopColor:"#334155",
alignItems:"center",
},

totalLabel:{
color:"#94A3B8",
fontSize:14,
},

totalAmount:{
color:"#22C55E",
fontSize:30,
fontWeight:"800",
marginTop:8,
},

operator:{
marginTop:20,
flexDirection:"row",
alignItems:"center",
},

operatorText:{
color:"#94A3B8",
marginLeft:8,
fontSize:14,
},

operatorName:{
color:"#60A5FA",
fontWeight:"700",
marginLeft:8,
fontSize:15,
},

empty:{
paddingTop:80,
alignItems:"center",
justifyContent:"center",
},

emptyTitle:{
color:"#FFFFFF",
fontSize:22,
fontWeight:"700",
marginTop:18,
},

emptyText:{
color:"#94A3B8",
fontSize:15,
textAlign:"center",
marginTop:8,
lineHeight:22,
},

});
