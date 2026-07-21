import PaymentReceiptModal from "../components/PaymentReceiptModal";

import React, {
  useEffect,
  useState,
} from "react";

import { supabase } from "../lib/supabase";

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
} from "react-native";


export default function PaymentHistoryScreen({
  customer,
}: any) {

const [payments, setPayments] =
  useState<any[]>([]);

const [expandedMonth, setExpandedMonth] =
  useState("");

const [search, setSearch] =
  useState("");

const [selectedYear, setSelectedYear] =
  useState<number | null>(null);

const [showYears, setShowYears] =
  useState(false);

const [
  selectedPayment,
  setSelectedPayment,
] = useState<any>(null);

useEffect(() => {
  loadPayments();
}, []);

async function loadPayments() {

  const { data } =
    await supabase
      .from("billing_payments")
      .select("*")
      .eq(
        "customer_id",
        customer.id
      )
      .order(
        "payment_date",
        {
          ascending: false,
        }

);

  const loadedPayments = data || [];

setPayments(loadedPayments);

if (loadedPayments.length > 0) {

  const latestYear =
    new Date(
      loadedPayments[0].payment_date
    ).getFullYear();

  setSelectedYear(latestYear);

}

if (loadedPayments.length > 0) {

  const first = new Date(
    loadedPayments[0].payment_date
  );

  const monthKey =
    `${first.getFullYear()}-${first.getMonth()}`;

  setExpandedMonth(monthKey);
}


}

const availableYears = [
  ...new Set(
    payments.map((payment: any) =>
      new Date(payment.payment_date).getFullYear()
    )
  ),
].sort((a, b) => b - a);


  return (

<ScrollView
style={styles.container}
contentContainerStyle={{
paddingBottom:40,
}}
>

<Text style={styles.title}>
Payment History
</Text>

<Text style={styles.subtitle}>
All your successful payments are safely stored here.
Tap any payment to instantly view or share its receipt.
</Text>

<View style={styles.searchCard}>

<Text style={styles.searchIcon}>
🔍
</Text>

<TextInput
style={styles.searchInput}
placeholder="Search amount or date..."
placeholderTextColor="#64748B"
value={search}
onChangeText={setSearch}
/>

</View>

<View>

<TouchableOpacity

style={styles.yearCard}

activeOpacity={0.9}

onPress={()=>

setShowYears(!showYears)

}

>

<Text style={styles.yearLabel}>
Year
</Text>

<Text style={styles.yearValue}>
{selectedYear} ▼
</Text>

</TouchableOpacity>

{showYears &&

<View style={styles.yearDropdown}>

{availableYears.map((year)=>(

<TouchableOpacity

key={year}

style={styles.yearItem}

onPress={()=>{

setSelectedYear(year);

setShowYears(false);

}}

>

<Text style={styles.yearItemText}>
{year}
</Text>

</TouchableOpacity>

))}

</View>

}

</View>

{payments.length === 0 && (

<View
style={{
backgroundColor:"#0F1836",
padding:24,
borderRadius:18,
alignItems:"center",
marginTop:20,
}}
>

<Text
style={{
color:"#94A3B8",
fontSize:16,
}}
>

No payments found

</Text>

</View>

)}


{Object.entries(

payments

.filter((payment:any)=>{

const paymentYear =

new Date(

payment.payment_date

).getFullYear();

if(

selectedYear &&

paymentYear !== selectedYear

){

return false;

}

if(!search.trim()){

return true;

}

const keyword =
search.toLowerCase();

return (

String(payment.amount)

.includes(keyword)

||

payment.payment_date

.toLowerCase()

.includes(keyword)

);

})

.reduce((groups: any, payment: any) => {


const date =
  new Date(payment.payment_date);

const key =
  `${date.getFullYear()}-${date.getMonth()}`;

if (!groups[key]) {
  groups[key] = [];
}

groups[key].push(payment);

return groups;

}, {})

).map(([monthKey, items]: any) => {

const monthDate =
  new Date(items[0].payment_date);

const monthName =
  monthDate.toLocaleDateString(
    "en-US",
    {
      month: "long",
      year: "numeric",
    }
  );

const monthTotal = items.reduce(
  (sum: number, payment: any) =>
    sum + Number(payment.amount || 0),
  0
);

const expanded =
  expandedMonth === monthKey;

return (

<View
key={monthKey}
style={{
marginBottom:20,
}}
>

<TouchableOpacity
  style={styles.monthHeader}
  activeOpacity={0.9}
  onPress={() =>
    setExpandedMonth(
      expanded ? "" : monthKey
    )
  }
>

<View style={{ flex: 1 }}>

<Text style={styles.monthTitle}>
{expanded ? "▼" : "▶"} {monthName}
</Text>

<Text style={styles.monthSubtitle}>
{items.length} Payment{items.length !== 1 ? "s" : ""}
</Text>

</View>

<View style={{ alignItems: "flex-end" }}>

<Text style={styles.monthTotal}>
₹{monthTotal}
</Text>

<Text style={styles.monthCount}>
Total Paid
</Text>

</View>


</TouchableOpacity>

{expanded &&

items.map((payment:any)=>(

<TouchableOpacity
  key={payment.id}
  style={styles.paymentCard}
  activeOpacity={0.9}
  onPress={() => setSelectedPayment(payment)}
>

<View style={styles.paymentLeft}>

<View style={styles.successCircle}>
  <Text style={styles.successIcon}>
    ✓
  </Text>
</View>

<View style={{ flex: 1 }}>

<Text style={styles.amount}>
₹{payment.amount}
</Text>

<Text style={styles.paymentStatus}>
Payment Successful
</Text>

<Text style={styles.date}>
{new Date(payment.payment_date).toLocaleDateString(
  "en-GB",
  {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }
)}
</Text>

</View>

</View>

<View style={styles.paymentRight}>

<View style={styles.statusBadge}>

<Text style={styles.statusText}>
{payment.source?.replace("_", " ").toUpperCase() || "ONLINE"}
</Text>

</View>

<Text style={styles.receiptLink}>
Receipt →
</Text>

</View>

</TouchableOpacity>



))

}

</View>

);

})}

<PaymentReceiptModal
visible={!!selectedPayment}
payment={selectedPayment}
customer={customer}
onClose={() =>
setSelectedPayment(null)
}
/>

</ScrollView>

  );

}

const styles = StyleSheet.create({

container:{
  flex:1,
  backgroundColor:"#071126",
  paddingHorizontal:18,
},

title:{
  color:"#FFFFFF",
  fontSize:30,
  fontWeight:"900",
  letterSpacing:-0.8,
  marginTop:18,
},

subtitle:{
  color:"#94A3B8",
  fontSize:14,
  lineHeight:22,
  marginTop:8,
  marginBottom:24,
},

searchCard:{
  backgroundColor:"#101C3F",
  borderRadius:24,
  paddingHorizontal:18,
  paddingVertical:15,

  flexDirection:"row",
  alignItems:"center",

  borderWidth:1,
  borderColor:"rgba(255,255,255,.06)",

  shadowColor:"#000",
  shadowOpacity:.25,
  shadowRadius:12,
  shadowOffset:{
    width:0,
    height:5,
  },

  elevation:8,

  marginBottom:18,
},

searchIcon:{
  fontSize:20,
  marginRight:14,
},

searchInput:{
  flex:1,
  color:"#FFFFFF",
  fontSize:15,
},

yearCard:{
  backgroundColor:"#101C3F",

  borderRadius:22,

  paddingHorizontal:18,
  paddingVertical:16,

  flexDirection:"row",
  justifyContent:"space-between",
  alignItems:"center",

  borderWidth:1,
  borderColor:"rgba(255,255,255,.06)",

  marginBottom:24,
},

yearLabel:{
  color:"#8EA3CC",
  fontSize:13,
  fontWeight:"700",
},

yearValue:{
  color:"#FFFFFF",
  fontSize:16,
  fontWeight:"900",
},

yearDropdown:{
  backgroundColor:"#101C3F",

  borderRadius:20,

  overflow:"hidden",

  borderWidth:1,
  borderColor:"rgba(255,255,255,.06)",

  marginBottom:24,
},

yearItem:{
  padding:16,

  borderBottomWidth:1,

  borderBottomColor:"rgba(255,255,255,.05)",
},

yearItemText:{
  color:"#FFFFFF",
  fontSize:15,
  fontWeight:"700",
},

monthHeader:{
  backgroundColor:"#162754",

  borderRadius:22,

  padding:18,

  flexDirection:"row",

  justifyContent:"space-between",

  alignItems:"center",

  borderWidth:1,
  borderColor:"rgba(255,255,255,.06)",

  shadowColor:"#000",

  shadowOpacity:.22,

  shadowRadius:10,

  shadowOffset:{
    width:0,
    height:4,
  },

  elevation:6,

  marginBottom:12,
},

monthTitle:{
  color:"#FFFFFF",
  fontSize:18,
  fontWeight:"900",
},

monthSubtitle:{
  color:"#8EA3CC",
  fontSize:13,
  marginTop:5,
},

monthTotal:{
  color:"#4ADE80",
  fontSize:22,
  fontWeight:"900",
},

monthCount:{
  color:"#8EA3CC",
  fontSize:12,
  marginTop:4,
},

paymentCard:{
  backgroundColor:"#101C3F",

  borderRadius:22,

  padding:18,

  marginBottom:14,

  flexDirection:"row",

  justifyContent:"space-between",

  alignItems:"center",

  borderWidth:1,

  borderColor:"rgba(255,255,255,.06)",

  shadowColor:"#000",

  shadowOpacity:.20,

  shadowRadius:8,

  shadowOffset:{
    width:0,
    height:4,
  },

  elevation:5,
},

paymentLeft:{
  flexDirection:"row",
  alignItems:"center",
  flex:1,
},

paymentRight:{
  alignItems:"flex-end",
  justifyContent:"space-between",
  height:72,
},

successCircle:{
  width:52,
  height:52,
  borderRadius:26,

  backgroundColor:"rgba(34,197,94,.14)",

  justifyContent:"center",
  alignItems:"center",

  marginRight:16,

  borderWidth:1,
  borderColor:"rgba(34,197,94,.25)",
},

successIcon:{
  color:"#22C55E",
  fontSize:24,
  fontWeight:"900",
},

amount:{
  color:"#22C55E",
  fontSize:23,
  fontWeight:"900",
},

paymentStatus:{
  color:"#D7E3FF",
  fontSize:13,
  marginTop:4,
},

date:{
  color:"#8EA3CC",
  fontSize:12,
  marginTop:6,
},

statusBadge:{
  backgroundColor:"rgba(34,197,94,.14)",

  borderRadius:20,

  paddingHorizontal:14,
  paddingVertical:7,

  borderWidth:1,
  borderColor:"rgba(34,197,94,.20)",
},

statusText:{
  color:"#22C55E",
  fontSize:11,
  fontWeight:"900",
  letterSpacing:.5,
},

receiptLink:{
  color:"#FFD66E",
  fontSize:13,
  fontWeight:"900",
  marginTop:12,
},

emptyCard:{
  backgroundColor:"#101C3F",

  borderRadius:24,

  paddingVertical:40,
  paddingHorizontal:24,

  alignItems:"center",

  borderWidth:1,
  borderColor:"rgba(255,255,255,.06)",

  shadowColor:"#000",
  shadowOpacity:.20,
  shadowRadius:8,
  shadowOffset:{
    width:0,
    height:4,
  },

  elevation:5,

  marginTop:20,
},

emptyIcon:{
  fontSize:48,
  marginBottom:14,
},

emptyTitle:{
  color:"#FFFFFF",
  fontSize:20,
  fontWeight:"900",
},

emptyText:{
  color:"#8EA3CC",
  fontSize:14,
  textAlign:"center",
  marginTop:10,
  lineHeight:22,
},

count:{
  color:"#8EA3CC",
  fontSize:12,
  marginTop:4,
},

divider:{
  height:1,
  backgroundColor:"rgba(255,255,255,.05)",
  marginVertical:12,
},

badge:{
  backgroundColor:"rgba(212,175,55,.14)",
  paddingHorizontal:12,
  paddingVertical:6,
  borderRadius:18,
},

badgeText:{
  color:"#FFD66E",
  fontWeight:"800",
  fontSize:11,
},

cardShadow:{
  shadowColor:"#000",
  shadowOpacity:.18,
  shadowRadius:8,
  shadowOffset:{
    width:0,
    height:4,
  },
  elevation:4,
},

});

