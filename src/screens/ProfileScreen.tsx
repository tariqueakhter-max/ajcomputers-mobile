import React, {
  useEffect,
  useState,
} from "react";

import {
  ScrollView,
  StyleSheet,
  RefreshControl,
} from "react-native";

import {
getCustomer,
getCustomerPayments,
} from "../services/customerService";

import {
  calculateExpiryDate,
  formatDate,
} from "../utils/dateUtils";

import { useToast } from "../context/ToastContext";
import { handleError } from "../services/errorHandler";

import ProfileHeader from "../profile/ProfileHeader";
import ServiceCard from "../profile/ServiceCard";
import LifetimeCard from "../profile/LifetimeCard";
import CustomerInfoCard from "../profile/CustomerInfoCard";
import SettingsCard from "../profile/SettingsCard";


export default function ProfileScreen({
  customer,
  setActiveTab,
  onLogout,
  onChangePassword,
  onSupport,
}: any) {


const [
  customerData,
  setCustomerData,
] = useState(customer);

const [
  payments,
  setPayments,
] = useState<any[]>([]);

const [
  refreshing,
  setRefreshing,
] = useState(false);

const { showToast } = useToast();

async function loadCustomer(){

try{

const data=
await getCustomer(
customer.id
);

setCustomerData(data);

}catch(e){

showToast(
handleError(
"PROFILE",
e,
"Unable to load your profile."
),
"error"
);

}

}


async function loadPayments(){

try{

const data=
await getCustomerPayments(
customer.id
);

setPayments(data);

}catch(e){

showToast(
handleError(
"PROFILE",
e,
"Unable to load your payment history."
),
"error"
);

}

}


async function refresh(){

setRefreshing(true);

await loadCustomer();

await loadPayments();

setRefreshing(false);

}

useEffect(()=>{

loadCustomer();

loadPayments();

},[]);




 return (

<ScrollView
style={styles.container}
refreshControl={
<RefreshControl
refreshing={refreshing}
onRefresh={refresh}
/>
}
contentContainerStyle={{
paddingBottom:120,
}}
>

<ProfileHeader
customer={customerData}
active={
calculateExpiryDate(
customerData.renewal_date,
customerData.plan_validity
)>=new Date()
}
/>

<ServiceCard
planName={customerData.plan_name}
speed={
customerData.plan_name
?.match(/(\d+)/)?.[1]
?`${customerData.plan_name.match(/(\d+)/)?.[1]} Mbps`
:"Broadband"
}
validity={customerData.plan_validity}
planAmount={customerData.plan_amount}
/>

<LifetimeCard
totalPaid={
payments.reduce(
(sum,p)=>
sum+Number(p.amount||0),
0
)
}
paymentCount={payments.length}
memberSince={
new Date(
customerData.created_at
).getFullYear().toString()
}
/>

<CustomerInfoCard
  customer={customerData}
  renewalDate={formatDate(customerData.renewal_date)}
  expiryDate={formatDate(
    calculateExpiryDate(
      customerData.renewal_date,
      customerData.plan_validity
    ).toISOString()
  )}
/>

<SettingsCard
  onChangePassword={onChangePassword}
  onSupport={onSupport}
  onLogout={onLogout}
/>

</ScrollView>

);

}

const styles = StyleSheet.create({

container:{
flex:1,
backgroundColor:"#071126",
paddingHorizontal:20,
},

});

