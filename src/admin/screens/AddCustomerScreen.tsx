import React from "react";

import {
SafeAreaView,
StyleSheet,
} from "react-native";

import CustomerForm
from "../components/CustomerForm";

export default function AddCustomerScreen() {

return(

<SafeAreaView style={styles.container}>

<CustomerForm
mode="add"
/>

</SafeAreaView>

);

}

const styles = StyleSheet.create({

container: {
flex:1,
backgroundColor:"#0F172A",
},

});