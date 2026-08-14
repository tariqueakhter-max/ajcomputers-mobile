import React, { useEffect, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { useNavigation } from "@react-navigation/native";

import {
  createPlan,
  getPlan,
  updatePlan,
  deletePlan,
} from "../services/planService";

import Toast from "../../ui/Toast";
import { handleError } from "../../services/errorHandler";

export default function PlanForm({
  mode = "add",
  planId,
}: any) {

  const navigation = useNavigation<any>();

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [validity, setValidity] = useState("");
  const [speed, setSpeed] = useState("");
  const [description, setDescription] = useState("");

  const [saving, setSaving] = useState(false);

  const [toastVisible, setToastVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastType, setToastType] =
    useState<"success" | "error">("success");

  useEffect(() => {
    if (mode === "edit") {
      loadPlan();
    }
  }, []);

  async function loadPlan() {
    let plan;

    try {
      plan = await getPlan(planId);
    } catch (error) {
      setToastType("error");
      setToastMessage(
        handleError(
          "PLANS",
          error,
          "Unable to load this plan."
        )
      );
      setToastVisible(true);

      return;
    }

    setName(plan.name);
    setPrice(String(plan.price));
    setValidity(String(plan.validity_days));
    setSpeed(plan.speed ?? "");
    setDescription(plan.description ?? "");
  }

  async function save() {

    if (!name || !price || !validity) {
      setToastType("error");
      setToastMessage("Fill all required fields.");
      setToastVisible(true);
      return;
    }

    try {

      setSaving(true);

      const payload = {
        id: planId,
        name,
        price: Number(price),
        validity_days: Number(validity),
        speed,
        description,
        popular: false,
      };

      if (mode === "add") {
        await createPlan(payload);
      } else {
        await updatePlan(payload);
      }

      setToastType("success");
      setToastMessage(
        mode === "add"
          ? "Plan created."
          : "Plan updated."
      );

      setToastVisible(true);

      setTimeout(() => {
        navigation.goBack();
      }, 1000);

    } catch (error) {

      setToastType("error");
      setToastMessage(
        handleError(
          "PLANS",
          error,
          "Unable to save plan."
        )
      );
      setToastVisible(true);

    } finally {

      setSaving(false);

    }
  }

  async function removePlan() {

    if (mode !== "edit") return;

    try {

      await deletePlan(planId);

      navigation.goBack();

    } catch (error) {

      setToastType("error");
      setToastMessage(
        handleError(
          "PLANS",
          error,
          "Unable to delete plan."
        )
      );
      setToastVisible(true);

    }

  }

  return (
    <ScrollView contentContainerStyle={styles.container}>

      <Text style={styles.title}>
        {mode === "add" ? "Add Plan" : "Edit Plan"}
      </Text>

      <Input
        label="Plan Name"
        value={name}
        onChangeText={setName}
      />

      <Input
        label="Price"
        keyboardType="numeric"
        value={price}
        onChangeText={setPrice}
      />

      <Input
        label="Validity (Days)"
        keyboardType="numeric"
        value={validity}
        onChangeText={setValidity}
      />

      <Input
        label="Speed"
        value={speed}
        onChangeText={setSpeed}
      />

      <Input
        label="Description"
        value={description}
        onChangeText={setDescription}
      />

      <TouchableOpacity
        style={styles.save}
        disabled={saving}
        onPress={save}
      >
        <Text style={styles.saveText}>
          {saving ? "Saving..." : "Save Plan"}
        </Text>
      </TouchableOpacity>

      {mode === "edit" && (
        <TouchableOpacity
          style={styles.delete}
          onPress={removePlan}
        >
          <Text style={styles.deleteText}>
            Delete Plan
          </Text>
        </TouchableOpacity>
      )}

      <Toast
        visible={toastVisible}
        message={toastMessage}
        type={toastType}
        onHide={() => setToastVisible(false)}
      />

    </ScrollView>
  );
}

function Input({ label, ...props }: any) {
  return (
    <View>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        {...props}
        style={styles.input}
        placeholder={label}
        placeholderTextColor="#64748B"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#0F172A",
    paddingBottom: 40,
  },
  title: {
    color: "#FFF",
    fontSize: 28,
    fontWeight: "800",
    marginBottom: 20,
  },
  label: {
    color: "#FFF",
    marginTop: 16,
    marginBottom: 8,
    fontWeight: "700",
  },
  input: {
    backgroundColor: "#1E293B",
    borderRadius: 14,
    height: 54,
    color: "#FFF",
    paddingHorizontal: 16,
  },
  save: {
    backgroundColor: "#2563EB",
    padding: 18,
    borderRadius: 16,
    marginTop: 30,
    alignItems: "center",
  },
  saveText: {
    color: "#FFF",
    fontWeight: "700",
    fontSize: 18,
  },
  delete: {
    marginTop: 16,
    backgroundColor: "#DC2626",
    padding: 18,
    borderRadius: 16,
    alignItems: "center",
  },
  deleteText: {
    color: "#FFF",
    fontWeight: "700",
    fontSize: 18,
  },
});