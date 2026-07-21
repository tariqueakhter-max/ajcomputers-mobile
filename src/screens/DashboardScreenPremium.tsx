import {
  HeroCard,
  AccountHealthCard,
  ServiceStatusCard,
  BroadbandDetailsCard,
  AnnouncementModal,
} from "../dashboard";


import React, {
  useEffect,
  useState,
  useCallback,
} from "react";

import {
getDashboardCustomer,
getLatestAnnouncement,
} from "../services/dashboardService";

import {
subscribeToCustomer,
unsubscribe,
} from "../services/realtimeService";

import {
  ScrollView,
  View,
  Text,
  StyleSheet,
  RefreshControl,
  ActivityIndicator,
  TouchableOpacity,
  Animated,
  Easing,
  Platform,
} from "react-native";


import {
  formatDate,
  calculateExpiryDate,
  getDaysRemaining,
} from "../utils/dateUtils";


export default function DashboardScreenPremium({
  customer,
  setActiveTab,
}: {
  customer: any;
  setActiveTab: (tab: string) => void;
})


{


const [
  announcement,
  setAnnouncement,
] = useState<any>(null);

const fadeAnim = React.useRef(
  new Animated.Value(0)
).current;

const [
  showAnnouncementModal,
  setShowAnnouncementModal,
] = useState(false);

const [customerData, setCustomerData] =
  useState(customer);

const [refreshing, setRefreshing] =
  useState(false);

const [loading, setLoading] =
  useState(true);

const [error, setError] =
  useState<string | null>(null);

const [
  showDetails,
  setShowDetails,
] = useState(false);


async function refreshDashboard() {
  setRefreshing(true);

try {
  await loadLatestCustomer();
  await loadAnnouncement();
} finally {
  setRefreshing(false);
}

}

async function loadAnnouncement(){

const data=
await getLatestAnnouncement();

if(!data) return;

setAnnouncement(data);

if(!showAnnouncementModal){

setShowAnnouncementModal(true);

}

}


useEffect(() => {

  loadLatestCustomer();

  loadAnnouncement();

  const channel = subscribeToCustomer(
    customer.id,
    loadLatestCustomer
  );

  return () => {

    unsubscribe(channel);

  };

}, []);

useEffect(() => {
  if (loading) return;

  Animated.timing(fadeAnim, {
    toValue: 1,
    duration: 450,
    easing: Easing.out(Easing.cubic),
    useNativeDriver: true,
  }).start();
}, [loading]);


useEffect(() => {

  if (!announcement) return;

  const timer =
    setTimeout(() => {

      setShowAnnouncementModal(false);

    }, 10000);

  return () =>
    clearTimeout(timer);

}, [announcement]);


const loadLatestCustomer = useCallback(async () => {
  try {
    setError(null);

    const data =
      await getDashboardCustomer(customer.id);

    if (data) {
  setCustomerData(data);
}


  } catch (err) {
console.error(err);

    setError(
      "Unable to refresh dashboard."
    );
  } finally {
    setLoading(false);
  }
}, [customer.id]);


  const expiryDate =
    calculateExpiryDate(
      customerData.renewal_date,
      customerData.plan_validity
    );

  const daysRemaining =
    getDaysRemaining(expiryDate);

  const active =
    daysRemaining >= 0;

const dueAmount =
  Number(
    customerData.total_due_amount || 0
  );

const planAmount =
  Number(
    customerData.plan_amount || 0
  );

let accountStatus =
  "Account Clear";

let accountColor =
  "#16A34A";

let accountMessage =
  "Thank you for paying on time.";

if (dueAmount > 0) {

  accountStatus =
    "Payment Pending";

  accountColor =
    "#F59E0B";

  accountMessage =
    "Please clear your outstanding dues.";

}

if (dueAmount > planAmount) {

  accountStatus =
    "Service At Risk";

  accountColor =
    "#DC2626";

  accountMessage =
    "Your outstanding dues exceed one month's plan amount.";

}

let paymentHealth = 100;

if (planAmount > 0) {

  paymentHealth = Math.max(
    0,
    Math.min(
      100,
      Math.round(
        ((planAmount - dueAmount) /
          planAmount) *
          100
      )
    )
  );

}

const rawPlan =
  customerData.plan_name || "";

const speedMatch =
  rawPlan.match(/(\d+)\s*Mbps/i);

const planSpeed =
  speedMatch
    ? `${speedMatch[1]} Mbps`
    : "Broadband";

const planTitle =
  rawPlan
    .split("_")[0]
    ?.replace(
      /^\w/,
      (c: string) => c.toUpperCase()
    ) + " Plan";

if (loading) {
  return (
    <View style={styles.loadingContainer}>
      <ActivityIndicator
        size="large"
        color="#D4AF37"
      />

      <Text style={styles.loadingText}>
        Loading your account...
      </Text>
    </View>
  );
}

if (error) {
  return (
    <View style={styles.loadingContainer}>
      <Text style={styles.errorTitle}>
        Unable to Load Dashboard
      </Text>

      <Text style={styles.errorText}>
        {error}
      </Text>

      <TouchableOpacity
        style={styles.retryButton}
        onPress={async () => {
  setLoading(true);
  await loadLatestCustomer();
}}
      >
        <Text style={styles.retryText}>
          Retry
        </Text>
      </TouchableOpacity>
    </View>
  );
}


  return (
  <Animated.View
    style={{
      flex: 1,
      opacity: fadeAnim,
      transform: [
        {
          translateY: fadeAnim.interpolate({
            inputRange: [0, 1],
            outputRange: [20, 0],
          }),
        },
      ],
    }}
  >
<ScrollView
  keyboardShouldPersistTaps="handled"
  style={styles.container}
  refreshControl={
    <RefreshControl
  refreshing={refreshing}
  onRefresh={refreshDashboard}
  colors={["#D4AF37"]}
  tintColor="#D4AF37"
  progressBackgroundColor="#071126"
  progressViewOffset={Platform.OS === "android" ? 20 : 0}
/>

  }
contentContainerStyle={{
  paddingTop: 8,
  paddingBottom: 110,
}}

      showsVerticalScrollIndicator={
        false
      }
    >


<AnnouncementModal
  visible={showAnnouncementModal}
  announcement={announcement}
  onClose={() =>
    setShowAnnouncementModal(false)
  }
/>



<View style={styles.sectionCompact}>
  <HeroCard
    customerData={customerData}
    active={active}
    planSpeed={planSpeed}
  />
</View>

<View style={styles.sectionCompact}>
  <AccountHealthCard
    paymentHealth={paymentHealth}
    accountColor={accountColor}
    accountStatus={accountStatus}
    accountMessage={accountMessage}
    dueAmount={dueAmount}
    setActiveTab={setActiveTab}
  />
</View>


<View style={styles.sectionCompact}>
  <ServiceStatusCard
    daysRemaining={daysRemaining}
    planValidity={customerData.plan_validity}
    active={active}
    planSpeed={planSpeed}
  />
</View>



<View style={styles.sectionCompact}>
  <BroadbandDetailsCard
    showDetails={showDetails}
    setShowDetails={setShowDetails}
    customerData={customerData}
    expiryDate={expiryDate}
    planTitle={planTitle}
    formatDate={formatDate}
  />
</View>


</ScrollView>
</Animated.View>
);

}


const styles = StyleSheet.create({



container: {
  flex: 1,
  backgroundColor: "#071126",
  paddingHorizontal: 18,
},


loadingContainer: {
  flex: 1,
  justifyContent: "center",
  alignItems: "center",
  backgroundColor: "#071126",
  padding: 30,
},

loadingText: {
  color: "#FFFFFF",
  marginTop: 16,
  fontSize: 16,
},

errorTitle: {
  color: "#FFFFFF",
  fontSize: 22,
  fontWeight: "700",
  marginBottom: 12,
},

errorText: {
  color: "#9CA3AF",
  textAlign: "center",
  marginBottom: 24,
},

retryButton: {
  backgroundColor: "#D4AF37",
  paddingHorizontal: 28,
  paddingVertical: 12,
  borderRadius: 12,
},

retryText: {
  color: "#071126",
  fontWeight: "700",
  fontSize: 16,
},

sectionCompact: {
  marginBottom: 6,
},

  
});