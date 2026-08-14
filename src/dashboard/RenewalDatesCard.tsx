import React from "react";
import {
  View,
  Text,
  StyleSheet,
} from "react-native";

import { formatDate } from "../services/dateService";

type Props = {
  renewalDate: string;
  expiryDate: string;
};

export default function RenewalDatesCard({
  renewalDate,
  expiryDate,
}: Props) {

  return (

<View style={styles.container}>

<View>

<Text style={styles.title}>
Renewal
</Text>

<Text style={styles.value}>
{formatDate(renewalDate)}
</Text>

</View>

<View>

<Text style={styles.title}>
Expiry
</Text>

<Text style={styles.value}>
{formatDate(expiryDate)}
</Text>

</View>

</View>

  );
}

const styles = StyleSheet.create({

container:{
marginTop:18,
flexDirection:"row",
justifyContent:"space-between",
},

title:{
color:"#9AA8D8",
fontSize:12,
},

value:{
color:"#FFFFFF",
fontWeight:"700",
marginTop:4,
},

});