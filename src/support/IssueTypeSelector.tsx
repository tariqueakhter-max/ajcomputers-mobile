import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  StyleSheet,
  ScrollView,
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

const OPTIONS = [
  { icon: "🌐", value: "Internet Down" },
  { icon: "🐢", value: "Slow Internet" },
  { icon: "📡", value: "Router / WiFi Issue" },
  { icon: "📺", value: "IPTV Issue" },
  { icon: "💰", value: "Billing Issue" },
  { icon: "🛠", value: "Installation Request" },
  { icon: "📞", value: "Other" },
];

type Props = {
  value: string;
  onChange: (value: string) => void;
};

export default function IssueTypeSelector({
  value,
  onChange,
}: Props) {

  const [visible, setVisible] =
    useState(false);

  return (
    <>

      <TouchableOpacity
        style={styles.selector}
        onPress={() => setVisible(true)}
      >

        <Text style={styles.value}>
          {OPTIONS.find(
            x => x.value === value
          )?.icon} {value}
        </Text>

        <Ionicons
          name="chevron-down"
          size={20}
          color="#D4AF37"
        />

      </TouchableOpacity>

      <Modal
        visible={visible}
        transparent
        animationType="fade"
      >

        <View style={styles.overlay}>

          <View style={styles.card}>

            <Text style={styles.title}>
              Select Issue Type
            </Text>

            <ScrollView>

              {OPTIONS.map(option => (

                <TouchableOpacity
                  key={option.value}
                  style={styles.item}
                  onPress={() => {

                    onChange(option.value);

                    setVisible(false);

                  }}
                >

                  <Text style={styles.itemText}>
                    {option.icon} {option.value}
                  </Text>

                </TouchableOpacity>

              ))}

            </ScrollView>

            <TouchableOpacity
              style={styles.closeButton}
              onPress={() =>
                setVisible(false)
              }
            >

              <Text style={styles.closeText}>
                Cancel
              </Text>

            </TouchableOpacity>

          </View>

        </View>

      </Modal>

    </>
  );

}

const styles = StyleSheet.create({

  selector: {
    backgroundColor: "#071126",
    borderRadius: 14,
    padding: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(212,175,55,.15)",
  },

  value: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "600",
  },

  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,.65)",
    justifyContent: "center",
    padding: 24,
  },

  card: {
    backgroundColor: "#0F1836",
    borderRadius: 24,
    padding: 20,
    borderWidth: 1,
    borderColor: "rgba(212,175,55,.2)",
    maxHeight: "75%",
  },

  title: {
    color: "#D4AF37",
    fontSize: 22,
    fontWeight: "800",
    marginBottom: 18,
    textAlign: "center",
  },

  item: {
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,.06)",
  },

  itemText: {
    color: "#FFFFFF",
    fontSize: 16,
  },

  closeButton: {
    marginTop: 18,
    backgroundColor: "#D4AF37",
    borderRadius: 14,
    padding: 15,
  },

  closeText: {
    color: "#071126",
    textAlign: "center",
    fontWeight: "800",
    fontSize: 15,
  },

});