import LoadingOverlay from "../ui/LoadingOverlay";
import Logger from "../services/logger";
import { APP } from "../config/app";
import React, { useEffect, useState, } from "react";
import { View, StyleSheet, Alert, ScrollView, KeyboardAvoidingView, Platform, } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { saveCustomer, } from "../services/storageService";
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

    const id =
      await AsyncStorage.getItem(
        "remember_customer_id"
      );

    const savedPassword =
      await AsyncStorage.getItem(
        "remember_customer_password"
      );

    if (id) {
      setCustomerId(id);
    }

    if (savedPassword) {
      setPassword(savedPassword);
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

      const response = await fetch(
        `https://wnjkkjbwlopgralnckhk.supabase.co/rest/v1/billing_customers?customer_id=eq.${customerId}&portal_password=eq.${password}&select=*`,
        {
          headers: {

            apikey:
              process.env
                .EXPO_PUBLIC_SUPABASE_ANON_KEY || "",

            Authorization: `Bearer ${
              process.env
                .EXPO_PUBLIC_SUPABASE_ANON_KEY || ""
            }`,

          },
        }
      );

      const data =
        await response.json();

      if (!data?.length) {

        setLoading(false);

Logger.warn(
"AUTH",
"Invalid Login Attempt"
);
        return;

      }

if (rememberMe) {

  await AsyncStorage.setItem(
    "remember_customer_id",
    customerId
  );

  await AsyncStorage.setItem(
    "remember_customer_password",
    password
  );

} else {

  await AsyncStorage.multiRemove([
    "remember_customer_id",
    "remember_customer_password",
  ]);

}


      await saveCustomer(
        data[0]
      );

      setLoading(false);

Logger.auth("Login Successful");

onLogin(data[0]);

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