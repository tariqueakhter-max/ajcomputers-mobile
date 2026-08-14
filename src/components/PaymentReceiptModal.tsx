import React from "react";
import * as Clipboard from "expo-clipboard";
import { useToast } from "../context/ToastContext";
import {
  formatDisplayDate,
  formatDisplayTime,
} from "../services/dateService";

import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";

import {
  SafeAreaView,
} from "react-native-safe-area-context";

import { formatCurrency } from "../utils/currency";


type Props = {
  visible: boolean;
  payment: any;
  customer: any;
  onClose: () => void;
};


export default function PaymentReceiptModal({
  visible,
  payment,
  customer,
  onClose,
}: Props) {

const { showToast } = useToast();

const receiptNo =
  `AJC-${
    payment?.created_at
      ? formatDisplayDate(payment.created_at).replace(/-/g, "")
      : "00000000"
  }-${
    (payment?.id ?? "")
      .substring(0, 6)
      .toUpperCase()
  }`;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
    >

<SafeAreaView
  style={styles.overlay}
>

  <ScrollView
    style={{ width: "100%" }}
    contentContainerStyle={{
  alignItems: "center",
  paddingTop: 24,
  paddingBottom: 40,
}}

    showsVerticalScrollIndicator={false}
  >

    <View style={styles.card}>


          <Text style={styles.company}>
  AJCOMPUTERS
</Text>

<Text style={styles.companySub}>
  Cable & Broadband Services
</Text>


          <Text style={styles.title}>
  PAYMENT RECEIPT
</Text>

<TouchableOpacity
  activeOpacity={0.7}
  onPress={async () => {

await Clipboard.setStringAsync(receiptNo);

showToast(
  "Receipt number copied.",
  "success"
);



  }}
>

<Text style={styles.receiptNo}>

  Receipt No.

  {"\n"}

  {receiptNo}

</Text>


</TouchableOpacity>
<Text
  style={{
    color:"#64748B",
    textAlign:"center",
    fontSize:11,
    marginTop:4,
  }}
>
Tap receipt number to copy
</Text>

<View style={styles.successBadge}>

  <Text style={styles.successText}>
    ✓ PAYMENT SUCCESSFUL
  </Text>

</View>

<View style={styles.line} />

<View style={styles.infoRow}>

  <Text style={styles.label}>
    👤 Customer
  </Text>

  <Text
  style={[
    styles.value,
    {
      flex: 1,
      textAlign: "right",
      marginLeft: 12,
    },
  ]}
  numberOfLines={2}
>
  {customer?.customer_name}
</Text>


</View>
          
<View style={styles.infoRow}>

  <Text style={styles.label}>
    🆔 Customer ID
  </Text>

  <Text
  style={[
    styles.value,
    {
      flex: 1,
      textAlign: "right",
    },
  ]}
>
  {customer?.customer_id}
</Text>



</View>


<View style={styles.infoRow}>

  <Text style={styles.label}>
    📞 Mobile
  </Text>

  <Text style={styles.value}>
    {customer?.mobile_number ?? "-"}
  </Text>

</View>

<View style={styles.infoRow}>

  <Text style={styles.label}>
    💰 Amount Paid
  </Text>

  <Text style={styles.amount}>
    {formatCurrency(payment?.amount)}
  </Text>

</View>

<View style={styles.infoRow}>

  <Text style={styles.label}>
    Remaining Due
  </Text>

  <Text style={styles.value}>
    {formatCurrency(customer?.total_due_amount ?? 0)}
  </Text>

</View>

<View style={styles.infoRow}>

  <Text style={styles.label}>
    📅 Date
  </Text>

  <Text style={styles.value}>
    {payment
      ? formatDisplayDate(payment.created_at)
      : "-"}
  </Text>

</View>


          <View style={styles.infoRow}>

  <Text style={styles.label}>
    🕒 Time
  </Text>

  <Text style={styles.value}>
    {payment
      ? formatDisplayTime(payment.created_at)
      : "-" }
  </Text>

</View>


          <View style={styles.infoRow}>

  <Text style={styles.label}>
    💳 Method
  </Text>

  <Text style={styles.value}>
    {payment?.payment_mode
      ?.toLowerCase()
      .includes("cash")
        ? "💵 Cash"
        : "💳 Online"}
  </Text>

</View>


<View style={styles.infoRow}>

  <Text style={styles.label}>
    👤 Received By
  </Text>

  <Text style={styles.value}>
    {payment?.received_by ?? "System"}
  </Text>

</View>

<View style={styles.infoRow}>

  <Text style={styles.label}>
    📝 Remarks
  </Text>

  <Text
    style={[
      styles.value,
      { flex: 1, textAlign: "right" }
    ]}
    numberOfLines={2}
  >
    {payment?.remarks || "-"}
  </Text>

</View>

          <View style={styles.infoRow}>

  <Text style={styles.label}>
    Transaction ID
  </Text>

  <Text
    style={[
      styles.transaction,
      {
        flex: 1,
        textAlign: "right",
        marginLeft: 12,
      },
    ]}
    numberOfLines={2}
  >
    {payment?.razorpay_payment_id ??
      "Cash Payment"}
  </Text>

</View>



          <View style={styles.line} />

          <Text style={styles.footer}>
            Thank you for choosing

            {"\n"}

            AJCOMPUTERS Cable &
            Broadband Services
          </Text>

          <TouchableOpacity
            style={styles.button}
            onPress={onClose}
          >

            <Text style={styles.buttonText}>
  Done
</Text>


          </TouchableOpacity>

            </View>

</ScrollView>

</SafeAreaView>

</Modal>


  );

}

const styles = StyleSheet.create({

overlay:{
flex:1,
backgroundColor:"rgba(0,0,0,.70)",
},


card:{
  width:"90%",
  maxWidth:500,
  backgroundColor:"#0F1836",
  borderRadius:28,
  padding:24,
  borderWidth:1,
  borderColor:"rgba(212,175,55,.18)",
},


company:{
marginTop:10,
color:"#D4AF37",
fontSize:24,
fontWeight:"900",
textAlign:"center",
},

title:{
color:"#16C784",
textAlign:"center",
marginTop:8,
fontWeight:"800",
},

line:{
height:1,
backgroundColor:"rgba(255,255,255,.10)",
marginVertical:20,
},

label:{
color:"#94A3B8",
marginTop:6,
},

value:{
color:"#FFFFFF",
fontWeight:"800",
marginTop:4,
},

amount:{
  color:"#D4AF37",
  fontSize:32,
  fontWeight:"900",
},


transaction:{
color:"#16C784",
marginTop:8,
fontSize:12,
},

footer:{
color:"#9AA8D8",
textAlign:"center",
marginTop:14,
},

button:{
backgroundColor:"#D4AF37",
paddingVertical:14,
borderRadius:14,
marginTop:24,
},

buttonText:{
textAlign:"center",
fontWeight:"900",
color:"#071126",
},

receiptNo:{
  color:"#D4AF37",
  textAlign:"center",
  marginTop:8,
  fontSize:15,
  fontWeight:"700",
  letterSpacing:1,
},


infoRow: {
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  marginTop: 10,
},

successBadge:{
  alignSelf:"center",
  backgroundColor:"#16C784",
  paddingHorizontal:22,
  paddingVertical:10,
  borderRadius:30,
  marginTop:16,
  marginBottom:8,
},


successText: {
  color: "#FFFFFF",
  fontWeight: "800",
  fontSize: 13,
},

companySub: {
  color: "#94A3B8",
  textAlign: "center",
  marginTop: 4,
  fontSize: 13,
},

});