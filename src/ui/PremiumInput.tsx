import React from "react";
import {
  View,
  TextInput,
  Text,
  StyleSheet,
} from "react-native";

import { COLORS } from "../constants/colors";

type Props = {
  label: string;
  value: string;
  placeholder?: string;
  secureTextEntry?: boolean;
  onChangeText: (text: string) => void;
};

export default function PremiumInput({
  label,
  value,
  placeholder,
  secureTextEntry,
  onChangeText,
}: Props) {

  return (

<View style={styles.container}>

<Text style={styles.label}>
{label}
</Text>

<TextInput
style={styles.input}
value={value}
placeholder={placeholder}
placeholderTextColor={COLORS.gray}
secureTextEntry={secureTextEntry}
onChangeText={onChangeText}
/>

</View>

  );

}

const styles = StyleSheet.create({

container:{
marginBottom:18,
},

label:{
color:COLORS.gray,
marginBottom:8,
fontWeight:"600",
},

input:{
backgroundColor:COLORS.card,
borderRadius:16,
padding:16,
color:COLORS.white,
borderWidth:1,
borderColor:COLORS.divider,
},

});