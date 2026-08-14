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

import { handleError } from "../../services/errorHandler";

import {
  getPlans,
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
    useState("");

  const [portalPassword,setPortalPassword]=
    useState("");

  const [plans,setPlans]=
    useState<any[]>([]);

  const [selectedPlan,setSelectedPlan]=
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

  try {

    const data = await getPlans();

    setPlans(data);

    if (mode === "edit") {

      const customer =
        await getCustomerById(customerId);

      setCustomerName(customer.customer_name);
      setMobileNumber(customer.mobile_number);
      setAddress(customer.address);
      setIspName(customer.isp_name);
      setPortalPassword(customer.portal_password);

      const plan = data.find(
        (p: any) => p.id === customer.plan_id
      );

      if (plan) {
        setSelectedPlan(plan);
      }

    }

  } catch (e) {

    setToastType("error");

    setToastMessage(
      handleError(
        "CUSTOMERS",
        e,
        "Unable to load the customer form."
      )
    );

    setToastVisible(true);

  }

  }

  init();

}, [mode, customerId]);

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
    portalPassword || mobileNumber,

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
        portalPassword,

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

setToastType("error");

setToastMessage(
handleError(
"CUSTOMERS",
e,
"Unable to save customer."
)
);

setToastVisible(true);

}finally{

setSaving(false);

}

}

return(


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

<Input
label="Portal Password"
value={portalPassword}
onChangeText={setPortalPassword}
/>

<Text style={styles.label}>
Plans
</Text>

{
plans.map(plan=>(

<TouchableOpacity
disabled={saving}
key={plan.id}
style={[
styles.plan,

selectedPlan?.id===plan.id&&
styles.selected,
]}
onPress={()=>
setSelectedPlan(plan)
}
>

<Text style={styles.planName}>
{plan.name}
</Text>

<Text style={styles.planPrice}>
₹{Number(plan.price).toLocaleString()}
</Text>

</TouchableOpacity>

))
}

<TouchableOpacity
style={[
  styles.save,
  saving && { opacity: 0.6 },
]}
disabled={saving}
onPress={saveCustomer}
>

<Text style={styles.saveText}>

{saving
? "Saving..."
: "Save Customer"}

</Text>


</TouchableOpacity>

<Toast
visible={toastVisible}
message={toastMessage}
type={toastType}
onHide={()=>
setToastVisible(false)
}
/>

</ScrollView>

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

});