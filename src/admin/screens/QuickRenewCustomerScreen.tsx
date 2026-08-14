import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
} from "react-native";

import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

import { getCustomers } from "../services/customerService";
import { handleError } from "../../services/errorHandler";

export default function QuickReceivePaymentScreen() {
  const navigation = useNavigation<any>();

  const [customers, setCustomers] = useState<any[]>([]);
  const [filtered, setFiltered] = useState<any[]>([]);
  const [searched, setSearched] = useState(false);
  const [search, setSearch] = useState("");
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    loadCustomers();
  }, []);

  async function loadCustomers() {
    try {
      const data = await getCustomers();
      setCustomers(data);
      } catch (e) {
      setLoadError(
        handleError(
          "CUSTOMERS",
          e,
          "Unable to load customers."
        )
      );
    }
  }

function onSearch(text: string) {

  setSearch(text);

  if (text.trim().length < 2) {

    setFiltered([]);

    setSearched(false);

    return;

  }

  setSearched(true);

  const q = text.toLowerCase();

  setFiltered(

    customers.filter((c) => {

  const name = (c.customer_name ?? "").toLowerCase();
  const id = String(c.customer_id ?? "").toLowerCase();
  const mobile = String(c.mobile_number ?? "");

  return (
    name.includes(q) ||
    id.includes(q) ||
    mobile.includes(q)
  );

})


  );

}

  return (
    <SafeAreaView style={styles.container}>

      <Text style={styles.title}>
        <View style={styles.header}>

<MaterialCommunityIcons
name="calendar-refresh"
size={28}
color="#3B82F6"
/>

<Text style={styles.title}>
Renew Customer
</Text>

</View>

      </Text>

      <View style={styles.searchBox}>

        <MaterialCommunityIcons
          name="magnify"
          size={22}
          color="#94A3B8"
        />

        <TextInput
          style={styles.input}
          placeholder="Search customer..."
          placeholderTextColor="#64748B"
          value={search}
          onChangeText={onSearch}
        />

      </View>

      {loadError ? (

<Text style={styles.hint}>

{loadError}

</Text>

) : !searched ? (

<Text style={styles.hint}>

Type at least 2 characters to search

</Text>

) : (

<FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (

          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              navigation.navigate("RenewCustomer", {
    customerId: item.id,
})


            }
          >

            <View style={styles.topRow}>

  <Text
    numberOfLines={1}
    style={styles.name}
  >
    {item.customer_name}
  </Text>

<Text style={styles.due}>
  ₹{Number(item.total_due_amount).toLocaleString()} Due
</Text>

</View>

<Text style={styles.id}>
  ID : {item.customer_id}
</Text>

<Text style={styles.mobile}>
  📱 {item.mobile_number}
</Text>

<View style={styles.bottomRow}>

  <View />

  <View style={styles.receiveChip}>

    <MaterialCommunityIcons
      name="calendar-refresh"
      size={14}
      color="#FFFFFF"
    />

    <Text style={styles.receiveText}>
      RENEW
    </Text>

  </View>

</View>

          </TouchableOpacity>

        )}
      />
)}


    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

container:{
flex:1,
backgroundColor:"#08111F",
padding:16,
},

title:{
color:"#FFF",
fontSize:24,
fontWeight:"800",
marginBottom:16,
},

searchBox:{
height:50,
backgroundColor:"#172235",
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
fontSize:15,
},

card:{
backgroundColor:"#172235",
borderRadius:14,
padding:14,
marginBottom:10,
borderWidth:1,
borderColor:"#24364E",
},

name:{
color:"#FFF",
fontSize:16,
fontWeight:"700",
},

id:{
color:"#60A5FA",
marginTop:4,
},

mobile:{
color:"#94A3B8",
marginTop:2,
},

due:{
  color:"#3B82F6",
  fontSize:18,
  fontWeight:"800",
},

hint:{

color:"#94A3B8",

textAlign:"center",

marginTop:40,

fontSize:14,

},

topRow:{
  flexDirection:"row",
  justifyContent:"space-between",
  alignItems:"center",
},

bottomRow:{
  flexDirection:"row",
  justifyContent:"space-between",
  alignItems:"center",
  marginTop:10,
},

receiveChip:{
  flexDirection:"row",
  alignItems:"center",
  backgroundColor:"#2563EB",
  paddingHorizontal:10,
  paddingVertical:5,
  borderRadius:20,
},

receiveText:{
  color:"#FFFFFF",
  fontSize:11,
  fontWeight:"700",
  marginLeft:4,
},

header:{
flexDirection:"row",
alignItems:"center",
marginBottom:16,
},

title:{
color:"#FFF",
fontSize:22,
fontWeight:"800",
marginLeft:10,
},

});