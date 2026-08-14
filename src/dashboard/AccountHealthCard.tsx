import React from "react";
import {
  View,
  Text,
  StyleSheet,
} from "react-native";

import { AnimatedCircularProgress } from "react-native-circular-progress";

import ActionButton from "../components/ActionButton";

import { formatCurrency } from "../utils/currency";

type Props = {
  paymentHealth: number;
  accountColor: string;
  accountStatus: string;
  accountMessage: string;
  dueAmount: number;
  setActiveTab: (tab: string) => void;
};

export default function AccountHealthCard({
  paymentHealth,
  accountColor,
  accountStatus,
  accountMessage,
  dueAmount,
  setActiveTab,
}: Props) {

  return (

<View
  style={[
    styles.accountCard,
    {
      borderColor: accountColor,
    },
  ]}
>
  
<View style={styles.topSection}>

  <AnimatedCircularProgress
    size={82}
    width={7}
    fill={paymentHealth}
    tintColor={accountColor}
    backgroundColor="#22304D"
    rotation={0}
    lineCap="round"
  >
    {() => (
      <Text
        style={[
          styles.percent,
          {
            color: accountColor,
          },
        ]}
      >
        {paymentHealth}%
      </Text>
    )}
  </AnimatedCircularProgress>

  <View style={styles.rightContent}>

    <Text
      style={[
        styles.accountTitle,
        {
          color: accountColor,
        },
      ]}
    >
      {accountStatus}
    </Text>

    <Text style={styles.accountMessage}>
      {accountMessage}
    </Text>

  </View>

</View>


<Text style={styles.dueLabel}>
  Outstanding Due
</Text>

<Text style={styles.dueAmount}>
  {formatCurrency(dueAmount)}
</Text>

{dueAmount > 0 && (

<View style={styles.buttonContainer}>

<ActionButton
  title="Pay Now"
  onPress={() =>
    setActiveTab("payments")
  }
/>

</View>

)}

</View>

  );

}

const styles = StyleSheet.create({

accountCard:{
  marginTop:12,
  backgroundColor:"#0F1836",
  borderRadius:24,
  padding:18,
  borderWidth:2,
},


circleContainer:{
  marginRight:18,
},


percent:{
  fontSize:22,
  fontWeight:"900",
},


accountTitle:{
  fontSize:18,
  fontWeight:"800",
},


accountMessage:{
  color:"#9AA8D8",
  marginTop:4,
  fontSize:13,
},


dueLabel:{
color:"#9AA8D8",
textAlign:"center",
marginTop:18,
fontSize:13,
},

dueAmount:{
  color:"#D4AF37",
  fontSize:30,
  fontWeight:"900",
  textAlign:"center",
  marginTop:4,
},


buttonContainer:{
  marginTop:16,
},

topSection:{
  flexDirection:"row",
  alignItems:"center",
},

rightContent:{
  flex:1,
},


});