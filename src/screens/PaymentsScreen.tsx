import PaymentFailedCard
from "../components/PaymentFailedCard";

import PaymentProcessingOverlay from "../components/PaymentProcessingOverlay";
import PaymentSuccessCard from "../components/PaymentSuccessCard";
import PaymentConfetti from "../components/PaymentConfetti";

import {
  success as hapticSuccess,
  error as hapticError,
} from "../services/hapticService";




import {
  Modal,
} from "react-native";

import { openRazorpayPayment }
  from "../services/paymentService";

import { supabase } from "../lib/supabase";

import React, {
  useEffect,
  useState,
} from "react";

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  RefreshControl,
  Alert,
  TouchableOpacity,
} from "react-native";


import BottomNav from "../components/BottomNav";
import PaymentSummaryCard from "../components/PaymentSummaryCard";
import PaymentOptionCard from "../components/PaymentOptionCard";
import PaymentSuccessModal from "../components/PaymentSuccessModal";
import PaymentReceiptModal from "../components/PaymentReceiptModal";
import PaymentHistoryCard from "../components/PaymentHistoryCard";


export default function PaymentsScreen({
  customer,
  setActiveTab,
  refreshCustomer,
}: any)

{


const [processing, setProcessing] =
  useState(false);

const [showConfetti, setShowConfetti] =
  useState(false);

const [showPremiumSuccess, setShowPremiumSuccess] =
  useState(false);

const [paymentError, setPaymentError] =
  useState("");

const [
  selectedPayment,
  setSelectedPayment,
] = useState<any>(null);

  
const [payments, setPayments] =
    useState<any[]>([]);

const [showSuccess, setShowSuccess] =
  useState(false);

const [
  successAmount,
  setSuccessAmount,
] = useState(0);

const [
  paymentId,
  setPaymentId,
] = useState("");

const [refreshing, setRefreshing] =
  useState(false);

const [
  customerData,
  setCustomerData,
] = useState(customer);

async function loadCustomer() {

  const { data } =
    await supabase
      .from("billing_customers")
      .select("*")
      .eq(
        "id",
        customer.id
      )
      .single();

  if (data) {
console.log(
  "PAYMENTS CUSTOMER",
  data?.total_due_amount
);
    setCustomerData(data);
  }
}

async function handlePayment(
  amount: number
) {
  try {

setProcessing(true);

    const paymentResult =
      await openRazorpayPayment({
        amount,
        customerName:
          customer.customer_name,
        mobileNumber:
          customer.mobile_number,
        customerId:
          customer.customer_id,
      });

    console.log(
      "PAYMENT SUCCESS",
      JSON.stringify(
        paymentResult,
        null,
        2
      )
    );

    if (
      paymentResult?.razorpay_payment_id
    ) {

      const currentDue =
        Number(
          customerData.total_due_amount || 0
        );

      const newDue =
        Math.max(
          0,
          currentDue - amount
        );

      const updateResult =
        await supabase
          .from("billing_customers")
          .update({
            total_due_amount: newDue,
            payment_date:
              new Date().toISOString(),
          })
          .eq(
            "id",
            customer.id
          );

      console.log(
        "CUSTOMER UPDATE",
        updateResult
      );

      const insertResult =
        await supabase
  .from("billing_payments")
  .insert({
    customer_id:
      customer.id,

    amount,

    source:
      "customer_app",

    payment_date:
  new Date()
    .toISOString()
    .split("T")[0],


    razorpay_payment_id:
      paymentResult.razorpay_payment_id,
  });


      console.log(
        "PAYMENT INSERT",
        insertResult
      );

      setSuccessAmount(amount);

setPaymentId(
  paymentResult
    .razorpay_payment_id || ""
);

setShowSuccess(true);

setProcessing(false);

setShowPremiumSuccess(true);

setShowConfetti(true);

hapticSuccess();


setTimeout(() => {

  setShowConfetti(false);

}, 4500);


await loadPayments();
await loadCustomer();

if (refreshCustomer) {
  await refreshCustomer();
}

    }

  } catch (error: any) {

    console.log(
      "PAYMENT ERROR FULL",
      JSON.stringify(
        error,
        null,
        2
      )
    );

    setProcessing(false);

const message =
  (error?.description || error?.message || "")
    .toLowerCase();

if (
  message.includes("cancel") ||
  message.includes("dismiss") ||
  message.includes("closed")
) {

  setPaymentError(
    "You cancelled the payment. No amount has been deducted."
  );

} else if (
  message.includes("network") ||
  message.includes("internet") ||
  message.includes("timeout")
) {

  setPaymentError(
    "Couldn't connect to the payment server. Please check your internet connection and try again."
  );

} else {

  setPaymentError(
    "Your payment couldn't be completed. Please try again in a few moments."
  );

}

hapticError();

  }
}

async function refreshPayments() {
  setRefreshing(true);

await loadPayments();
await loadCustomer();

  setRefreshing(false);
}

const totalPaid = payments.reduce(
  (sum, p) =>
    sum + Number(p.amount || 0),
  0
);

const latestPayment =
  payments.length > 0
    ? payments[0]
    : null;

useEffect(() => {

  loadCustomer();
  loadPayments();

  const channel =
    supabase
      .channel(
        `payments-${customer.id}`
      )
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "billing_payments",
        },
        async () => {

          await loadPayments();
          await loadCustomer();

          if (refreshCustomer) {
            await refreshCustomer();
          }

        }
      )
      .subscribe();

  return () => {
    supabase.removeChannel(
      channel
    );
  };

}, []);



function formatDate(
  dateString: string
) {
  const d = new Date(
    dateString
  );

  return d.toLocaleDateString(
    "en-GB"
  );
}

  async function loadPayments() {
    try {
      const response = await fetch(
        `https://wnjkkjbwlopgralnckhk.supabase.co/rest/v1/billing_payments?customer_id=eq.${customer.id}&select=*&order=payment_date.desc`,
        {
          headers: {
            apikey:
              process.env
                .EXPO_PUBLIC_SUPABASE_ANON_KEY ||
              "",

            Authorization: `Bearer ${
              process.env
                .EXPO_PUBLIC_SUPABASE_ANON_KEY ||
              ""
            }`,
          },
        }
      );

      const data =
        await response.json();

      const oldCount =
  payments.length;

setPayments(data || []);

if (
  data &&
  data.length > oldCount &&
  oldCount > 0
) {
  setShowSuccess(true);

  setTimeout(() => {
    setShowSuccess(false);
  }, 5000);
}

    } catch {}
  }

  return (
    <ScrollView
  style={styles.container}
  contentContainerStyle={{
    paddingTop: 12,
    paddingBottom: 160,
}}


  refreshControl={
    <RefreshControl
  refreshing={refreshing}
  onRefresh={refreshPayments}
  colors={["#D4AF37"]}
  tintColor="#D4AF37"
  progressBackgroundColor="#071126"
/>


  }
>

      <Text style={styles.title}>
        Payment Center
      </Text>


<PaymentSuccessModal
  visible={showSuccess}
  amount={successAmount}
  paymentId={paymentId}
  onClose={() =>
    setShowSuccess(false)
  }
/>


{Number(
  customerData.total_due_amount || 0
) > 0 && (

<>

<View style={styles.quickPayCard}>

<PaymentSummaryCard
  dueAmount={Number(
    customerData.total_due_amount || 0
  )}
/>

{Number(customerData.total_due_amount || 0) > 2000 && (

<View style={styles.quickRow}>

<View style={styles.quickItem}>
<PaymentOptionCard
title="50% Payment"
amount={Math.ceil(
Number(customerData.total_due_amount || 0)*0.5
)}
color="#2563EB"
onPress={()=>
handlePayment(
Math.ceil(
Number(customerData.total_due_amount || 0)*0.5
)
)}
/>
</View>

<View style={styles.quickItem}>
<PaymentOptionCard
title="75% Payment"
amount={Math.ceil(
Number(customerData.total_due_amount || 0)*0.75
)}
color="#F59E0B"
onPress={()=>
handlePayment(
Math.ceil(
Number(customerData.total_due_amount || 0)*0.75
)
)}
/>
</View>

</View>

)}

<PaymentOptionCard
title="⭐ Full Payment"
amount={Number(
customerData.total_due_amount || 0
)}
color="#16A34A"
onPress={()=>
handlePayment(
Number(
customerData.total_due_amount || 0
)
)}
/>

</View>



{showSuccess && (
  <View style={styles.successBanner}>
    <Text style={styles.successText}>
      ✓ New Payment Received
    </Text>
  </View>
)}

<View style={styles.summaryCard}>

<View style={styles.summaryRow}>

<View style={{ flex: 1 }}>
<Text style={styles.summaryLabel}>
Total Paid
</Text>

<Text style={styles.summaryAmount}>
₹{totalPaid}
</Text>
</View>

<View style={styles.summaryDivider} />

<View style={{ flex: 1 }}>
<Text style={styles.summaryLabel}>
Payments
</Text>

<Text style={styles.summaryAmount}>
{payments.length}
</Text>
</View>

</View>

{latestPayment && (

<View style={styles.lastPaymentBox}>

<Text style={styles.lastPaymentTitle}>
Latest Payment
</Text>

<Text style={styles.lastPaymentValue}>
₹{latestPayment.amount}
</Text>

<Text style={styles.lastPaymentDate}>
{formatDate(latestPayment.payment_date)}
</Text>

</View>

)}

</View>


<TouchableOpacity
  style={styles.historyCard}
  activeOpacity={0.9}
  onPress={() =>
    setActiveTab("payment-history")
  }
>

<View style={styles.historyLeft}>

<View style={styles.historyIcon}>
  <Text style={styles.historyEmoji}>
    📜
  </Text>
</View>

<View style={{ flex: 1 }}>
  <Text style={styles.historyCardTitle}>
    Payment History
  </Text>

  <Text style={styles.historyCardSubtitle}>
    Browse all {payments.length} payment
    {payments.length !== 1 ? "s" : ""}
  </Text>
</View>

</View>

<Text style={styles.historyArrow}>
  ›
</Text>

</TouchableOpacity>

</>

)}

<PaymentReceiptModal

  visible={!!selectedPayment}
  payment={selectedPayment}
  customer={customer}
  onClose={() =>
    setSelectedPayment(null)
  }
/>



<PaymentProcessingOverlay
  visible={processing}
/>

<PaymentConfetti
  show={showConfetti}
/>

<PaymentSuccessCard
  visible={showPremiumSuccess}
  amount={successAmount}
  onClose={() =>
    setShowPremiumSuccess(false)
  }
/>

<PaymentFailedCard
  visible={!!paymentError}
  message={paymentError}
  onClose={() =>
    setPaymentError("")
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
  fontSize:28,
  fontWeight:"900",
  letterSpacing:-0.8,
  marginTop:18,
  marginBottom:18,
},

count:{
  color:"#7E8CA8",
  fontSize:13,
  marginBottom:18,
},

receiptLabel:{
  color:"#8E9FC7",
  fontSize:12,
  marginTop:12,
},

receiptValue:{
  color:"#FFFFFF",
  fontSize:15,
  fontWeight:"800",
  marginTop:4,
  textAlign:"center",
},

successDescription:{
  color:"#B8C5E3",
  textAlign:"center",
  marginTop:10,
  fontSize:13,
},

successBanner:{
  backgroundColor:"#123924",
  borderWidth:1,
  borderColor:"#1CCB73",

  borderRadius:18,

  paddingVertical:12,

  marginBottom:16,

  alignItems:"center",
},

successText:{
  color:"#E8FFF3",
  fontWeight:"900",
  fontSize:14,
},

quickPayCard:{
  backgroundColor:"#0E1935",

  borderRadius:26,

  padding:18,

  marginBottom:18,

  borderWidth:1,

  borderColor:"rgba(212,175,55,0.18)",

  shadowColor:"#000",

  shadowOpacity:.28,

  shadowRadius:16,

  shadowOffset:{
    width:0,
    height:6,
  },

  elevation:10,
},

quickRow:{
  flexDirection:"row",
  justifyContent:"space-between",

  marginTop:12,
  marginBottom:12,
},

quickItem:{
  flex:1,
},

summaryCard:{
  backgroundColor:"#0E1935",

  borderRadius:22,

  padding:18,

  marginBottom:18,

  borderWidth:1,

  borderColor:"rgba(255,255,255,.06)",
},

summaryRow:{
  flexDirection:"row",

  alignItems:"center",
},

summaryDivider:{
  width:1,

  height:54,

  backgroundColor:"rgba(255,255,255,.08)",

  marginHorizontal:18,
},

summaryLabel:{
  color:"#8E9FC7",

  fontSize:12,

  fontWeight:"700",
},

summaryAmount:{
  color:"#FFFFFF",

  fontSize:27,

  fontWeight:"900",

  marginTop:6,

  letterSpacing:-0.5,
},

lastPaymentBox:{
  marginTop:16,

  backgroundColor:"#081225",

  borderRadius:18,

  padding:15,

  borderWidth:1,

  borderColor:"rgba(255,255,255,.05)",
},

lastPaymentTitle:{
  color:"#7E8CA8",

  fontSize:12,

  fontWeight:"700",
},

lastPaymentValue:{
  color:"#4ADE80",

  fontSize:24,

  fontWeight:"900",

  marginTop:5,
},

lastPaymentDate:{
  color:"#D8E2F8",

  marginTop:4,

  fontSize:12,
},

historyCard:{
  backgroundColor:"#0E1935",

  borderRadius:22,

  padding:18,

  marginBottom:24,

  borderWidth:1,

  borderColor:"rgba(255,255,255,.06)",

  flexDirection:"row",

  alignItems:"center",

  justifyContent:"space-between",
},

historyLeft:{
  flexDirection:"row",

  alignItems:"center",

  flex:1,
},

historyIcon:{
  width:46,
  height:46,
  borderRadius:23,

  backgroundColor:"rgba(212,175,55,.12)",

  justifyContent:"center",

  alignItems:"center",

  marginRight:14,

  borderWidth:1,

  borderColor:"rgba(212,175,55,.18)",
},

historyEmoji:{
  fontSize:20,
},

historyCardTitle:{
  color:"#FFFFFF",

  fontSize:16,

  fontWeight:"900",
},

historyCardSubtitle:{
  color:"#8E9FC7",

  fontSize:12,

  marginTop:4,
},

historyArrow:{
  color:"#FFD66E",

  fontSize:26,

  fontWeight:"900",
},

payCard:{
  backgroundColor:"#0E1935",

  borderRadius:22,

  padding:18,

  marginBottom:18,

  borderWidth:1,

  borderColor:"rgba(255,255,255,.06)",
},

payTitle:{
  color:"#8E9FC7",

  fontSize:13,

  fontWeight:"700",
},

payAmount:{
  color:"#FFD66E",

  fontSize:28,

  fontWeight:"900",

  marginTop:8,

  marginBottom:14,
},

payButton:{
  backgroundColor:"#D4AF37",

  borderRadius:14,

  paddingVertical:12,

  alignItems:"center",
},

payButtonText:{
  color:"#071126",

  fontSize:15,

  fontWeight:"900",

  letterSpacing:.5,
},

label:{
  color:"#8E9FC7",

  fontSize:12,

  marginBottom:6,
},

latestCard:{
  backgroundColor:"#0E1935",

  borderRadius:22,

  padding:18,

  marginBottom:18,

  borderWidth:1,

  borderColor:"rgba(255,255,255,.06)",
},

latestTitle:{
  color:"#8E9FC7",

  fontSize:13,

  fontWeight:"700",
},

latestAmount:{
  color:"#4ADE80",

  fontSize:24,

  fontWeight:"900",

  marginTop:6,
},

latestDate:{
  color:"#D8E2F8",

  marginTop:5,

  fontSize:12,
},

fullPaymentNotice:{
  backgroundColor:"rgba(212,175,55,.08)",

  borderRadius:18,

  padding:14,

  marginBottom:16,

  borderWidth:1,

  borderColor:"rgba(212,175,55,.25)",
},

fullPaymentNoticeTitle:{
  color:"#FFD66E",

  fontSize:14,

  fontWeight:"900",

  textAlign:"center",
},

fullPaymentNoticeText:{
  color:"#DCE5FA",

  fontSize:12,

  marginTop:6,

  textAlign:"center",

  lineHeight:18,
},

});

