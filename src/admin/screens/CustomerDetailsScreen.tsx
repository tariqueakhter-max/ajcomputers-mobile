import LoadingOverlay from "../../ui/LoadingOverlay";

import React, {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

import { useToast } from "../../context/ToastContext";

import {
  ActivityIndicator,
  Linking,
  Modal,
  RefreshControl,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { RouteProp, useFocusEffect } from "@react-navigation/native";

import { Ionicons } from "@expo/vector-icons";
import {
  formatDate,
  getServiceStatus,
  getBillingStatus,
} from "../../utils/dateUtils";

import {
  getCustomerById,
  adjustCustomerDueAmount,
} from "../services/billing/customer";

import {
  getCustomerPayments,
} from "../services/billing/payment";

import {
  subscribeCustomers,
  subscribePayments,
} from "../services/realtimeService";

type Props = {
  navigation: any;
  route: RouteProp<any, any>;
};

export default function CustomerDetailsScreen({
  navigation,
  route,
}: Props) {
  const customerId =
    route.params?.customerId ??
    route.params?.id;

  const [loading, setLoading] = useState(true);
const { showToast } = useToast();

  const [refreshing, setRefreshing] =
    useState(false);

  const [customer, setCustomer] =
    useState<any>(null);

  const [payments, setPayments] =
    useState<any[]>([]);

const [showPassword, setShowPassword] =
  useState(false);

const [showTechnicalDetails, setShowTechnicalDetails] =
  useState(false);

const [dueModalVisible, setDueModalVisible] =
  useState(false);

const [dueAmount, setDueAmount] =
  useState("");

const [dueMode, setDueMode] =
useState<"add" | "reduce" | "set">("add");

const currentDue =
Number(customer?.total_due_amount ?? 0);

const enteredAmount =
Number(dueAmount || 0);

const previewDue =
dueMode === "add"
? currentDue + enteredAmount
: dueMode === "reduce"
? Math.max(currentDue - enteredAmount,0)
: enteredAmount;


const serviceStatus = getServiceStatus(
  customer?.expiry_date
);

const billingStatus = getBillingStatus(
  Number(customer?.total_due_amount ?? 0)
);

async function saveDueAmount() {

  try {

await adjustCustomerDueAmount(
      customer.id,
      enteredAmount,
      dueMode
    );


    setDueModalVisible(false);

    await loadEverything();

    showToast(
  "Due amount updated successfully.",
  "success"
);


  } catch (e) {

    showToast(
  "Unable to update due amount.",
  "error"
);

  }

}

  const loadCustomer = useCallback(async () => {
    if (!customerId) return;

    try {
      const data = await getCustomerById(customerId);

      setCustomer(data);
    } catch (e) {
      console.log(e);
    }
  }, [customerId]);

  const loadPayments = useCallback(async () => {
    if (!customerId) return;

    try {
      const rows =
        await getCustomerPayments(customerId);

      setPayments(rows ?? []);
    } catch (e) {
      console.log(e);
    }
  }, [customerId]);

  const loadEverything = useCallback(async () => {
    setLoading(true);

    await Promise.all([
      loadCustomer(),
      loadPayments(),
    ]);

    setLoading(false);
  }, [
    loadCustomer,
    loadPayments,
  ]);

  const onRefresh = async () => {
    setRefreshing(true);

    await loadEverything();

    setRefreshing(false);
  };

  useEffect(() => {
    loadEverything();
  }, [loadEverything]);

  useFocusEffect(
    useCallback(() => {
      loadEverything();
    }, [loadEverything])
  );

  useEffect(() => {
    const customerChannel =
      subscribeCustomers(() => {
        loadCustomer();
      });

    const paymentChannel =
      subscribePayments(() => {
        loadPayments();
      });

    return () => {
      customerChannel?.unsubscribe?.();
      paymentChannel?.unsubscribe?.();
    };
  }, [
    loadCustomer,
    loadPayments,
  ]);

  const callCustomer = () => {
    if (!customer?.mobile_number) return;

    Linking.openURL(
`tel:${customer.mobile_number}`
    );
  };

  const whatsappCustomer = () => {
if (!customer?.mobile_number) return;

    Linking.openURL(
`https://wa.me/91${customer.mobile_number}`
    );
  };

if (loading) {
  return (
    <LoadingOverlay
      text="Loading Customer..."
    />
  );
}

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
          />
        }
      >

{/* Premium Header */}

<View style={styles.heroCard}>

  <View style={styles.heroTopRow}>

    <View style={{ flex: 1 }}>

      <Text style={styles.heroName}>
        {customer?.customer_name ?? "Customer"}
      </Text>

      <Text style={styles.heroId}>
        ID • {customer?.customer_id ?? "-"}
      </Text>

      <Text style={styles.heroISP}>
        {customer?.isp_name ?? "Broadband Customer"}
      </Text>

    </View>

    <View style={styles.heroDueBadge}>

      <Text style={styles.heroDueLabel}>
        DUE
      </Text>

      <Text style={styles.heroDueValue}>
        ₹{Number(customer?.total_due_amount ?? 0).toLocaleString()}
      </Text>

    </View>

  </View>

  <View style={styles.heroDivider} />

  <View style={styles.heroBottomRow}>

    <View
      style={[
        styles.heroChip,
        { backgroundColor: serviceStatus.color },
      ]}
    >
      <Text style={styles.heroChipText}>
        {serviceStatus.text}
      </Text>
    </View>

    <View
      style={[
        styles.heroChip,
        { backgroundColor: billingStatus.color },
      ]}
    >
      <Text style={styles.heroChipText}>
        {billingStatus.text}
      </Text>
    </View>

  </View>

</View>


<View style={styles.actionBar}>

  <TouchableOpacity
    style={styles.glassButton}
    onPress={() =>
      navigation.navigate("ReceivePayment", {
        customerId: customer?.id,
      })
    }
  >
    <View
      style={[
        styles.glassAccent,
        { backgroundColor: "#22C55E" },
      ]}
    />
    <Text style={styles.glassButtonText}>
      Receive
    </Text>
    <Text style={styles.glassButtonText}>
      Payment
    </Text>
  </TouchableOpacity>

  <TouchableOpacity
    style={styles.glassButton}
    onPress={() =>
      navigation.navigate("RenewCustomer", {
        customerId: customer?.id,
      })
    }
  >
    <View
      style={[
        styles.glassAccent,
        { backgroundColor: "#3B82F6" },
      ]}
    />
    <Text style={styles.glassButtonText}>
      Renew
    </Text>
    <Text style={styles.glassButtonText}>
      Plan
    </Text>
  </TouchableOpacity>

  <TouchableOpacity
    style={styles.glassButton}
    onPress={() =>
      navigation.navigate("EditCustomer", {
        customerId: customer?.id,
      })
    }
  >
    <View
      style={[
        styles.glassAccent,
        { backgroundColor: "#F59E0B" },
      ]}
    />
    <Text style={styles.glassButtonText}>
      Edit
    </Text>
    <Text style={styles.glassButtonText}>
      Customer
    </Text>
  </TouchableOpacity>

  <TouchableOpacity
    style={styles.glassButton}
    onPress={() => {
      setDueAmount("");
      setDueMode("add");
      setDueModalVisible(true);
    }}
  >
    <View
      style={[
        styles.glassAccent,
        { backgroundColor: "#A855F7" },
      ]}
    />
    <Text style={styles.glassButtonText}>
      Adjust
    </Text>
    <Text style={styles.glassButtonText}>
      Due
    </Text>
  </TouchableOpacity>

</View>

<View style={styles.card}>

<View style={styles.sectionHeader}>
  <View style={styles.sectionAccent} />

  <Text style={styles.cardTitle}>
    Contact Information
  </Text>
</View>

  <View style={styles.infoGrid}>

    <View style={styles.infoTile}>
      <Text style={styles.infoTileLabel}>
        Mobile Number
      </Text>

      <Text style={styles.infoTileValue}>
        {customer?.mobile_number ?? "-"}
      </Text>
    </View>

    <View style={styles.infoTile}>
      <Text style={styles.infoTileLabel}>
        ISP Provider
      </Text>

      <Text style={styles.infoTileValue}>
        {customer?.isp_name ?? "-"}
      </Text>
    </View>

    <View
      style={[
        styles.infoTile,
        { width: "100%" },
      ]}
    >
      <Text style={styles.infoTileLabel}>
        Installation Address
      </Text>

      <Text style={styles.infoTileValue}>
        {customer?.address ?? "-"}
      </Text>
    </View>

  </View>

</View>


<View style={styles.card}>

  <View style={styles.sectionHeader}>
  <View style={styles.sectionAccent} />
  <Text style={styles.cardTitle}>
    Current Plan
  </Text>
</View>


  <View style={styles.planHero}>

    <View>

      <Text style={styles.planHeroName}>
        {customer?.plan_name ?? "-"}
      </Text>

      <Text style={styles.planHeroPrice}>
        ₹{Number(customer?.plan_amount ?? 0).toLocaleString()}
        <Text style={styles.planHeroMonth}>
          {" "} / Plan
        </Text>
      </Text>

    </View>

    <View style={styles.planValidityBadge}>
      <Text style={styles.planValidityValue}>
        {customer?.plan_validity ?? 0}
      </Text>

      <Text style={styles.planValidityText}>
        DAYS
      </Text>
    </View>

  </View>

  <View style={styles.planDivider} />

  <View style={styles.planInfoRow}>

    <View style={styles.planInfoBox}>
      <Text style={styles.planInfoLabel}>
        Renewal Date
      </Text>

      <Text style={styles.planInfoValue}>
        {customer?.renewal_date
          ? formatDate(customer.renewal_date)
          : "-"}
      </Text>
    </View>

    <View style={styles.planInfoBox}>
      <Text style={styles.planInfoLabel}>
        Expiry Date
      </Text>

      <Text style={styles.planInfoValue}>
        {customer?.expiry_date
          ? formatDate(customer.expiry_date)
          : "-"}
      </Text>
    </View>

  </View>

</View>

<View style={styles.card}>

  <Text style={styles.cardTitle}>
    Billing Summary
  </Text>

  <View style={styles.billingHero}>

    <Text style={styles.billingHeroLabel}>
      Outstanding Due
    </Text>

    <Text
      style={[
        styles.billingHeroAmount,
        {
          color:
            Number(customer?.total_due_amount ?? 0) > 0
              ? "#EF4444"
              : "#22C55E",
        },
      ]}
    >
      ₹{Number(customer?.total_due_amount ?? 0).toLocaleString()}
    </Text>

    <Text style={styles.billingHeroStatus}>
      {Number(customer?.total_due_amount ?? 0) > 0
        ? "Payment Pending"
        : "Fully Paid"}
    </Text>

  </View>

  <View style={styles.billingGrid}>

    <View style={styles.billingTile}>
      <Text style={styles.billingTileLabel}>
        Lifetime Paid
      </Text>

      <Text style={styles.billingTileValue}>
        ₹{Number(customer?.total_paid_amount ?? 0).toLocaleString()}
      </Text>
    </View>

    <View style={styles.billingTile}>
      <Text style={styles.billingTileLabel}>
        Last Payment
      </Text>

      <Text style={styles.billingTileValue}>
        {customer?.payment_date
          ? formatDate(customer.payment_date)
          : "-"}
      </Text>
    </View>

  </View>

</View>


<View style={styles.contactBar}>

  <TouchableOpacity
    style={styles.contactButton}
    onPress={callCustomer}
  >
    <Ionicons
      name="call-outline"
      size={18}
      color="#22C55E"
    />

    <Text style={styles.contactButtonText}>
      Call Customer
    </Text>
  </TouchableOpacity>

  <TouchableOpacity
    style={styles.contactButton}
    onPress={whatsappCustomer}
  >
    <Ionicons
      name="logo-whatsapp"
      size={18}
      color="#25D366"
    />

    <Text style={styles.contactButtonText}>
      WhatsApp
    </Text>
  </TouchableOpacity>

</View>


        {/* Payment History */}

        <View style={styles.card}>
          <Text style={styles.cardTitle}>
            Payment History
          </Text>

          {payments.length === 0 ? (
            <Text style={styles.emptyText}>
              No payment history found.
            </Text>
          ) : (
            payments.slice(0, 5).map((item: any, index: number) => (

              <View
  key={item.id ?? index}
  style={styles.paymentCard}
>

  <View style={styles.paymentLeft}>

    <View style={styles.paymentIconCircle}>
      <Ionicons
        name="checkmark"
        size={18}
        color="#22C55E"
      />
    </View>

    <View style={{ marginLeft: 14 }}>

      <Text style={styles.paymentAmount}>
        ₹{Number(item.amount ?? 0).toLocaleString()}
      </Text>

      <Text style={styles.paymentDate}>
        {item.payment_date
          ? formatDate(item.payment_date)
          : "-"}
      </Text>

    </View>

  </View>

  <View style={styles.paymentRight}>

    <Text style={styles.paymentModeBadge}>
      {item.payment_mode ?? "Cash"}
    </Text>

  </View>

</View>

))
)}

          {payments.length > 5 && (
            <TouchableOpacity
              style={styles.viewHistoryButton}
              onPress={() =>
                navigation.navigate("PaymentHistory", {
                  customerId: customer?.id,
                })
              }
            >
              <Text style={styles.viewHistoryText}>
                View Full Payment History →
              </Text>
            </TouchableOpacity>
          )}
        </View>
        
          

        <View style={styles.card}>
          <TouchableOpacity
  style={styles.expandHeader}
  onPress={() =>
    setShowTechnicalDetails(!showTechnicalDetails)
  }
>
  <View style={styles.sectionHeader}>
  <View style={styles.sectionAccent} />

  <Text style={styles.cardTitle}>
    Technical Details
  </Text>
</View>


  <Ionicons
    name={
      showTechnicalDetails
        ? "chevron-up"
        : "chevron-down"
    }
    size={22}
    color="#F4C430"
  />
</TouchableOpacity>


{showTechnicalDetails && (
<>
<View style={styles.detailBlock}>
  <Text style={styles.detailLabel}>Customer ID</Text>
  <Text style={styles.detailValue}>
    {customer?.customer_id ?? "-"}
  </Text>
</View>

<View style={styles.detailBlock}>
  <Text style={styles.detailLabel}>Portal Password</Text>

  <View style={styles.passwordRow}>
    <Text style={styles.detailValue}>
      {showPassword
        ? customer?.portal_password ?? "-"
        : "••••••••"}
    </Text>

    <TouchableOpacity
      onPress={() => setShowPassword(!showPassword)}
    >
      <Ionicons
        name={
          showPassword
            ? "eye-off-outline"
            : "eye-outline"
        }
        size={20}
        color="#D4AF37"
      />
    </TouchableOpacity>
  </View>
</View>

<View style={styles.detailBlock}>
  <Text style={styles.detailLabel}>ISP</Text>
  <Text style={styles.detailValue}>
    {customer?.isp_name ?? "-"}
  </Text>
</View>

<View style={styles.detailBlock}>
  <Text style={styles.detailLabel}>Serial Number</Text>
  <Text style={styles.detailValue}>
    {customer?.serial_number ?? "-"}
  </Text>
</View>

<View style={styles.detailBlock}>
  <Text style={styles.detailLabel}>Copy Number</Text>
  <Text style={styles.detailValue}>
    {customer?.copy_number ?? "-"}
  </Text>
</View>

<View style={styles.detailBlock}>
  <Text style={styles.detailLabel}>Installation Date</Text>
  <Text style={styles.detailValue}>
    {customer?.installation_date
      ? formatDate(customer.installation_date)
      : "-"}
  </Text>
</View>

<View style={styles.detailBlock}>
  <Text style={styles.detailLabel}>Created</Text>
  <Text style={styles.detailValue}>
    {customer?.created_at
      ? formatDate(customer.created_at)
      : "-"}
  </Text>
</View>

<View
  style={[
    styles.detailBlock,
    { borderBottomWidth: 0 },
  ]}
>
  <Text style={styles.detailLabel}>Updated</Text>
  <Text style={styles.detailValue}>
    {customer?.updated_at
      ? formatDate(customer.updated_at)
      : "-"}
  </Text>
</View>

</>
)}


          
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>
            Notes
          </Text>

          <Text style={styles.notesText}>
            {customer?.remarks ??
              customer?.notes ??
              "No notes available."}
          </Text>
        </View>

        </ScrollView>
    <Modal
  visible={dueModalVisible}
  transparent
  animationType="fade"
>

<View
  style={{
    flex:1,
    backgroundColor:"rgba(0,0,0,0.65)",
    justifyContent:"center",
    padding:24,
  }}
>

<View
  style={{
    backgroundColor:"#172033",
    borderRadius:18,
    padding:20,
  }}
>

<Text
  style={{
    color:"#fff",
    fontSize:20,
    fontWeight:"700",
    marginBottom:18,
  }}
>
Adjust Due Amount
</Text>

<Text
style={{
color:"#94A3B8",
fontSize:14,
marginBottom:4,
}}
>
Current Due
</Text>

<Text
style={{
fontSize:30,
fontWeight:"800",
color:"#EF4444",
marginBottom:18,
}}
>
₹{currentDue.toLocaleString()}
</Text>

<View
style={{
flexDirection:"row",
justifyContent:"space-between",
marginBottom:18,
}}
>


<TouchableOpacity
style={{
flex:1,
backgroundColor:
dueMode==="add"
?"#22C55E"
:"#1E293B",
paddingVertical:10,
borderRadius:10,
marginRight:6,
}}
onPress={()=>setDueMode("add")}
>
<Text
style={{
textAlign:"center",
color:"#fff",
fontWeight:"700",
}}
>
ADD
</Text>
</TouchableOpacity>

<TouchableOpacity
style={{
flex:1,
backgroundColor:
dueMode==="reduce"
?"#F59E0B"
:"#1E293B",
paddingVertical:10,
borderRadius:10,
marginHorizontal:3,
}}
onPress={()=>setDueMode("reduce")}
>
<Text
style={{
textAlign:"center",
color:"#fff",
fontWeight:"700",
}}
>
REDUCE
</Text>
</TouchableOpacity>

<TouchableOpacity
style={{
flex:1,
backgroundColor:
dueMode==="set"
?"#2563EB"
:"#1E293B",
paddingVertical:10,
borderRadius:10,
marginLeft:6,
}}
onPress={()=>setDueMode("set")}
>
<Text
style={{
textAlign:"center",
color:"#fff",
fontWeight:"700",
}}
>
SET
</Text>
</TouchableOpacity>

</View>

<TextInput
  value={dueAmount}
  onChangeText={setDueAmount}
  keyboardType="numeric"
  placeholder="Enter amount"
  placeholderTextColor="#94A3B8"
  style={{
    borderWidth:1,
    borderColor:"#334155",
    borderRadius:12,
    color:"#fff",
    padding:14,
    fontSize:18,
  }}
/>

<Text
style={{
marginTop:18,
color:"#94A3B8",
fontSize:15,
}}
>
New Due
</Text>

<Text
style={{
color:"#22C55E",
fontSize:28,
fontWeight:"800",
marginTop:4,
marginBottom:18,
}}
>
₹{previewDue.toLocaleString()}
</Text>

<View
style={{
flexDirection:"row",
    justifyContent:"flex-end",
    marginTop:22,
  }}
>

<TouchableOpacity
  onPress={() =>
    setDueModalVisible(false)
  }
>

<Text
  style={{
    color:"#94A3B8",
    marginRight:24,
    fontSize:16,
  }}
>
Cancel
</Text>

</TouchableOpacity>

<TouchableOpacity
onPress={() => {
  if (enteredAmount <= 0) {
    showToast(
      "Enter a valid amount.",
      "error"
    );
    return;
  }

  saveDueAmount();
}}
>

<Text
  style={{
    color:"#22C55E",
    fontSize:16,
    fontWeight:"700",
  }}
>
Save
</Text>

</TouchableOpacity>

</View>

</View>

</View>

</Modal>

</SafeAreaView>

  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F172A",
  },

  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#0F172A",
  },

  card: {
    backgroundColor: "#182234",
    marginHorizontal: 16,
    marginBottom: 18,
    borderRadius: 20,
    padding: 18,

    borderWidth: 1,
    borderColor: "#2B3B56",

    shadowColor: "#000",
    shadowOpacity: 0.22,
    shadowRadius: 14,
    shadowOffset: {
      width: 0,
      height: 6,
    },
    elevation: 8,
  },

  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 18,
  },

  sectionAccent: {
    width: 4,
    height: 22,
    borderRadius: 6,
    backgroundColor: "#D4AF37",
    marginRight: 12,
  },

  cardTitle: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "800",
    letterSpacing: 0.3,
  },

  heroCard: {
    backgroundColor: "#172235",

    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 14,

    borderRadius: 22,

    paddingHorizontal: 20,
    paddingVertical: 18,

    borderWidth: 1,
    borderColor: "#2A3A54",

    borderTopWidth: 3,
    borderTopColor: "#D4AF37",

    shadowColor: "#000",
    shadowOpacity: 0.28,
    shadowRadius: 18,
    shadowOffset: {
      width: 0,
      height: 8,
    },
    elevation: 10,
  },

  heroTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },

  heroName: {
    color: "#FFFFFF",
    fontSize: 25,
    fontWeight: "800",
  },

  heroId: {
    color: "#94A3B8",
    fontSize: 13,
    marginTop: 4,
  },

  heroISP: {
    color: "#D4AF37",
    fontSize: 15,
    fontWeight: "700",
    marginTop: 8,
  },

  heroDivider: {
    height: 1,
    backgroundColor: "rgba(255,255,255,0.08)",
    marginVertical: 18,
  },

  heroBottomRow: {
    flexDirection: "row",
  },

  heroChip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 18,
    marginRight: 10,
  },

  heroChipText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "700",
  },

  heroDueBadge: {
    minWidth: 96,

    backgroundColor: "rgba(255,255,255,0.06)",

    borderRadius: 18,

    paddingHorizontal: 14,
    paddingVertical: 10,

    alignItems: "center",

    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",
  },

  heroDueLabel: {
    color: "#94A3B8",
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1,
  },

  heroDueValue: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "800",
    marginTop: 4,
  },

  actionBar: {
    flexDirection: "row",
    justifyContent: "space-between",

    marginHorizontal: 16,
    marginBottom: 22,
    marginTop: -8,
  },

  glassButton: {
    width: "23%",

    height: 58,

    justifyContent: "center",
    alignItems: "center",

    backgroundColor: "rgba(255,255,255,0.05)",

    borderRadius: 18,

    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.08)",

    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 12,
    shadowOffset: {
      width: 0,
      height: 6,
    },

    elevation: 8,

    overflow: "hidden",
  },

  glassAccent: {
    position: "absolute",
    left: 12,
    right: 12,
    bottom: 0,
    height: 3,
    borderRadius: 20,
  },

  glassButtonText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "800",
    textAlign: "center",
    lineHeight: 15,
    letterSpacing: 0.4,
  },

  infoGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  infoTile: {
    width: "48%",
    backgroundColor: "#202B3E",
    borderRadius: 16,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#2D3A52",
  },

  infoTileLabel: {
    color: "#94A3B8",
    fontSize: 11,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.8,
    marginBottom: 8,
  },

  infoTileValue: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
    lineHeight: 22,
  },

  planHero: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  planHeroName: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "800",
  },

  planHeroPrice: {
    color: "#22C55E",
    fontSize: 26,
    fontWeight: "800",
    marginTop: 6,
  },

  planHeroMonth: {
    color: "#94A3B8",
    fontSize: 14,
    fontWeight: "600",
  },

  planValidityBadge: {
    width: 74,
    height: 74,
    borderRadius: 18,
    backgroundColor: "#202B3E",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#2D3A52",
  },

  planValidityValue: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "800",
  },

  planValidityText: {
    color: "#94A3B8",
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1,
    marginTop: 3,
  },

  planDivider: {
    height: 1,
    backgroundColor: "#2D3A52",
    marginVertical: 18,
  },

  planInfoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  planInfoBox: {
    width: "48%",
  },

  planInfoLabel: {
    color: "#94A3B8",
    fontSize: 12,
    fontWeight: "600",
    marginBottom: 6,
  },

  planInfoValue: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },

  billingHero: {
    alignItems: "center",
    marginBottom: 22,
  },

  billingHeroLabel: {
    color: "#94A3B8",
    fontSize: 13,
    letterSpacing: 0.8,
  },

  billingHeroAmount: {
    fontSize: 36,
    fontWeight: "800",
    marginTop: 8,
  },

  billingHeroStatus: {
    color: "#94A3B8",
    fontSize: 14,
    marginTop: 6,
  },

  billingGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  billingTile: {
    width: "48%",
    backgroundColor: "#202B3E",
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: "#2D3A52",
  },

  billingTileLabel: {
    color: "#94A3B8",
    fontSize: 12,
    fontWeight: "600",
    marginBottom: 8,
  },

  billingTileValue: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "700",
  },

  detailBlock: {
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#2F3A4E",
  },

  detailLabel: {
    color: "#94A3B8",
    fontSize: 12,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.6,
    marginBottom: 6,
  },

  detailValue: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "700",
  },

  passwordRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  contactBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginHorizontal: 16,
    marginBottom: 18,
  },

  contactButton: {
    width: "48%",
    height: 54,

    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",

    backgroundColor: "#1A2334",

    borderRadius: 16,

    borderWidth: 1,
    borderColor: "#2A364C",

    shadowColor: "#000",
    shadowOpacity: 0.18,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 4,
    },

    elevation: 5,
  },

  contactButtonText: {
    color: "#FFFFFF",
    marginLeft: 8,
    fontSize: 15,
    fontWeight: "700",
  },

  paymentCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",

    backgroundColor: "#202B3E",

    borderRadius: 18,

    paddingHorizontal: 16,
    paddingVertical: 14,

    marginBottom: 12,

    borderWidth: 1,
    borderColor: "#2D3A52",
  },

  paymentLeft: {
    flexDirection: "row",
    alignItems: "center",
  },

  paymentRight: {
    alignItems: "flex-end",
    justifyContent: "center",
  },

  paymentIconCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,

    backgroundColor: "rgba(34,197,94,0.12)",

    justifyContent: "center",
    alignItems: "center",
  },

  paymentAmount: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "800",
  },

  paymentDate: {
    color: "#94A3B8",
    fontSize: 13,
    marginTop: 3,
  },

  paymentModeBadge: {
    color: "#D4AF37",
    backgroundColor: "rgba(212,175,55,0.12)",

    fontSize: 12,
    fontWeight: "700",

    paddingHorizontal: 12,
    paddingVertical: 6,

    borderRadius: 20,
  },

  viewHistoryButton: {
    alignItems: "center",
    marginTop: 8,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: "#2D3A52",
  },

  viewHistoryText: {
    color: "#60A5FA",
    fontSize: 15,
    fontWeight: "700",
  },

  expandHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  notesText: {
    color: "#E2E8F0",
    fontSize: 15,
    lineHeight: 24,
  },

  emptyText: {
    color: "#94A3B8",
    textAlign: "center",
    paddingVertical: 20,
    fontSize: 15,
  },

  statusActive: {
    backgroundColor: "#16A34A",
  },

  statusExpired: {
    backgroundColor: "#DC2626",
  },

});