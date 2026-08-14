import {
  formatDisplayDate,
  formatDisplayTime,
} from "../../services/dateService";


import React, {
  useEffect,
  useState,
} from "react";

import {
  useRoute,
} from "@react-navigation/native";

import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  RefreshControl,
  TouchableOpacity,
  TextInput,
} from "react-native";



import {
  getPayments,
} from "../services/billing/payment";

import { useToast } from "../../context/ToastContext";
import { handleError } from "../../services/errorHandler";

import PaymentReceiptModal
  from "../../components/PaymentReceiptModal";

import {
  subscribePayments,
  unsubscribeChannel,
} from "../services/realtimeService";


export default function PaymentsExplorerScreen() {

const route = useRoute<any>();
const { showToast } = useToast();

const initialFilter =
  route.params?.filter ?? "all";

const [dateFilter, setDateFilter] =
  useState<"today" | "yesterday" | "all">(initialFilter);

const [selectedPayment, setSelectedPayment] =
  useState<any>(null);

const [receiptVisible, setReceiptVisible] =
  useState(false);


const [payments, setPayments] =
  useState<any[]>([]);

const [allPayments, setAllPayments] =
  useState<any[]>([]);

const [search, setSearch] =
  useState("");


const [paymentMode, setPaymentMode] =
  useState<"all" | "cash" | "online">("all");


const [cashTotal, setCashTotal] =
  useState(0);

const [onlineTotal, setOnlineTotal] =
  useState(0);

const [totalAmount, setTotalAmount] =
  useState(0);

const [loading, setLoading] =
  useState(true);

const [refreshing, setRefreshing] =
  useState(false);

useEffect(() => {
  loadPayments();

const paymentChannel = subscribePayments((payload: any) => {
    if (
        payload.eventType === "INSERT" ||
        payload.eventType === "UPDATE" ||
        payload.eventType === "DELETE"
    ) {
        loadPayments();
    }
});

  return () => {
    unsubscribeChannel(paymentChannel);
  };
}, [dateFilter]);

async function loadPayments(
  isRefresh = false
) {


  try {

    if (isRefresh) {
  setRefreshing(true);
} else {
  setLoading(true);
}


    const data =
  await getPayments(dateFilter);


    setPayments(data);
setAllPayments(data);

updateSummary(data);


  } catch (e) {

    showToast(
      handleError(
        "PAYMENTS",
        e,
        "Unable to load payments."
      ),
      "error"
    );

  } finally {

    if (isRefresh) {
  setRefreshing(false);
} else {
  setLoading(false);
}


  }

}

function updateSummary(list: any[]) {
  let cash = 0;
  let online = 0;
  let total = 0;

  for (const payment of list) {
    const amount = Number(payment.amount || 0);

    total += amount;

    if (
      payment.payment_mode
        ?.toLowerCase()
        .includes("cash")
    ) {
      cash += amount;
    } else {
      online += amount;
    }
  }

  setCashTotal(cash);
  setOnlineTotal(online);
  setTotalAmount(total);
}



function filterPayments(
  text = search,
  mode = paymentMode
) {
  setSearch(text);

  let filtered = [...allPayments];

  if (text.trim()) {
    const keyword = text.toLowerCase();

    filtered = filtered.filter((payment) => {
      const customer =
        payment.billing_customers ?? {};

      return (
        customer.customer_name
          ?.toLowerCase()
          .includes(keyword) ||

        customer.customer_id
          ?.toLowerCase()
          .includes(keyword) ||

        customer.mobile_number
          ?.toLowerCase()
          .includes(keyword)
      );
    });
  }

  if (mode === "cash") {
    filtered = filtered.filter((payment) =>
      payment.payment_mode
        ?.toLowerCase()
        .includes("cash")
    );
  }

  if (mode === "online") {
    filtered = filtered.filter((payment) =>
      !payment.payment_mode
        ?.toLowerCase()
        .includes("cash")
    );
  }

  setPayments(filtered);
updateSummary(filtered);

}




  return (
    <SafeAreaView style={styles.container}>
      <View
  style={{
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 8,
  }}
>


<View style={styles.headerSection}>

  <Text style={styles.title}>
    {
      dateFilter === "today"
        ? "Today's Collection"
        : dateFilter === "yesterday"
        ? "Yesterday's Collection"
        : "Revenue"
    }
  </Text>

  <TextInput
    value={search}
    onChangeText={filterPayments}
    placeholder="Search customer..."
    placeholderTextColor="#64748B"
    style={styles.searchInput}
  />

</View>

<View style={styles.filterRow}>


<TouchableOpacity
  style={[
    styles.filterButton,
    paymentMode === "all" &&
      styles.activeFilter,
  ]}

    onPress={() => {
      setPaymentMode("all");
      filterPayments(search, "all");
    }}
  >
    <Text style={styles.filterText}>
      All
    </Text>
  </TouchableOpacity>

  <TouchableOpacity
    style={[
      styles.filterButton,
      paymentMode === "cash" &&
        styles.activeFilter,
    ]}
    onPress={() => {
      setPaymentMode("cash");
      filterPayments(search, "cash");
    }}
  >
    <Text style={styles.filterText}>
      💵 Cash
    </Text>
  </TouchableOpacity>

  <TouchableOpacity
    style={[
      styles.filterButton,
      paymentMode === "online" &&
        styles.activeFilter,
    ]}
    onPress={() => {
      setPaymentMode("online");
      filterPayments(search, "online");
    }}
  >
    <Text style={styles.filterText}>
      💳 Online
    </Text>
  </TouchableOpacity>

</View>

<View style={styles.filterRow}>

  <TouchableOpacity
    style={[
      styles.filterButton,
      dateFilter === "today" &&
        styles.activeFilter,
    ]}
    onPress={() => setDateFilter("today")}
  >
    <Text style={styles.filterText}>
      Today
    </Text>
  </TouchableOpacity>

  <TouchableOpacity
    style={[
      styles.filterButton,
      dateFilter === "yesterday" &&
        styles.activeFilter,
    ]}
    onPress={() => setDateFilter("yesterday")}
  >
    <Text style={styles.filterText}>
      Yesterday
    </Text>
  </TouchableOpacity>

  <TouchableOpacity
    style={[
      styles.filterButton,
      dateFilter === "all" &&
        styles.activeFilter,
    ]}
    onPress={() => setDateFilter("all")}
  >
    <Text style={styles.filterText}>
      All
    </Text>
  </TouchableOpacity>

</View>

{
  loading ? (

    <ActivityIndicator
      size="large"
      color="#D4AF37"
      style={{
        marginTop: 40,
      }}
    />

) : (

<>
  <View style={styles.summaryCard}>

    <Text style={styles.summaryAmount}>
      ₹{totalAmount.toLocaleString()}
    </Text>

    <Text style={styles.summaryCount}>
      {payments.length} Payments
    </Text>

    <View style={styles.summaryRow}>
      <Text style={styles.cash}>
        💵 Cash
      </Text>

      <Text style={styles.cash}>
        ₹{cashTotal.toLocaleString()}
      </Text>
    </View>

    <View style={styles.summaryRow}>
      <Text style={styles.online}>
        💳 Online
      </Text>

      <Text style={styles.online}>
        ₹{onlineTotal.toLocaleString()}
      </Text>
    </View>

  </View>

  <FlatList
    data={payments}
    refreshControl={
      <RefreshControl
        refreshing={refreshing}
        onRefresh={() => loadPayments(true)}
        tintColor="#D4AF37"
      />
    }
    keyExtractor={(item) => item.id.toString()}
    renderItem={({ item }) => (
  <TouchableOpacity
    activeOpacity={0.85}
    style={styles.paymentCard}
    onPress={() => {
      setSelectedPayment(item);
      setReceiptVisible(true);
    }}
  >

  
<View style={styles.paymentHeader}>
  <Text
    numberOfLines={1}
    style={styles.customer}
  >
    {item.billing_customers?.customer_name ??
      "Unknown Customer"}
  </Text>

  <Text style={styles.amount}>
    ₹{item.amount}
  </Text>
</View>

<Text style={styles.customerId}>
  Customer ID:{" "}
  {item.billing_customers?.customer_id ?? "-"}
</Text>

<View style={styles.divider} />

<View style={styles.infoRow}>
  <Text style={styles.infoLabel}>
    Remaining Due
  </Text>

  <Text style={styles.infoValue}>
    ₹{item.billing_customers?.total_due_amount ?? 0}
  </Text>
</View>

<View style={styles.infoRow}>
  <Text style={styles.infoLabel}>
    Payment Mode
  </Text>

  <Text style={styles.mode}>
    {item.payment_mode
      ?.toLowerCase()
      .includes("cash")
        ? "💵 Cash"
        : "💳 Online"}
  </Text>
</View>

<View style={styles.infoRow}>
  <Text style={styles.infoLabel}>
    Date
  </Text>

  <Text style={styles.date}>
    {formatDisplayDate(item.payment_date)}
  </Text>
</View>

<View style={styles.infoRow}>
  <Text style={styles.infoLabel}>
    Time
  </Text>

  <Text style={styles.date}>
    {formatDisplayTime(item.payment_date)}
  </Text>
</View>


      </TouchableOpacity>
    )}
  />
</>

)


  
}

</View>

<PaymentReceiptModal
  visible={receiptVisible}
  payment={selectedPayment}
  customer={selectedPayment?.billing_customers}
  onClose={() =>
    setReceiptVisible(false)
  }
/>


    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#071126",
  },

paymentCard: {
  backgroundColor: "#111827",
  borderRadius: 14,
  padding: 14,
  marginBottom: 10,
},


customer: {
  color: "#FFFFFF",
  fontSize: 17,
  fontWeight: "700",
},


amount: {
  color: "#22C55E",
  fontSize: 18,
  fontWeight: "800",
  marginTop: 4,
},


mode: {
  color: "#94A3B8",
  marginTop: 6,
},

date: {
  color: "#64748B",
  marginTop: 4,
},

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 30,
  },

  title: {
    color: "#D4AF37",
    fontSize: 28,
    fontWeight: "800",
  },

  subtitle: {
    color: "#94A3B8",
    marginTop: 12,
    fontSize: 16,
  },

summaryCard: {
  backgroundColor: "#111827",
  borderRadius: 16,
  padding: 14,
  marginTop: 14,
  marginBottom: 16,
},


summaryAmount: {
  color: "#D4AF37",
  fontSize: 30,
  fontWeight: "900",
},


summaryCount: {
  color: "#94A3B8",
  marginTop: 6,
  marginBottom: 16,
},

summaryRow: {
  flexDirection: "row",
  justifyContent: "space-between",
  marginTop: 10,
},

cash: {
  color: "#22c55e",
  fontSize: 16,
  fontWeight: "700",
},

online: {
  color: "#3b82f6",
  fontSize: 16,
  fontWeight: "700",
},

due: {
  color: "#F59E0B",
  marginTop: 4,
  fontSize: 14,
  fontWeight: "600",
},

searchInput: {
  height: 46,
  marginTop: 12,
  backgroundColor: "#111827",
  borderRadius: 12,
  paddingHorizontal: 16,
  color: "#FFFFFF",
  fontSize: 15,
  borderWidth: 1,
  borderColor: "#1E293B",
},


headerSection: {
  marginBottom: 18,
},

filterRow: {
  flexDirection: "row",
  justifyContent: "space-between",
  marginTop: 8,
},


filterButton: {
  flex: 1,
  height: 42,
  backgroundColor: "#111827",
  borderRadius: 12,
  marginHorizontal: 4,
  justifyContent: "center",
  alignItems: "center",
  borderWidth: 1,
  borderColor: "#1E293B",
},

activeFilter: {
  borderColor: "#D4AF37",
  backgroundColor: "#1F2937",
},

filterText: {
  color: "#FFFFFF",
  fontWeight: "700",
},

paymentHeader: {
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
},

customerId: {
  color: "#94A3B8",
  fontSize: 13,
  marginTop: 4,
},

divider: {
  height: 1,
  backgroundColor: "#1E293B",
  marginVertical: 12,
},

infoRow: {
  flexDirection: "row",
  justifyContent: "space-between",
  marginTop: 8,
},

infoLabel: {
  color: "#94A3B8",
  fontSize: 14,
},

infoValue: {
  color: "#FFFFFF",
  fontSize: 14,
  fontWeight: "700",
},

});