import React, {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  ActivityIndicator,
  Alert,
  Linking,
  RefreshControl,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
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

  const [refreshing, setRefreshing] =
    useState(false);

  const [customer, setCustomer] =
    useState<any>(null);

  const [payments, setPayments] =
    useState<any[]>([]);

const [showPassword, setShowPassword] =
  useState(false);


const serviceStatus = getServiceStatus(
  customer?.expiry_date
);

const billingStatus = getBillingStatus(
  Number(customer?.total_due_amount ?? 0)
);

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
      <SafeAreaView style={styles.loadingContainer}>
        <ActivityIndicator
          size="large"
          color="#d4af37"
        />
      </SafeAreaView>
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

  <Text style={styles.heroName}>
    {customer?.customer_name ?? "Customer"}
  </Text>

  <Text style={styles.heroId}>
    Customer ID : {customer?.customer_id ?? "-"}
  </Text>

  <Text style={styles.heroISP}>
    🌐 {customer?.isp_name ?? "Broadband Customer"}
  </Text>

  <View
    style={{
      flexDirection: "row",
      marginTop: 12,
    }}
  >

    <View
      style={[
        styles.statusBadge,
        {
          backgroundColor: serviceStatus.color,
          marginRight: 10,
        },
      ]}
    >
      <Text style={styles.statusText}>
        {serviceStatus.text}
      </Text>
    </View>

    <View
      style={[
        styles.statusBadge,
        {
          backgroundColor: billingStatus.color,
        },
      ]}
    >
      <Text style={styles.statusText}>
        {billingStatus.text}
      </Text>
    </View>

  </View>

</View>



<View style={styles.card}>

          <Text style={styles.cardTitle}>
            Contact Information
          </Text>
        
          <View style={styles.infoRow}>
            <Ionicons
              name="call-outline"
              size={18}
              color="#4CAF50"
            />
            <View style={styles.infoContent}>
  <Text style={styles.infoLabel}>
    Mobile Number
  </Text>

  <Text style={styles.infoValue}>
    {customer?.mobile_number ?? "-"}
  </Text>
</View>

          </View>

          <View style={styles.infoRow}>
            <Ionicons
              name="location-outline"
              size={18}
              color="#03A9F4"
            />
            <View style={styles.infoContent}>
  <Text style={styles.infoLabel}>
    Installation Address
  </Text>

  <Text style={styles.infoValue}>
    {customer?.address ?? "-"}
  </Text>
</View>

          </View>

          <View style={styles.infoRow}>
            <Ionicons
              name="wifi-outline"
              size={18}
              color="#9C27B0"
            />
            <View style={styles.infoContent}>
  <Text style={styles.infoLabel}>
    ISP Provider
  </Text>

  <Text style={styles.infoValue}>
    {customer?.isp_name ?? "-"}
  </Text>
</View>

          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>
            Current Plan
          </Text>

          <View style={styles.planContainer}>
            <Text style={styles.planName}>
              {customer?.plan_name || "-"}
            </Text>

            <Text style={styles.planPrice}>
              ₹{customer?.plan_amount ?? 0}
            </Text>
          </View>

          <View style={styles.planRow}>
            <Text style={styles.planLabel}>
              Validity
            </Text>

            <Text style={styles.planValue}>
  {customer?.plan_validity ?? 0} Days
</Text>

          </View>

          <View style={styles.planRow}>
            <Text style={styles.planLabel}>
              Renewal Date
            </Text>

            <Text style={styles.planValue}>
{customer?.renewal_date
  ? formatDate(customer.renewal_date)
  : "-"}
            </Text>
          </View>

          <View style={styles.planRow}>
            <Text style={styles.planLabel}>
              Expiry Date
            </Text>

            <Text style={styles.planValue}>
              {customer?.expiry_date
  ? formatDate(customer.expiry_date)
  : "-"}

            </Text>
          </View>
        </View>

<View style={styles.card}>

  <Text style={styles.cardTitle}>
    Billing Summary
  </Text>

  <View style={styles.summaryTop}>

    <Text style={styles.summaryHeading}>
      Outstanding Due
    </Text>

    <Text
      style={[
        styles.summaryAmount,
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

    <Text style={styles.summaryStatus}>
      {Number(customer?.total_due_amount ?? 0) > 0
        ? "Payment Pending"
        : "Fully Paid"}
    </Text>

  </View>

  <View style={styles.summaryDivider} />


<View style={styles.summaryItem}>
  <View>
    <Text style={styles.summaryItemLabel}>
      Lifetime Paid
    </Text>

    <Text style={styles.summaryItemValue}>
      ₹{Number(customer?.total_paid_amount ?? 0).toLocaleString()}
    </Text>
  </View>

  <Ionicons
    name="wallet-outline"
    size={24}
    color="#22C55E"
  />
</View>

<View style={styles.summaryItem}>
  <View>
    <Text style={styles.summaryItemLabel}>
      Last Payment
    </Text>

    <Text style={styles.summaryItemValue}>
      {customer?.payment_date
        ? formatDate(customer.payment_date)
        : "-"}
    </Text>
  </View>

  <Ionicons
    name="calendar-outline"
    size={24}
    color="#60A5FA"
  />
</View>
</View>


        

        <View style={styles.quickActions}>
          <TouchableOpacity
            style={styles.quickButton}
            onPress={callCustomer}
          >
            <Ionicons
              name="call"
              size={20}
              color="#fff"
            />

            <Text style={styles.quickButtonText}>
              Call
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.quickButton,
              { backgroundColor: "#25D366" },
            ]}
            onPress={whatsappCustomer}
          >
            <Ionicons
              name="logo-whatsapp"
              size={20}
              color="#fff"
            />

            <Text style={styles.quickButtonText}>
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
            payments.map((item: any, index: number) => (
              <View
                key={item.id ?? index}
                style={styles.paymentItem}
              >

<View style={{ flex: 1 }}>

  <Text style={styles.paymentAmount}>
    ₹{Number(item.amount ?? 0).toFixed(0)}
  </Text>

  <View
    style={{
      flexDirection: "row",
      marginTop: 6,
      alignItems: "center",
    }}
  >
    <Ionicons
      name="calendar-outline"
      size={14}
      color="#94A3B8"
    />

    <Text
      style={[
        styles.paymentDate,
        { marginLeft: 6 },
      ]}
    >
      {item.payment_date
        ? formatDate(item.payment_date)
        : "-"}
    </Text>
  </View>

  <View
    style={{
      flexDirection: "row",
      marginTop: 4,
      alignItems: "center",
    }}
  >
    <Ionicons
      name="card-outline"
      size={14}
      color="#D4AF37"
    />

    <Text
      style={[
        styles.paymentMode,
        { marginLeft: 6 },
      ]}
    >
      {item.payment_mode ?? "Cash"}
    </Text>
  </View>

</View>

<Ionicons
  name="checkmark-circle"
  size={28}
  color="#22C55E"
/>

                
              </View>
            ))
          )}
        </View>
        
          

        <View style={styles.card}>
          <Text style={styles.cardTitle}>
  Technical Details
</Text>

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

        {/* Action Buttons */}

        <View style={styles.actionContainer}>
          <TouchableOpacity
            style={[styles.actionButton, { backgroundColor: "#2E7D32" }]}
            onPress={() =>
              navigation.navigate("ReceivePayment", {
                customerId: customer?.id,
              })
            }
          >
            <Ionicons name="cash-outline" size={20} color="#fff" />
            <Text style={styles.actionButtonText}>Receive Payment</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionButton, { backgroundColor: "#1565C0" }]}
            onPress={() =>
              navigation.navigate("RenewCustomer", {
                customerId: customer?.id,
              })
            }
          >
            <Ionicons name="refresh-outline" size={20} color="#fff" />
            <Text style={styles.actionButtonText}>Renew</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionButton, { backgroundColor: "#F57C00" }]}
            onPress={() =>
              navigation.navigate("EditCustomer", {
                customerId: customer?.id,
              })
            }
          >
            <Ionicons name="create-outline" size={20} color="#fff" />
            <Text style={styles.actionButtonText}>Edit</Text>
          </TouchableOpacity>
          
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#101010",
  },

  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#101010",
  },

statusBadge: {
  borderRadius: 16,
  paddingHorizontal: 14,
  paddingVertical: 7,
},


  statusActive: {
    backgroundColor: "#2E7D32",
  },

  statusExpired: {
    backgroundColor: "#C62828",
  },

  statusText: {
    color: "#fff",
    fontWeight: "700",
  },

card: {
  backgroundColor: "#181F2E",

  marginHorizontal: 16,
  marginBottom: 18,

  borderRadius: 18,

  paddingHorizontal: 18,
  paddingVertical: 18,

  borderWidth: 1,
  borderColor: "#222E43",
},


cardTitle: {
  color: "#F4C430",
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 14,
  },

  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },

infoContent: {
  flex: 1,
  marginLeft: 12,
},

infoLabel: {
  color: "#94A3B8",
  fontSize: 12,
  marginBottom: 2,
},

infoValue: {
  color: "#FFFFFF",
  fontSize: 16,
  fontWeight: "600",
},

  planContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 14,
  },

planValue: {
  color: "#FFFFFF",
  fontSize: 15,
  fontWeight: "700",
},

  planName: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },

  planPrice: {
    color: "#4CAF50",
    fontWeight: "700",
    fontSize: 18,
  },

  planRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 6,
  },

  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 7,
  },

summaryLabel: {
  color: "#CBD5E1",
  fontSize: 15,
  fontWeight: "600",
},

planLabel: {
  color: "#CBD5E1",
  fontSize: 15,
  fontWeight: "600",
},

summaryValue: {
  color: "#FFFFFF",
  fontSize: 17,
  fontWeight: "700",
},

  quickActions: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    marginHorizontal: 16,
    marginBottom: 18,
  },

  quickButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1976D2",
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 22,
  },

  quickButtonText: {
    color: "#fff",
    marginLeft: 8,
    fontWeight: "600",
  },

paymentItem: {
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  backgroundColor: "#212A3B",
  borderRadius: 18,
  paddingHorizontal: 18,
  paddingVertical: 16,
  marginBottom: 14,

  borderWidth: 1,
  borderColor: "#2D3A52",
},


paymentAmount: {
  color: "#FFFFFF",
  fontSize: 24,
  fontWeight: "700",
},

paymentDate: {
  color: "#94A3B8",
  fontSize: 14,
},

paymentMode: {
  color: "#D4AF37",
  fontSize: 14,
  fontWeight: "600",
},

  emptyText: {
    color: "#888",
    textAlign: "center",
    paddingVertical: 18,
  },

  notesText: {
    color: "#ddd",
    lineHeight: 22,
    fontSize: 15,
  },

  actionContainer: {
    marginHorizontal: 16,
    marginBottom: 32,
    gap: 12,
  },

  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
    paddingVertical: 15,
  },

  actionButtonText: {
    color: "#fff",
    fontWeight: "700",
    marginLeft: 8,
    fontSize: 15,
  },

heroCard: {
  backgroundColor: "#172033",
  marginHorizontal: 16,
  marginTop: 16,
  marginBottom: 12,
  borderRadius: 18,

  paddingHorizontal: 18,
  paddingVertical: 16,

  borderWidth: 1,
  borderColor: "#22304A",
},


heroName: {
  color: "#FFFFFF",
  fontSize: 22,
  fontWeight: "800",
},


heroId: {
  color: "#A7B0C0",
  fontSize: 14,
  marginTop: 6,
},


heroISP: {
  color: "#D4AF37",
  fontSize: 15,
  fontWeight: "700",
  marginTop: 8,
},

summaryBlock: {
  alignItems: "center",
  paddingVertical: 10,
},

summaryHeading: {
  color: "#CBD5E1",
  fontSize: 15,
  fontWeight: "600",
},

summaryAmount: {
  fontSize: 34,
  fontWeight: "800",
  marginTop: 8,
},

summaryStatus: {
  color: "#94A3B8",
  fontSize: 14,
  marginTop: 6,
},

summaryDivider: {
  height: 1,
  backgroundColor: "#2A3447",
  marginVertical: 16,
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
  letterSpacing: 0.5,
  marginBottom: 6,
  textTransform: "uppercase",
},

detailValue: {
  color: "#FFFFFF",
  fontSize: 17,
  fontWeight: "700",
},

passwordRow: {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
},

summaryTop: {
  alignItems: "center",
  paddingVertical: 8,
},

summaryItem: {
  flexDirection: "row",
  justifyContent: "space-between",
  alignItems: "center",
  marginTop: 14,
},

summaryItemLabel: {
  color: "#94A3B8",
  fontSize: 13,
},

summaryItemValue: {
  color: "#FFFFFF",
  fontSize: 18,
  fontWeight: "700",
  marginTop: 2,
},


});
