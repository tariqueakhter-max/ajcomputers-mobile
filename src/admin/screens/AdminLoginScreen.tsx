import { validateAdminLogin } from "../services/adminAuthService";
import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
} from "react-native";

import { useNavigation } from "@react-navigation/native";
import { useToast } from "../../context/ToastContext";
import { handleError } from "../../services/errorHandler";


export default function AdminLoginScreen() {

  const navigation = useNavigation<any>();
  const { showToast } = useToast();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
  let admin;

  try {

    admin = await validateAdminLogin(
      username,
      password
    );

  } catch (error) {

    showToast(
      handleError(
        "ADMIN_AUTH",
        error,
        "Unable to sign in. Please try again."
      ),
      "error"
    );

    return;

  }

  if (!admin) {

    showToast(
      "Invalid Username or Password",
      "error"
    );

    return;
}



showToast(
  "Login Successful",
  "success"
);

navigation.replace("Dashboard");
};


  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.logoContainer}>
        <Image
          source={require("../../assets/images/logo.png")}
          style={styles.logo}
        />

        <Text style={styles.title}>AJCOMPUTERS</Text>
        <Text style={styles.subtitle}>Admin Panel</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.heading}>Administrator Login</Text>

        <TextInput
          placeholder="Username"
          placeholderTextColor="#94a3b8"
          value={username}
          onChangeText={setUsername}
          style={styles.input}
        />

        <TextInput
          placeholder="Password"
          placeholderTextColor="#94a3b8"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
          style={styles.input}
        />

        <TouchableOpacity
          style={styles.button}
          onPress={login}
        >
          <Text style={styles.buttonText}>
            Login
          </Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.version}>
        AJCOMPUTERS Admin v1.0
      </Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
    justifyContent: "center",
    padding: 24,
  },

  logoContainer: {
    alignItems: "center",
    marginBottom: 40,
  },

  logo: {
    width: 90,
    height: 90,
    resizeMode: "contain",
  },

  title: {
    color: "#ffffff",
    fontSize: 30,
    fontWeight: "800",
    marginTop: 20,
  },

  subtitle: {
    color: "#38bdf8",
    fontSize: 16,
    marginTop: 6,
  },

  card: {
    backgroundColor: "#1e293b",
    borderRadius: 20,
    padding: 24,
    borderWidth: 1,
    borderColor: "#334155",
  },

  heading: {
    color: "#ffffff",
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 20,
  },

  input: {
    backgroundColor: "#0f172a",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    color: "#ffffff",
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#334155",
  },

  button: {
    backgroundColor: "#2563eb",
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 8,
  },

  buttonText: {
    color: "#ffffff",
    fontWeight: "700",
    fontSize: 16,
  },

  version: {
    marginTop: 30,
    textAlign: "center",
    color: "#64748b",
  },
});