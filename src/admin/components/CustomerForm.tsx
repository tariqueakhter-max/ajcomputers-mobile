import {
  getSelectedPlan,
  clearSelectedPlan,
} from "../services/selectedPlanStore";

import React, {
  useEffect,
  useState,
} from "react";

import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";


import {
  useNavigation,
} from "@react-navigation/native";

import Toast
  from "../../ui/Toast";

import {
  addCustomer,
  getCustomerById,
  updateCustomer,
} from "../services/billing";

export default function CustomerForm({

  mode="add",

  customerId,

}:any) {

const navigation =
  useNavigation<any>();

const [customerName,setCustomerName]=
    useState("");

  const [mobileNumber,setMobileNumber]=
    useState("");

  const [address,setAddress]=
    useState("");

const [ispName,setIspName]=
  useState("Alliance");

// Removed - Portal Password is always Mobile Number

const [selectedPlan, setSelectedPlan] =
  useState<any>(null);

const [toastVisible,setToastVisible]=
  useState(false);

const [toastMessage,setToastMessage]=
  useState("");

const [toastType,setToastType]=
  useState<"success"|"error">(
    "success"
  );

const [saving,setSaving]=
  useState(false);

useEffect(() => {

async function init() {

const data: any[] = [];

const selected = getSelectedPlan();

if (selected) {
  setSelectedPlan(selected);
  clearSelectedPlan();
}

if (mode === "edit") {

  const customer = await getCustomerById(customerId);

  if (!customer) {
    setToastType("error");
    setToastMessage("Customer not found.");
    setToastVisible(true);
    return;
  }

  setCustomerName(customer.customer_name ?? "");
  setMobileNumber(customer.mobile_number ?? "");
  setAddress(customer.address ?? "");
  setIspName(customer.isp_name ?? "Alliance");

  setSelectedPlan({
    id: customer.plan_id,
    name: customer.plan_name,
    price: customer.plan_amount,
    validity_days: customer.plan_validity,
  });

}

  }

  init();

}, [
  mode,
  customerId,
]);

async function saveCustomer(){

if (saving) return;

try{

setSaving(true);


if (
!customerName ||
!mobileNumber ||
mobileNumber.length !== 10 ||
!address ||
!ispName ||
!selectedPlan
) {

setToastType("error");

setToastMessage(
"Please fill all required fields."
);

setToastVisible(true);

setSaving(false);

return;

}

if(
  mode==="add"
){

await addCustomer({

  customer_name: customerName,

  mobile_number: mobileNumber,

  address,

  isp_name: ispName,

  portal_password:
  mobileNumber,


  plan_id:
    selectedPlan.id,

  plan_name:
    selectedPlan.name,

  plan_amount:
    selectedPlan.price,

  plan_validity:
    selectedPlan.validity_days,

});


}else{

  await updateCustomer(

    customerId,

    {

      customer_name:
        customerName,

      mobile_number:
        mobileNumber,

      address,

      isp_name:
        ispName,

      portal_password:
  mobileNumber,


      plan_id:
        selectedPlan.id,

      plan_name:
        selectedPlan.name,

      plan_amount:
        selectedPlan.price,

      plan_validity:
        selectedPlan.validity_days,

    }

  );

}

setToastType("success");

setToastMessage(
mode==="add"
? "Customer added successfully."
: "Customer updated successfully."
);

setToastVisible(true);

setTimeout(() => {

navigation.goBack();

}, 600);

}catch(e){

console.error(e);
setToastType("error");

setToastMessage(
"Unable to save customer."
);

setToastVisible(true);

}finally{

setSaving(false);

}

}

return(


<View style={{ flex: 1 }}>

<ScrollView
contentContainerStyle={styles.container}
>

<Text style={styles.title}>

{mode==="add"
? "Add Customer"
: "Edit Customer"}

</Text>

<Input
label="Customer Name"
value={customerName}
onChangeText={setCustomerName}
editableDisabled={saving}
/>

<Input
label="Mobile Number"
keyboardType="phone-pad"
value={mobileNumber}
onChangeText={setMobileNumber}
/>

<Input
label="Address"
value={address}
onChangeText={setAddress}
/>

<Input
label="ISP Name"
value={ispName}
onChangeText={setIspName}
/>

<Text style={styles.label}>
Broadband Plan
</Text>

<TouchableOpacity
style={[
  styles.plan,
  selectedPlan && styles.planSelected,
]}
onPress={() =>

navigation.navigate("SelectPlan", {
  customerId: mode === "edit" ? customerId : undefined,
  mode,
})

}
>

<Text style={styles.planName}>
{selectedPlan?.name ?? "Tap to Select Plan"}
</Text>

<Text style={styles.planPrice}>
{selectedPlan
  ? `₹${selectedPlan.price} / ${selectedPlan.validity_days} Days`
  : "Choose a broadband plan"}
</Text>

{selectedPlan && (
  <Text style={styles.changePlan}>
    Tap to Change Plan →
  </Text>
)}

</TouchableOpacity>

</ScrollView>

<View style={styles.bottomBar}>

<TouchableOpacity
style={[
  styles.save,
  saving && { opacity: 0.6 },
]}
disabled={saving}
onPress={saveCustomer}
>

<Text style={styles.saveText}>
{saving ? "Saving..." : "Save Customer"}
</Text>

</TouchableOpacity>

</View>

<Toast
visible={toastVisible}
message={toastMessage}
type={toastType}
onHide={()=>
setToastVisible(false)
}
/>

</View>

  );

}

function Input({
label,
...props
}:any){

return(

<View>

<Text style={styles.label}>
{label}
</Text>

<TextInput
editable={!props.editableDisabled}
style={styles.input}
placeholder={label}
placeholderTextColor="#64748B"
{...props}
/>

</View>

);

}

const styles=StyleSheet.create({

container:{
padding:20,
paddingBottom:50,
backgroundColor:"#0F172A",
},

title:{
color:"#fff",
fontSize:30,
fontWeight:"800",
marginBottom:20,
},

label:{
color:"#fff",
marginTop:16,
marginBottom:8,
fontWeight:"700",
},

input:{
backgroundColor:"#1E293B",
height:54,
borderRadius:14,
paddingHorizontal:16,
color:"#fff",
},

plan:{
backgroundColor:"#1E293B",
borderRadius:14,
padding:16,
marginTop:10,
},

selected:{
borderWidth:2,
borderColor:"#2563EB",
},

planName:{
color:"#fff",
fontSize:17,
fontWeight:"700",
},

planPrice:{
color:"#22C55E",
marginTop:4,
fontWeight:"700",
},

save:{
backgroundColor:"#2563EB",
paddingVertical:18,
borderRadius:16,
alignItems:"center",
marginTop:30,
},

saveText:{
color:"#fff",
fontSize:18,
fontWeight:"700",
},

bottomBar: {
  backgroundColor: "#0F172A",
  padding: 16,
  borderTopWidth: 1,
  borderTopColor: "#1E293B",
},

planSelected: {
  borderWidth: 2,
  borderColor: "#2563EB",
},

changePlan: {
  color: "#60A5FA",
  marginTop: 8,
  fontSize: 13,
  fontWeight: "600",
},

});