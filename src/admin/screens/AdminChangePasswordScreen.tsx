import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

import { useToast } from "../../context/ToastContext";
import { changeAdminPassword } from "../services/adminAuthService";
import {
  MaterialCommunityIcons,
} from "@expo/vector-icons";


export default function AdminChangePasswordScreen() {

  const { showToast } = useToast();

  const [currentPassword,setCurrentPassword]=useState("");
  const [newPassword,setNewPassword]=useState("");
  const [confirmPassword,setConfirmPassword]=useState("");
const [showCurrent,setShowCurrent]=useState(false);
const [showNew,setShowNew]=useState(false);
const [showConfirm,setShowConfirm]=useState(false);

  async function updatePassword() {

  if (!currentPassword || !newPassword || !confirmPassword) {

    showToast(
      "Fill all fields",
      "error"
    );

    return;

  }

  if (newPassword.length < 6) {

    showToast(
      "Password must contain at least 6 characters",
      "error"
    );

    return;

  }

  if (newPassword !== confirmPassword) {

    showToast(
      "Passwords do not match",
      "error"
    );

    return;

  }

  const updated = await changeAdminPassword(
    currentPassword,
    newPassword
  );

  if (!updated) {

    showToast(
      "Current password is incorrect",
      "error"
    );

    return;

  }

  setCurrentPassword("");
  setNewPassword("");
  setConfirmPassword("");

  showToast(
    "Password changed successfully",
    "success"
  );

}


  return(

<SafeAreaView style={styles.container}>
<Text style={styles.title}>
  Change Password
</Text>

<View style={styles.inputContainer}>

<TextInput
style={styles.textInput}
placeholder="Current Password"
placeholderTextColor="#94A3B8"
selectionColor="#2563EB"
secureTextEntry={!showCurrent}
value={currentPassword}
onChangeText={setCurrentPassword}
/>

<TouchableOpacity
onPress={()=>
setShowCurrent(!showCurrent)
}
>

<MaterialCommunityIcons
name={
showCurrent
?"eye-off"
:"eye"
}
size={22}
color="#94A3B8"
/>

</TouchableOpacity>

</View>

<View style={styles.inputContainer}>

<TextInput
  style={styles.textInput}
  placeholder="New Password"
  placeholderTextColor="#94A3B8"
selectionColor="#2563EB"
  secureTextEntry={!showNew}
  value={newPassword}
  onChangeText={setNewPassword}
/>

<TouchableOpacity
  onPress={() => setShowNew(!showNew)}
>
  <MaterialCommunityIcons
    name={showNew ? "eye-off" : "eye"}
    size={22}
    color="#94A3B8"
  />
</TouchableOpacity>

</View>


<View style={styles.inputContainer}>

<TextInput
  style={styles.textInput}
  placeholder="Confirm Password"
  placeholderTextColor="#94A3B8"
selectionColor="#2563EB"
  secureTextEntry={!showConfirm}
  value={confirmPassword}
  onChangeText={setConfirmPassword}
/>

<TouchableOpacity
  onPress={() => setShowConfirm(!showConfirm)}
>
  <MaterialCommunityIcons
    name={showConfirm ? "eye-off" : "eye"}
    size={22}
    color="#94A3B8"
  />
</TouchableOpacity>

</View>

<TouchableOpacity
  style={styles.button}
  onPress={updatePassword}
>

  <Text style={styles.buttonText}>
    Update Password
  </Text>

</TouchableOpacity>

</SafeAreaView>

  );

}

const styles=StyleSheet.create({

container:{
flex:1,
backgroundColor:"#0F172A",
padding:16,
},

title:{
color:"#FFF",
fontSize:22,
fontWeight:"700",
marginBottom:24,
},

inputContainer:{
backgroundColor:"#1E293B",
borderRadius:14,
paddingHorizontal:16,
marginBottom:16,
flexDirection:"row",
alignItems:"center",
},

textInput:{
flex:1,
paddingVertical:16,
color:"#FFF",
},


button:{
backgroundColor:"#2563EB",
padding:16,
borderRadius:14,
alignItems:"center",
},

buttonText:{
color:"#FFF",
fontSize:16,
fontWeight:"700",
},

});