import React from "react";

import {
  SafeAreaView,
  StyleSheet,
} from "react-native";

import {
  useRoute,
} from "@react-navigation/native";

import CustomerForm
  from "../components/CustomerForm";

export default function EditCustomerScreen() {

  const route =
    useRoute<any>();

  const {
    customerId,
  } = route.params;

  return (

    <SafeAreaView style={styles.container}>

      <CustomerForm
        mode="edit"
        customerId={customerId}
      />

    </SafeAreaView>

  );

}

const styles = StyleSheet.create({

  container:{
    flex:1,
    backgroundColor:"#0F172A",
  },

});