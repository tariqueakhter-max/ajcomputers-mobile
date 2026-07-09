import React from "react";
import {
  SafeAreaView,
  StyleSheet,
} from "react-native";

import PlanForm from "../components/PlanForm";

export default function AddPlanScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <PlanForm mode="add" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F172A",
  },
});