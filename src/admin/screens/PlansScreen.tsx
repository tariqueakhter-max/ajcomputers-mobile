import React, {
  useEffect,
  useState,
} from "react";

import {
  SafeAreaView,
  TextInput,
  RefreshControl,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { getPlans } from "../services/billing";

import {
  MaterialCommunityIcons,
} from "@expo/vector-icons";

import {
  useNavigation,
} from "@react-navigation/native";

import { formatCurrency } from "../../utils/currency";

export default function PlansScreen() {
const navigation =
  useNavigation<any>();

  const [plans, setPlans] = useState<any[]>([]);

const [search, setSearch] = useState("");

const [refreshing, setRefreshing] =
  useState(false);

  useEffect(() => {
    loadPlans();
  }, []);


async function loadPlans() {

  const data = await getPlans();

  setPlans(data);

}

async function refresh() {

  setRefreshing(true);

  await loadPlans();

  setRefreshing(false);

}

  return (

    <SafeAreaView style={styles.container}>

<TextInput
  style={styles.search}
  placeholder="Search plans..."
  placeholderTextColor="#94A3B8"
  value={search}
  onChangeText={setSearch}
/>

<Text
  style={{
    color: "#94A3B8",
    marginBottom: 12,
  }}
>
  {plans.length} Plans
</Text>


      <FlatList
        data={
  plans.filter(plan =>
    plan.name
      ?.toLowerCase()
      .includes(
        search.toLowerCase()
      )
  )
}

ListEmptyComponent={
  <View
    style={{
      alignItems: "center",
      marginTop: 80,
    }}
  >
    <MaterialCommunityIcons
      name="wifi-off"
      size={64}
      color="#475569"
    />

    <Text
      style={{
        color: "#94A3B8",
        marginTop: 12,
      }}
    >
      No plans found
    </Text>
  </View>
}

refreshControl={
  <RefreshControl
    refreshing={refreshing}
    onRefresh={refresh}
    tintColor="#2563EB"
  />
}

        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (

          <View style={styles.card}>

            <View>

              <Text style={styles.name}>
                {item.name}
              </Text>

              <Text style={styles.details}>
               {formatCurrency(item.price)} • {item.validity_days} Days
              </Text>

            </View>

            <TouchableOpacity
  style={styles.edit}
  onPress={() =>
  navigation.navigate("EditPlan", {
    planId: item.id,
  })
}
>


              <MaterialCommunityIcons
  name="pencil"
  size={20}
  color="#FFFFFF"
/>


            </TouchableOpacity>

          </View>

        )}
      />

      <TouchableOpacity
  style={styles.fab}
  onPress={() => {
  console.log("FAB PRESSED");
  navigation.navigate("AddPlan");
}}
>


        <MaterialCommunityIcons
  name="plus"
  size={34}
  color="#FFFFFF"
/>


      </TouchableOpacity>

    </SafeAreaView>

  );

}

const styles = StyleSheet.create({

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

container:{
flex:1,
backgroundColor:"#0F172A",
padding:16,
},

card:{
backgroundColor:"#1E293B",
borderRadius:16,
padding:16,
marginBottom:12,
flexDirection:"row",
justifyContent:"space-between",
alignItems:"center",
},

name:{
color:"#FFF",
fontSize:17,
fontWeight:"700",
},

details:{
color:"#94A3B8",
marginTop:4,
},

edit:{
backgroundColor:"#2563EB",
paddingHorizontal:16,
paddingVertical:8,
borderRadius:10,
},

editText:{
color:"#FFF",
fontWeight:"700",
},

fab:{
position:"absolute",
right:24,
bottom:24,
width:60,
height:60,
borderRadius:30,
backgroundColor:"#2563EB",
justifyContent:"center",
alignItems:"center",
elevation:6,
},

plus:{
color:"#FFF",
fontSize:34,
fontWeight:"700",
},

});