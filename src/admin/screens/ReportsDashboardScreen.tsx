import React from "react";
import {
  SafeAreaView,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { useNavigation } from "@react-navigation/native";
import {
  MaterialCommunityIcons,
} from "@expo/vector-icons";

import {
  getDashboardStats,
} from "../services/dashboardService";

import {
  subscribeCustomers,
  subscribePayments,
  unsubscribeChannel,
} from "../services/realtimeService";

import { useToast } from "../../context/ToastContext";
import { handleError } from "../../services/errorHandler";


export default function ReportsDashboardScreen() {

  const navigation = useNavigation<any>();
const { showToast } = useToast();
const [stats, setStats] = React.useState<any>(null);
const [refreshing, setRefreshing] = React.useState(false);

React.useEffect(() => {
  loadDashboard();

  const customerChannel =
    subscribeCustomers(() => {
      loadDashboard();
    });

  const paymentChannel =
    subscribePayments(() => {
      loadDashboard();
    });

  return () => {
    unsubscribeChannel(customerChannel);
    unsubscribeChannel(paymentChannel);
  };
}, []);

async function loadDashboard() {
  try {
    const data = await getDashboardStats();
    setStats(data);
  } catch (e) {
    showToast(
      handleError(
        "REPORTS",
        e,
        "Unable to load reports."
      ),
      "error"
    );
  }
}

async function refresh() {
  setRefreshing(true);
  await loadDashboard();
  setRefreshing(false);
}

  return (

    <SafeAreaView style={styles.container}>

<ScrollView
  showsVerticalScrollIndicator={false}
  refreshControl={
    <RefreshControl
      refreshing={refreshing}
onRefresh={refresh}
      tintColor="#2563EB"
    />
  }
>

        <Text style={styles.title}>
          Reports Dashboard
        </Text>

        <Text style={styles.subtitle}>
          AJCOMPUTERS Admin Reports
        </Text>

<View style={styles.summaryRow}>

  <SummaryCard
    title="Today"
    value={`₹${stats?.todayCollection?.toLocaleString() ?? 0}`}
    color="#22C55E"
  />

  <SummaryCard
    title="Renewals"
    value={String(stats?.renewedToday ?? 0)}
    color="#2563EB"
  />

  <SummaryCard
    title="Due"
    value={String(stats?.dueCustomers ?? 0)}
    color="#F59E0B"
  />

  <SummaryCard
    title="Revenue"
    value={`₹${stats?.totalRevenue?.toLocaleString() ?? 0}`}
    color="#A855F7"
  />

</View>

        <View style={styles.grid}>

          <ReportCard
            title="Daily Report"
            color="#2563EB"
icon="calendar-today"
            onPress={() =>
  navigation.navigate(
    "DailyReport"
  )
}
          />

          <ReportCard
            title="Monthly Report"
            color="#16A34A"
icon="calendar-month"
            onPress={() =>
  navigation.navigate(
    "MonthlyReport"
  )
}

          />

          <ReportCard
            title="Collection Report"
            color="#F59E0B"
icon="cash"
            onPress={() =>
  navigation.navigate(
    "PaymentHistory"
  )
}

          />

          <ReportCard
            title="Due Report"
            color="#DC2626"
icon="cash-remove"
            onPress={() =>
  navigation.navigate(
    "Customers",
    {
      filter: "due",
    }
  )
}

          />

          <ReportCard
            title="Renewal Report"
            color="#7C3AED"
icon="refresh"
            onPress={() =>
  navigation.navigate(
    "Customers",
    {
      filter: "next_3_days",
    }
  )
}

          />

          <ReportCard
            title="Customer Report"
            color="#0891B2"
icon="account-group"
            onPress={() =>
  navigation.navigate(
    "Customers"
  )
}

          />

<ReportCard
  title="Plans Report"
  color="#0EA5E9"
  icon="wifi"
  onPress={() =>
    navigation.navigate("Plans")
  }
/>

        </View>

      </ScrollView>

    </SafeAreaView>

  );

}

function SummaryCard({
  title,
  value,
  color,
}: any) {

  return (

    <View
      style={styles.summaryCard}
    >

      <Text
        style={[
          styles.summaryValue,
          {
            color,
          },
        ]}
      >
        {value}
      </Text>

      <Text style={styles.summaryTitle}>
        {title}
      </Text>

    </View>

  );

}

function ReportCard({
  title,
  color,
  icon,
  onPress,
}: any) {

  return (

    <TouchableOpacity
      style={[
        styles.card,
        {
          
        },
      ]}
      onPress={onPress}
    >

      <View style={styles.row}>

<View
  style={[
    styles.iconBox,
    {
      backgroundColor: color,
    },
  ]}
>

<MaterialCommunityIcons
  name={icon}
  size={22}
  color="#FFF"
/>

</View>

<Text
  style={[
    styles.cardTitle,
    { flex: 1 },
  ]}
>
  {title}
</Text>

<MaterialCommunityIcons
  name="chevron-right"
  size={22}
  color="#94A3B8"
/>

</View>


    </TouchableOpacity>

  );

}

const styles = StyleSheet.create({

  container:{
    flex:1,
    backgroundColor:"#0F172A",
    padding:16,
  },

  title:{
    color:"#FFFFFF",
    fontSize:22,
    fontWeight:"700",
  },

  subtitle:{
    color:"#94A3B8",
    marginBottom:20,
    marginTop:4,
  },

summaryRow:{
  flexDirection:"row",
  justifyContent:"space-between",
  marginBottom:18,
},

summaryCard:{
  width:"23%",
  backgroundColor:"#1E293B",
  borderRadius:14,
  paddingVertical:14,
  alignItems:"center",
  borderWidth:1,
  borderColor:"#334155",
},

summaryValue:{
  fontSize:17,
  fontWeight:"800",
},

summaryTitle:{
  color:"#94A3B8",
  fontSize:11,
  marginTop:6,
},

  grid:{
    gap:12,
  },

card:{
  minHeight: 82,
    backgroundColor:"#1E293B",
    borderRadius:16,
    borderLeftWidth:5,
    padding:18,
  },

row:{
flexDirection:"row",
alignItems:"center",
justifyContent:"space-between",
},

iconBox:{
width:42,
height:42,
borderRadius:12,
justifyContent:"center",
alignItems:"center",
marginRight:14,
},


  cardTitle:{
    color:"#FFFFFF",
    fontSize:16,
    fontWeight:"700",
  },

});