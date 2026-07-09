import React from "react";
import {
  SafeAreaView,
  StyleSheet,
} from "react-native";

import {
  useRoute,
} from "@react-navigation/native";

import PlanForm from "../components/PlanForm";

export default function EditPlanScreen() {
  const route = useRoute<any>();

  return (
    <SafeAreaView style={styles.container}>
      <PlanForm
        mode="edit"
        planId={route.params.planId}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F172A",
  },
});