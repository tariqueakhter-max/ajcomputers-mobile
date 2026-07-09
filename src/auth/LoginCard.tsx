import React, { useState } from "react";
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  StyleSheet,
} from "react-native";

type Props = {
  customerId: string;
  password: string;
  loading: boolean;
  onCustomerIdChange: (text: string) => void;
  onPasswordChange: (text: string) => void;
  onLogin: () => void;
};

export default function LoginCard({
  customerId,
  password,
  loading,
  onCustomerIdChange,
  onPasswordChange,
  onLogin,
}: Props) {

  const [showPassword, setShowPassword] =
    useState(false);

  return (

<View style={styles.card}>

<TextInput
style={styles.input}
placeholder="Customer ID"
placeholderTextColor="#94A3B8"
autoCapitalize="characters"
value={customerId}
onChangeText={onCustomerIdChange}
/>

<View style={styles.passwordContainer}>

<TextInput
style={styles.passwordInput}
placeholder="Password"
placeholderTextColor="#94A3B8"
secureTextEntry={!showPassword}
value={password}
onChangeText={onPasswordChange}
/>

<TouchableOpacity
onPress={() =>
setShowPassword(!showPassword)
}
>

<Text style={styles.eye}>
{showPassword ? "🙈" : "👁"}
</Text>

</TouchableOpacity>

</View>

<TouchableOpacity
style={styles.button}
onPress={onLogin}
disabled={loading}
>

<Text style={styles.buttonText}>

{loading
? "Signing In..."
: "SIGN IN"}

</Text>

</TouchableOpacity>

</View>

  );

}

const styles = StyleSheet.create({

card:{
backgroundColor:"#101A3A",
borderRadius:28,
padding:24,
borderWidth:1,
borderColor:"#1E2B52",
},

input:{
backgroundColor:"#0C1430",
color:"#FFFFFF",
borderRadius:18,
padding:16,
marginBottom:16,
borderWidth:1,
borderColor:"#1E2B52",
},

passwordContainer:{
backgroundColor:"#0C1430",
borderRadius:18,
borderWidth:1,
borderColor:"#1E2B52",
paddingHorizontal:16,
flexDirection:"row",
alignItems:"center",
marginBottom:20,
},

passwordInput:{
flex:1,
color:"#FFFFFF",
paddingVertical:16,
},

eye:{
fontSize:20,
},

button:{
backgroundColor:"#D4AF37",
paddingVertical:18,
borderRadius:18,
},

buttonText:{
textAlign:"center",
fontWeight:"900",
fontSize:16,
color:"#071126",
},

});