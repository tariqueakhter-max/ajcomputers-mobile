import React, {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
} from "react-native";


import {
  MaterialCommunityIcons,
} from "@expo/vector-icons";

import {
  getCustomers,
  searchCustomers,
} from "../../services/billing";

interface Props {
  selectedCustomer: any;
  onSelect: (customer: any) => void;

  placeholder?: string;
  showCustomerId?: boolean;
  showMobile?: boolean;
  autoFocus?: boolean;
}

export default function CustomerSelector({

  selectedCustomer,

  onSelect,

  placeholder = "Search Customer",

  showCustomerId = true,

  showMobile = true,

  autoFocus = false,

}: Props) {

  const [search, setSearch] =
    useState("");

  const [debouncedSearch,
    setDebouncedSearch] =
    useState("");

  const [customers,
    setCustomers] =
    useState<any[]>([]);

const [loading,
  setLoading] =
  useState(false);

  const [expanded,
    setExpanded] =
    useState(false);

useEffect(() => {
  if (selectedCustomer) {
    setSearch("");
    setExpanded(false);
  }
}, [selectedCustomer]);


  useEffect(() => {

    const timer = setTimeout(() => {

      setDebouncedSearch(
        search.trim()
      );

    }, 300);

    return () =>
      clearTimeout(timer);

  }, [search]);

  useEffect(() => {

    doSearch();

  }, [debouncedSearch]);

  async function loadCustomers() {

    try {

      setLoading(true);

      const list =
        await getCustomers();

      setCustomers(list ?? []);

    }

    finally {

      setLoading(false);

    }

  }

async function doSearch() {

  if (debouncedSearch.length < 2) {
    setCustomers([]);
    return;
  }

  try {
    setLoading(true);

    const list = await searchCustomers(
      debouncedSearch
    );

    setCustomers(list);

  } finally {
    setLoading(false);
  }

}



  function renderCustomer({
    item,
  }: {
    item: any;
  }) {
    const active =
      selectedCustomer?.id === item.id;

    return (
      <TouchableOpacity
        activeOpacity={0.85}
        style={[
          styles.customerCard,
          active &&
            styles.customerCardActive,
        ]}
        onPress={() => {
          onSelect(item);
          setExpanded(false);
          setSearch("");
        }}
      >
        <View style={{ flex: 1 }}>

          <Text style={styles.customerName}>
            {item.customer_name}
          </Text>

          {showCustomerId && (
            <Text style={styles.customerId}>
              {item.customer_id}
            </Text>
          )}

          {showMobile && (
            <Text style={styles.mobile}>
              {item.mobile_number || "-"}
            </Text>
          )}

        </View>

        {active && (
          <MaterialCommunityIcons
            name="check-circle"
            size={24}
            color="#22C55E"
          />
        )}

      </TouchableOpacity>
    );
  }

  return (

    <View>

      <TouchableOpacity
        activeOpacity={0.9}
        style={styles.selector}
        onPress={() =>
          setExpanded(!expanded)
        }
      >

        <View
          style={{ flex: 1 }}
        >

          <View>

  <Text style={styles.selectedText}>
    {selectedCustomer
      ? selectedCustomer.customer_name
      : "Select Customer"}
  </Text>

  {selectedCustomer && (

    <Text
      style={styles.customerSubtitle}
    >
      {selectedCustomer.customer_id}
      {" • "}
      {selectedCustomer.mobile_number}
    </Text>

  )}

</View>



        </View>

        <MaterialCommunityIcons
          name={
            expanded
              ? "chevron-up"
              : "chevron-down"
          }
          size={24}
          color="#94A3B8"
        />

      </TouchableOpacity>

      {expanded && (

        <View style={styles.dropdown}>

          <View
            style={styles.searchContainer}
          >

            <MaterialCommunityIcons
              name="magnify"
              size={20}
              color="#94A3B8"
            />

            <TextInput
              autoFocus={autoFocus}
              placeholder={placeholder}
              placeholderTextColor="#64748B"
              value={search}
              onChangeText={setSearch}
              style={styles.searchInput}
            />

          </View>

          {loading ? (

            <ActivityIndicator
              size="large"
              color="#2563EB"
              style={{
                marginVertical: 24,
              }}
            />

          ) : (

<ScrollView
  style={{ maxHeight: 320 }}
  nestedScrollEnabled
  keyboardShouldPersistTaps="handled"
>
  {customers.length === 0 ? (
    <Text style={styles.empty}>
      {debouncedSearch.length < 2
        ? "Type at least 2 characters to search."
        : "No customers found."}
    </Text>
  ) : (
    customers.map((item) => (
      <View key={item.id}>
        {renderCustomer({ item })}
      </View>
    ))
  )}
</ScrollView>


          )}

        </View>

      )}

    </View>

  );

}

const styles = StyleSheet.create({

  selector: {
    backgroundColor: "#0F172A",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#334155",
    paddingHorizontal: 16,
    height: 56,
    flexDirection: "row",
    alignItems: "center",
  },

  selectedText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "600",
  },

customerSubtitle: {
  color: "#94A3B8",
  fontSize: 12,
  marginTop: 3,
},

dropdown: {
  marginTop: 12,
  backgroundColor: "#172033",
  borderRadius: 16,
  borderWidth: 1,
  borderColor: "#22324A",
  overflow: "hidden",
  maxHeight: 400,
},


  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#0F172A",
    margin: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#334155",
    paddingHorizontal: 12,
    height: 48,
  },

  searchInput: {
    flex: 1,
    color: "#FFFFFF",
    fontSize: 15,
    marginLeft: 10,
  },

  customerCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: "#22324A",
    backgroundColor: "#172033",
  },

  customerCardActive: {
    backgroundColor: "#1D4ED8",
  },

  customerName: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },

  customerId: {
    color: "#60A5FA",
    fontSize: 12,
    marginTop: 4,
    fontWeight: "600",
  },

  mobile: {
    color: "#94A3B8",
    fontSize: 12,
    marginTop: 3,
  },

  empty: {
    color: "#94A3B8",
    textAlign: "center",
    paddingVertical: 24,
    fontSize: 14,
  },

});

