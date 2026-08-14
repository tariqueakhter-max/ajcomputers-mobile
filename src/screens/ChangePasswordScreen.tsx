import React, {
  useState,
} from "react";

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";

import { changeCustomerPassword } from "../services/authService";

export default function ChangePasswordScreen({
  customer,
  onBack,
}: any) {
  const [currentPassword, setCurrentPassword] =
    useState("");

  const [newPassword, setNewPassword] =
    useState("");

  const [confirmPassword, setConfirmPassword] =
    useState("");

  async function changePassword() {
    try {
      if (!currentPassword) {
        Alert.alert(
          "Error",
          "Enter your current password"
        );
        return;
      }

      if (!newPassword.trim()) {
        Alert.alert(
          "Error",
          "Enter a new password"
        );
        return;
      }

      if (newPassword.length < 6) {
        Alert.alert(
          "Error",
          "Password must contain at least 6 characters"
        );
        return;
      }

      if (
        newPassword !==
        confirmPassword
      ) {
        Alert.alert(
          "Error",
          "Passwords do not match"
        );
        return;
      }

      const updated = await changeCustomerPassword(
        customer.id,
        currentPassword,
        newPassword
      );

      if (!updated) {
        Alert.alert(
          "Error",
          "Current password is incorrect"
        );
        return;
      }

      Alert.alert(
        "Success",
        "Password changed successfully",
        [
          {
            text: "OK",
            onPress: onBack,
          },
        ]
      );
    } catch {
      Alert.alert(
        "Error",
        "Unable to update password"
      );
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Change Password
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Current Password"
        placeholderTextColor="#888"
        secureTextEntry
        value={currentPassword}
        onChangeText={
          setCurrentPassword
        }
      />

      <TextInput
        style={styles.input}
        placeholder="New Password"
        placeholderTextColor="#888"
        secureTextEntry
        value={newPassword}
        onChangeText={
          setNewPassword
        }
      />

      <TextInput
        style={styles.input}
        placeholder="Confirm Password"
        placeholderTextColor="#888"
        secureTextEntry
        value={confirmPassword}
        onChangeText={
          setConfirmPassword
        }
      />

      <TouchableOpacity
        style={styles.button}
        onPress={
          changePassword
        }
      >
        <Text style={styles.buttonText}>
          Update Password
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.backButton}
        onPress={onBack}
      >
        <Text
          style={styles.backText}
        >
          Back
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles =
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor:
        "#071126",
      padding: 20,
    },

    title: {
      color: "#D4AF37",
      fontSize: 28,
      fontWeight: "800",
      marginTop: 60,
      marginBottom: 30,
    },

    input: {
      backgroundColor:
        "#0F1836",
      color: "#FFFFFF",
      borderRadius: 18,
      padding: 16,
      marginBottom: 15,
      borderWidth: 1,
      borderColor:
        "#1E2B52",
    },

    button: {
      backgroundColor:
        "#D4AF37",
      padding: 18,
      borderRadius: 20,
      marginTop: 10,
    },

    buttonText: {
      textAlign: "center",
      fontWeight: "800",
      color: "#000",
      fontSize: 16,
    },

    backButton: {
      marginTop: 20,
      alignItems: "center",
    },

    backText: {
      color: "#FFFFFF",
      fontSize: 16,
    },
  });