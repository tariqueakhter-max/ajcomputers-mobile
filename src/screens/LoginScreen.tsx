import LoadingOverlay from "../ui/LoadingOverlay";
import Logger from "../services/logger";
import { APP } from "../config/app";
import React, { useEffect, useState, } from "react";
import { View, StyleSheet, Alert, ScrollView, KeyboardAvoidingView, Platform, } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { saveCustomer, } from "../services/storageService";
import { loginCustomer } from "../services/authService";
import AnimatedLogo from "../auth/AnimatedLogo";
import LoginCard from "../auth/LoginCard";
import RememberMe from "../auth/RememberMe";
import HelpSection from "../auth/HelpSection";
import { useToast, } from "../context/ToastContext";


export default function LoginScreen({
  onLogin,
}: any) {

  const [customerId, setCustomerId] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [loading, setLoading] =
    useState(false);

const {
showToast,
}=useToast();


  const [rememberMe, setRememberMe] =
    useState(true);

  useEffect(() => {

    loadRememberedCustomer();

  }, []);


async function loadRememberedCustomer() {

  try {

    await AsyncStorage.removeItem(
      "remember_customer_password"
    );

    const id =
      await AsyncStorage.getItem(
        "remember_customer_id"
      );

    if (id) {
      setCustomerId(id);
    }

  } catch (error) {

    Logger.error(
      "AUTH",
      "Unable to load remembered credentials"
    );

  }

}


  async function login() {

    if (!customerId.trim()) {
      showToast(
"Invalid Customer ID or Password",
"error"
);

      return;
    }

    if (!password.trim()) {
      Alert.alert(
        "Password",
        "Please enter your password."
      );
      return;
    }

    setLoading(true);

    try {

      const customer = await loginCustomer(
        customerId.trim(),
        password
      );

      if (!customer) {

        setLoading(false);

Logger.warn(
"AUTH",
"Invalid Login Attempt"
);

showToast(
"Invalid Customer ID or Password",
"error"
);
        return;

      }

if (rememberMe) {

  await AsyncStorage.setItem(
    "remember_customer_id",
    customerId.trim()
  );

} else {

  await AsyncStorage.removeItem(
    "remember_customer_id"
  );

}


      await saveCustomer(
        customer
      );

      setLoading(false);

Logger.auth("Login Successful");

onLogin(customer);

showToast(
"Welcome Back!",
"success"
);

    } catch {

      setLoading(false);

Logger.error(
"AUTH",
"Unable to connect to server."
);

      showToast(
"Unable to connect to server.",
"error"
);


    }

  }

  return (

<KeyboardAvoidingView
style={styles.container}
behavior={
Platform.OS === "ios"
? "padding"
: undefined
}
>

<ScrollView
contentContainerStyle={{
flexGrow:1,
justifyContent:"center",
padding:24,
}}
showsVerticalScrollIndicator={false}
>

<AnimatedLogo />

<LoginCard
customerId={customerId}
password={password}
loading={loading}
onCustomerIdChange={setCustomerId}
onPasswordChange={setPassword}
onLogin={login}
/>

<RememberMe
checked={rememberMe}
onToggle={() =>
setRememberMe(!rememberMe)
}
/>

<HelpSection />

</ScrollView>

<LoadingOverlay
visible={loading}
text="Signing In..."
/>

</KeyboardAvoidingView>

  );

}

const styles = StyleSheet.create({

container:{
flex:1,
backgroundColor:"#071126",
},

});