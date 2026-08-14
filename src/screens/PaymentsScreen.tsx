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

import Logger from "../services/logger";
import { getErrorMessage } from "../services/errorHandler";
import { GET } from "../services/http";
import { API } from "../config/api";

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

const [recordingError, setRecordingError] =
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

const [loadError, setLoadError] =
  useState("");

const [
  customerData,
  setCustomerData,
] = useState(customer);

async function loadCustomer() {

  const { data, error } =
    await supabase
      .from("billing_customers")
      .select("*")
      .eq(
        "id",
        customer.id
      )
      .single();

  if (error) {
    Logger.error("PAYMENTS", error);

    setLoadError(
      getErrorMessage(
        error,
        "Unable to refresh your balance."
      )
    );

    return;
  }

  if (data) {
    setLoadError("");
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

    Logger.payment(paymentResult);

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

      const { error: updateError } =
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

      const { error: insertError } =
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

      // The money already left the customer's account, so a failure here
      // must be reported instead of showing an unconditional success.
      if (updateError || insertError) {

        Logger.error(
          "PAYMENT",
          {
            razorpayPaymentId:
              paymentResult.razorpay_payment_id,
            updateError,
            insertError,
          }
        );

        setProcessing(false);

        setRecordingError(
          `Your payment ${paymentResult.razorpay_payment_id} went through, ` +
          "but we could not update your account. " +
          "Please share this payment ID with support."
        );

        hapticError();

        return;
      }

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

    } else {

      Logger.error(
        "PAYMENT",
        `Checkout returned no payment id: ${JSON.stringify(paymentResult)}`
      );

      setProcessing(false);

      setPaymentError(
        "Payment could not be confirmed. Please try again."
      );

      hapticError();

    }

  } catch (error: any) {

    Logger.error("PAYMENT", error);

    setProcessing(false);

setPaymentError(

getErrorMessage(
  error,
  "Payment Failed"
)

);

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
      const data = await GET(
        `${API.SUPABASE_URL}/rest/v1/billing_payments` +
        `?customer_id=eq.${customer.id}&select=*&order=payment_date.desc`
      );

      if (!Array.isArray(data)) {
        throw new Error(
          "Unexpected payment history response."
        );
      }

      const oldCount =
  payments.length;

setLoadError("");

setPayments(data);

if (
  data.length > oldCount &&
  oldCount > 0
) {
  setShowSuccess(true);

  setTimeout(() => {
    setShowSuccess(false);
  }, 5000);
}

    } catch (error) {

      Logger.error("PAYMENTS", error);

      setLoadError(
        getErrorMessage(
          error,
          "Unable to load your payment history."
        )
      );

    }
  }

  return (
    <ScrollView
  style={styles.container}
  contentContainerStyle={{
    paddingBottom: 150,
  }}

  refreshControl={
    <RefreshControl
      refreshing={refreshing}
      onRefresh={refreshPayments}
    />
  }
>

      <Text style={styles.title}>
        Payments
      </Text>

{!!loadError && (
  <View style={styles.errorBanner}>
    <Text style={styles.errorText}>
      {loadError}
    </Text>

    <TouchableOpacity
      onPress={refreshPayments}
    >
      <Text style={styles.retryText}>
        Tap to retry
      </Text>
    </TouchableOpacity>
  </View>
)}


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
  <PaymentSummaryCard

  dueAmount={Number(
    customerData.total_due_amount || 0
  )}
/>


{Number(customerData.total_due_amount || 0) > 2000 && (

<PaymentOptionCard
  title="50% Payment"
  amount={Math.ceil(
    Number(customerData.total_due_amount || 0) * 0.50
  )}
  color="#2563EB"
  onPress={() =>
    handlePayment(
      Math.ceil(
        Number(customerData.total_due_amount || 0) * 0.50
      )
    )
  }
/>


)}


{Number(customerData.total_due_amount || 0) > 2000 && (

<PaymentOptionCard
  title="75% Payment"
  amount={Math.ceil(
    Number(customerData.total_due_amount || 0) * 0.75
  )}
  color="#F59E0B"
  onPress={() =>
    handlePayment(
      Math.ceil(
        Number(customerData.total_due_amount || 0) * 0.75
      )
    )
  }
/>


)}


<View
  style={{
    alignItems: "center",
    marginBottom: 8,
  }}
>
  <Text
    style={{
      color: "#16A34A",
      fontWeight: "700",
      fontSize: 13,
    }}
  >
    ⭐ Recommended for uninterrupted service
  </Text>
</View>

<PaymentOptionCard
  title="⭐ Full Payment (Recommended)"
  amount={Number(
    customerData.total_due_amount || 0
  )}
  color="#16A34A"
  onPress={() =>
    handlePayment(
      Number(customerData.total_due_amount || 0)
    )
  }
/>


</>

)}

<Text style={styles.count}>
  Total Payments: {payments.length}
</Text>

{showSuccess && (
  <View style={styles.successBanner}>
    <Text style={styles.successText}>
      ✓ New Payment Received
    </Text>
  </View>
)}


<View style={styles.summaryCard}>
  <Text style={styles.summaryLabel}>
    Total Paid
  </Text>

  <Text style={styles.summaryAmount}>
    ₹{totalPaid}
  </Text>
</View>

{latestPayment && (
  <View style={styles.latestCard}>
    <Text style={styles.latestTitle}>
      Latest Payment
    </Text>

    <Text style={styles.latestAmount}>
      ₹{latestPayment.amount}
    </Text>

    <Text style={styles.latestDate}>
      {formatDate(
        latestPayment.payment_date
      )}
    </Text>
</View>

)}
     {payments.map((payment, index) => (

<PaymentHistoryCard
  key={index}
  payment={payment}
  onPress={() =>
    setSelectedPayment(payment)
  }
/>


))}

<PaymentReceiptModal
  visible={!!selectedPayment}
  payment={selectedPayment}
  customer={customer}
  formatDate={formatDate}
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

<PaymentFailedCard
  visible={!!recordingError}
  message={recordingError}
  onClose={() =>
    setRecordingError("")
  }
/>

      
    </ScrollView>

     

  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#071126",
    padding: 20,
  },


receiptLabel: {
  color: "#9AA8D8",
  marginTop: 14,
  fontSize: 12,
},

receiptValue: {
  color: "#FFFFFF",
  fontWeight: "700",
  marginTop: 4,
  textAlign: "center",
},

successDescription: {
  color: "#FFFFFF",
  textAlign: "center",
  marginTop: 12,
  opacity: 0.8,
},


payCard: {
  backgroundColor: "#0F1836",
  borderRadius: 20,
  padding: 20,
  marginBottom: 20,
},

payTitle: {
  color: "#9AA8D8",
  fontSize: 14,
},

payAmount: {
  color: "#D4AF37",
  fontSize: 30,
  fontWeight: "800",
  marginTop: 10,
  marginBottom: 16,
},

payButton: {
  backgroundColor: "#D4AF37",
  paddingVertical: 14,
  borderRadius: 14,
  marginBottom: 10,
},

payButtonText: {
  color: "#071126",
  fontWeight: "800",
  textAlign: "center",
},

label: {
  color: "#9AA8D8",
  fontSize: 12,
  marginBottom: 6,
},

latestCard: {
  backgroundColor: "#0F1836",
  borderRadius: 20,
  padding: 20,
  marginBottom: 20,
},

latestTitle: {
  color: "#9AA8D8",
  fontSize: 14,
},

latestAmount: {
  color: "#16C784",
  fontSize: 24,
  fontWeight: "800",
  marginTop: 8,
},

latestDate: {
  color: "#FFFFFF",
  marginTop: 8,
},

  title: {
    color: "#D4AF37",
    fontSize: 24,
    fontWeight: "800",
    marginTop: 60,
    marginBottom: 20,
  },

  count: {
    color: "#FFFFFF",
    marginBottom: 20,
  },

errorBanner: {
  backgroundColor: "#7F1D1D",
  padding: 12,
  borderRadius: 14,
  marginBottom: 16,
},

errorText: {
  color: "#FFFFFF",
  fontWeight: "700",
  textAlign: "center",
},

retryText: {
  color: "#FCA5A5",
  fontWeight: "700",
  textAlign: "center",
  marginTop: 6,
},

successBanner: {
  backgroundColor: "#0ECB81",
  padding: 12,
  borderRadius: 14,
  marginBottom: 16,
},

successText: {
  color: "#FFFFFF",
  fontWeight: "700",
  textAlign: "center",
},

  summaryCard: {
    backgroundColor: "#0F1836",
    padding: 20,
    borderRadius: 20,
    marginBottom: 20,
  },

  summaryLabel: {
    color: "#9AA8D8",
    fontSize: 14,
  },

  summaryAmount: {
    color: "#D4AF37",
    fontSize: 26,
    fontWeight: "800",
    marginTop: 8,
  },


fullPaymentNotice: {
  backgroundColor: "#1E293B",
  borderWidth: 1,
  borderColor: "#D4AF37",
  borderRadius: 16,
  padding: 14,
  marginBottom: 16,
},

fullPaymentNoticeTitle: {
  color: "#D4AF37",
  fontSize: 15,
  fontWeight: "800",
  textAlign: "center",
},

fullPaymentNoticeText: {
  color: "#FFFFFF",
  fontSize: 13,
  marginTop: 6,
  textAlign: "center",
  opacity: 0.9,
},


});