import React from "react";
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

import useCustomerSearch from "../../../hooks/useCustomerSearch";
import { formatCurrency } from "../../../utils/currency";
import { MIN_SEARCH_LENGTH } from "../../../utils/customerSearch";

type Props = {
  title: string;
  titleIcon?: any;
  titleIconColor?: string;
  actionIcon: any;
  actionLabel: string;
  actionColor: string;
  amountColor: string;
  amountSuffix?: string;
  targetScreen: string;
};

export default function QuickCustomerSearchScreen({
  title,
  titleIcon,
  titleIconColor,
  actionIcon,
  actionLabel,
  actionColor,
  amountColor,
  amountSuffix,
  targetScreen,
}: Props) {
  const navigation = useNavigation<any>();

  const {
    filtered,
    searched,
    search,
    onSearch,
  } = useCustomerSearch();

  return (
    <SafeAreaView style={styles.container}>

      <View style={styles.header}>

        {titleIcon ? (
          <MaterialCommunityIcons
            name={titleIcon}
            size={28}
            color={titleIconColor ?? actionColor}
            style={styles.headerIcon}
          />
        ) : null}

        <Text style={styles.title}>
          {title}
        </Text>

      </View>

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

      {!searched ? (

        <Text style={styles.hint}>
          Type at least {MIN_SEARCH_LENGTH} characters to search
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
                navigation.navigate(targetScreen, {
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

                <Text style={[styles.due, { color: amountColor }]}>
                  {formatCurrency(item.total_due_amount)}
                  {amountSuffix ?? ""}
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

                <View
                  style={[
                    styles.actionChip,
                    { backgroundColor: actionColor },
                  ]}
                >

                  <MaterialCommunityIcons
                    name={actionIcon}
                    size={14}
                    color="#FFFFFF"
                  />

                  <Text style={styles.actionText}>
                    {actionLabel}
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

header:{
flexDirection:"row",
alignItems:"center",
marginBottom:16,
},

headerIcon:{
marginRight:10,
},

title:{
color:"#FFF",
fontSize:24,
fontWeight:"800",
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

actionChip:{
flexDirection:"row",
alignItems:"center",
paddingHorizontal:10,
paddingVertical:5,
borderRadius:20,
},

actionText:{
color:"#FFFFFF",
fontSize:11,
fontWeight:"700",
marginLeft:4,
},

});
