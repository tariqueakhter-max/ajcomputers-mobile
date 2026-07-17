import React, { useEffect, useMemo, useState } from "react";

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from "react-native";

import { MaterialCommunityIcons } from "@expo/vector-icons";
import { searchCustomers } from "../../services/customerSearchService";

type Props = {
  navigation: any;
  onClose: () => void;
};

type SearchItem = {
  id: string;
  type: "customer" | "screen";
  title: string;
  subtitle: string;
  icon: string;
  screen?: string;
  customer?: any;
};

const SCREEN_RESULTS: SearchItem[] = [
  {
    id: "customers",
    type: "screen",
    title: "Customers",
    subtitle: "Customer Management",
    icon: "account-group",
    screen: "Customers",
  },
  {
    id: "payments",
    type: "screen",
    title: "Payments Explorer",
    subtitle: "Payments",
    icon: "cash",
    screen: "PaymentsExplorer",
  },
  {
    id: "receive",
    type: "screen",
    title: "Receive Payment",
    subtitle: "Collect Payment",
    icon: "cash-fast",
    screen: "QuickReceivePayment",
  },
  {
    id: "renew",
    type: "screen",
    title: "Renew Customer",
    subtitle: "Renew Service",
    icon: "calendar-refresh",
    screen: "QuickRenewCustomer",
  },
  {
    id: "plans",
    type: "screen",
    title: "Plans",
    subtitle: "Internet Plans",
    icon: "wifi",
    screen: "Plans",
  },
  {
    id: "reports",
    type: "screen",
    title: "Reports",
    subtitle: "Reports Dashboard",
    icon: "chart-box",
    screen: "ReportsDashboard",
  },
  {
    id: "finance",
    type: "screen",
    title: "Finance",
    subtitle: "Finance Dashboard",
    icon: "finance",
    screen: "FinanceDashboard",
  },
  {
    id: "tickets",
    type: "screen",
    title: "Tickets",
    subtitle: "Support Tickets",
    icon: "ticket",
    screen: "Tickets",
  },
  {
    id: "settings",
    type: "screen",
    title: "Settings",
    subtitle: "Application Settings",
    icon: "cog",
    screen: "Settings",
  },
];

export default function GlobalSearchPanel({
  navigation,
  onClose,
}: Props) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchItem[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const timer = setTimeout(async () => {
      const q = query.trim().toLowerCase();

      if (!q) {
        setResults([]);
        return;
      }

      setLoading(true);

      try {
        const customers = await searchCustomers(q);

        const customerResults: SearchItem[] = customers.map((c: any) => ({
          id: c.id,
          type: "customer",
          title:
            c.customer_name ||
            "Unknown Customer",
          subtitle:
            c.customer_id ||
            c.mobile_number ||
            "",
          icon: "account-circle",
          customer: c,
        }));

        const screenResults = SCREEN_RESULTS.filter(
          (s) =>
            s.title.toLowerCase().includes(q) ||
            s.subtitle.toLowerCase().includes(q)
        );

        setResults([
          ...customerResults,
          ...screenResults,
        ]);
      } catch (e) {
        console.log(e);
        setResults([]);
      } finally {
        setLoading(false);
      }
}, 100);

    return () => clearTimeout(timer);
  }, [query]);

  const empty = useMemo(
    () => query.trim().length === 0,
    [query]
  );

  return (
    <View style={styles.container}>

      <View style={styles.searchBar}>

        <MaterialCommunityIcons
          name="magnify"
          size={22}
          color="#94A3B8"
        />

        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Search customers, payments, plans..."
          placeholderTextColor="#64748B"
          autoFocus
          style={styles.input}
        />

        <TouchableOpacity
          onPress={onClose}
        >
          <MaterialCommunityIcons
            name="close"
            size={22}
            color="#FFFFFF"
          />
        </TouchableOpacity>

      </View>

      {empty ? (

        <View style={styles.empty}>

          <MaterialCommunityIcons
            name="magnify-scan"
            size={56}
            color="#334155"
          />

          <Text style={styles.emptyTitle}>
            Global Search
          </Text>

          <Text style={styles.emptySubtitle}>
            Search customers, customer IDs,
            mobile numbers, payments,
            plans, reports and more.
          </Text>

        </View>

      ) : loading ? (

        <View style={styles.loading}>

          <MaterialCommunityIcons
            name="loading"
            size={40}
            color="#3B82F6"
          />

          <Text style={styles.loadingText}>
            Searching...
          </Text>

        </View>

      ) : (

<ScrollView
  style={styles.results}
  showsVerticalScrollIndicator={false}
  keyboardShouldPersistTaps="handled"
>

  {results.length === 0 ? (

    <View style={styles.empty}>

      <MaterialCommunityIcons
        name="database-search"
        size={54}
        color="#334155"
      />

      <Text style={styles.emptyTitle}>
        No Results Found
      </Text>

      <Text style={styles.emptySubtitle}>
        Try another keyword.
      </Text>

    </View>

  ) : (

    results.map((item) => (

      <TouchableOpacity
        key={item.id}
        style={styles.item}
        activeOpacity={0.8}
        onPress={() => {

          onClose();

          if (item.type === "customer") {
            navigation.navigate("CustomerDetails", {
              customerId: item.customer.id,
            });
          } else {
            navigation.navigate(item.screen!);
          }

        }}
      >

        <MaterialCommunityIcons
          name={item.icon as any}
          size={24}
          color="#3B82F6"
        />

        <View style={styles.info}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.subtitle}>{item.subtitle}</Text>
        </View>

        <MaterialCommunityIcons
          name="chevron-right"
          size={22}
          color="#64748B"
        />

      </TouchableOpacity>

    ))

  )}

</ScrollView>


      )}

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    backgroundColor: "#172235",
    marginHorizontal: 16,
    marginTop: 12,
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: "#2A3C57",
     height: 650,
  maxHeight: "85%",
  },

  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#0F172A",
    borderRadius: 12,
    paddingHorizontal: 14,
    height: 52,
  },

  input: {
    flex: 1,
    color: "#FFFFFF",
    marginLeft: 10,
    fontSize: 16,
  },

  loading: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 60,
  },

  loadingText: {
    color: "#94A3B8",
    marginTop: 12,
    fontSize: 15,
  },

  empty: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 60,
    paddingHorizontal: 20,
  },

  emptyTitle: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "700",
    marginTop: 18,
  },

  emptySubtitle: {
    color: "#94A3B8",
    fontSize: 14,
    marginTop: 8,
    textAlign: "center",
    lineHeight: 22,
  },

  item: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1E293B",
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 14,
    marginTop: 10,
    borderWidth: 1,
    borderColor: "#27364B",
  },

  info: {
    flex: 1,
    marginLeft: 14,
  },

  title: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },

  subtitle: {
    color: "#94A3B8",
    fontSize: 13,
    marginTop: 3,
  },

results: {
  marginTop: 12,
  maxHeight: 420,
},

});

