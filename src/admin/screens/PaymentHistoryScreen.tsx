import {
  subscribePayments,
  unsubscribeChannel,
} from "../services/realtimeService";

import React, {
  useEffect,
  useState,
} from "react";

import {
  SafeAreaView,
  FlatList,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  RefreshControl,
} from "react-native";


import {
  useRoute,
} from "@react-navigation/native";

import {
  getCustomerPayments,
  getAllPayments,
} from "../services/billing";


import {
useNavigation,
} from "@react-navigation/native";

import {
  formatDateTime,
} from "../../utils/dateUtils";

export default function PaymentHistoryScreen() {

  const route = useRoute<any>();

const navigation =
useNavigation<any>();

const customerId =
  route.params?.customerId;

const [payments,setPayments] =
    useState<any[]>([]);

const [refreshing,setRefreshing] =
    useState(false);

const totalPaid =
  (payments ?? []).reduce(
    (sum,item)=>

      sum +
      Number(item.amount),

    0

  );

useEffect(() => {

  loadPayments();

  let refreshTimer: ReturnType<typeof setTimeout>;

  const paymentChannel =
    subscribePayments(() => {

      clearTimeout(refreshTimer);

      refreshTimer = setTimeout(() => {

        loadPayments();

      }, 300);

    });

  return () => {

    clearTimeout(refreshTimer);

    unsubscribeChannel(paymentChannel);

  };

}, []);


async function loadPayments() {

  try {

    let data;

    if (customerId) {

      data = await getCustomerPayments(
        customerId
      );

    } else {

      data = await getAllPayments();

    }

    const latest = data ?? [];

setPayments(latest);


  } catch (e) {

    console.log(e);

  }

}

async function refresh(){

  setRefreshing(true);

  await loadPayments();

  setRefreshing(false);

}


  return(

<SafeAreaView style={styles.container}>

<FlatList

refreshControl={
<RefreshControl
refreshing={refreshing}
onRefresh={refresh}
/>
}

ListHeaderComponent={

<View
style={styles.summaryCard}
>

<Text
style={styles.summaryTitle}
>

Total Payments

</Text>

<Text
style={styles.summaryAmount}
>

₹{totalPaid.toLocaleString()}

</Text>

<Text
style={styles.summaryCount}
>

{payments.length} Payment
{payments.length === 1 ? "" : "s"}

</Text>

</View>

}

data={payments ?? []}

keyExtractor={(item)=>
String(item.id)
}

renderItem={({item})=>(

<TouchableOpacity

style={styles.card}

onPress={()=>

navigation.navigate(

"PaymentReceipt",

{

payment:item,

}

)

}

>


<View
style={{
flexDirection:"row",
justifyContent:"space-between",
alignItems:"center",
}}
>

<View>

<Text style={styles.amount}>
₹{Number(item.amount).toLocaleString()}
</Text>

{item.customer_name && (

<Text
style={styles.customerName}
>

{item.customer_name}

</Text>

)}

<Text style={styles.date}>
  {formatDateTime(item.payment_date)}
</Text>

<View
style={[
styles.modeBadge,
{
backgroundColor:
item.payment_mode === "Cash"
? "#14532D"
: item.payment_mode === "UPI"
? "#1E3A8A"
: item.payment_mode === "Online"
? "#581C87"
: "#334155",
},
]}
>

<Text style={styles.modeText}>
{item.payment_mode}
</Text>

</View>

</View>

<View
style={styles.receiptBadge}
>

<Text
style={styles.receiptText}
>

View Receipt

</Text>

</View>

</View>


</TouchableOpacity>
)}

ListEmptyComponent={

<Text style={styles.empty}>

No Payments Found

</Text>

}

/>

</SafeAreaView>

  );

}

const styles=StyleSheet.create({

container:{
flex:1,
backgroundColor:"#0F172A",
padding:16,
},

card:{
backgroundColor:"#1E293B",
borderRadius:16,
padding:18,
marginBottom:12,
},

amount:{
color:"#22C55E",
fontSize:22,
fontWeight:"800",
},

date:{
color:"#CBD5E1",
marginTop:6,
},

mode:{
color:"#94A3B8",
marginTop:4,
},

empty:{
marginTop:80,
textAlign:"center",
color:"#94A3B8",
fontSize:16,
},

summaryCard:{
backgroundColor:"#1E293B",
borderRadius:20,
padding:22,
marginBottom:20,
borderWidth:1,
borderColor:"#334155",
},

summaryTitle:{
color:"#94A3B8",
fontSize:16,
},

summaryAmount:{
color:"#22C55E",
fontSize:34,
fontWeight:"800",
marginTop:8,
},

summaryCount:{
color:"#CBD5E1",
marginTop:6,
fontSize:15,
},

receiptBadge:{
backgroundColor:"#2563EB",
paddingHorizontal:14,
paddingVertical:8,
borderRadius:20,
},

receiptText:{
color:"#FFFFFF",
fontWeight:"700",
fontSize:13,
},

customerName:{
color:"#FFFFFF",
fontSize:16,
fontWeight:"700",
marginTop:6,
},

modeBadge:{
alignSelf:"flex-start",
paddingHorizontal:12,
paddingVertical:5,
borderRadius:20,
marginTop:8,
},

modeText:{
color:"#FFFFFF",
fontWeight:"700",
fontSize:13,
},

});