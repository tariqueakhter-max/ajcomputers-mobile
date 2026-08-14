import React from "react";
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

import { formatCurrency } from "../utils/currency";

type Props = {
  visible: boolean;
  amount: number;
  paymentId: string;
  onClose: () => void;
};

export default function PaymentSuccessModal({
  visible,
  amount,
  paymentId,
  onClose,
}: Props) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
    >
      <View style={styles.overlay}>

        <View style={styles.card}>

          <Text style={styles.icon}>
            ✅
          </Text>

          <Text style={styles.title}>
            Payment Successful
          </Text>

          <Text style={styles.amount}>
            {formatCurrency(amount)}
          </Text>

          <Text style={styles.label}>
            Payment ID
          </Text>

          <Text style={styles.value}>
            {paymentId}
          </Text>

          <Text style={styles.subtitle}>
            Thank you for choosing
          </Text>

          <Text style={styles.company}>
            AJCOMPUTERS
          </Text>

          <TouchableOpacity
            style={styles.button}
            onPress={onClose}
          >
            <Text style={styles.buttonText}>
              Continue
            </Text>
          </TouchableOpacity>

        </View>

      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({

overlay:{
flex:1,
justifyContent:"center",
alignItems:"center",
backgroundColor:"rgba(0,0,0,.75)",
},

card:{
width:"88%",
backgroundColor:"#0F1836",
borderRadius:28,
padding:28,
alignItems:"center",
borderWidth:2,
borderColor:"#16C784",
},

icon:{
fontSize:58,
},

title:{
color:"#16C784",
fontSize:24,
fontWeight:"900",
marginTop:12,
},

amount:{
color:"#D4AF37",
fontSize:36,
fontWeight:"900",
marginTop:16,
},

label:{
color:"#94A3B8",
marginTop:18,
fontSize:12,
},

value:{
color:"#FFFFFF",
fontWeight:"700",
marginTop:6,
textAlign:"center",
},

subtitle:{
color:"#FFFFFF",
marginTop:18,
},

company:{
color:"#D4AF37",
fontWeight:"900",
marginTop:6,
},

button:{
backgroundColor:"#16C784",
paddingVertical:14,
paddingHorizontal:40,
borderRadius:16,
marginTop:24,
},

buttonText:{
color:"#FFFFFF",
fontWeight:"800",
fontSize:16,
},

});