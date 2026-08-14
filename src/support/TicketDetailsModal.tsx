import React from "react";

import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";

import { formatDateTime } from "../services/dateService";

type Props = {
  visible: boolean;
  ticket: any;
  onClose: () => void;
};

export default function TicketDetailsModal({
  visible,
  ticket,
  onClose,
}: Props) {

  if (!ticket) return null;

  let statusColor = "#22C55E";

  if (ticket.status === "Open")
    statusColor = "#EF4444";

  if (ticket.status === "In Progress")
    statusColor = "#F59E0B";

  return (

<Modal
visible={visible}
transparent
animationType="fade"
>

<View style={styles.overlay}>

<View style={styles.card}>

<ScrollView>

<Text style={styles.title}>
Support Ticket
</Text>

<Text style={styles.label}>
Ticket ID
</Text>

<Text style={styles.value}>
#{ticket.id}
</Text>

<Text style={styles.label}>
Issue Type
</Text>

<Text style={styles.value}>
{ticket.issue_type}
</Text>

<Text style={styles.label}>
Subject
</Text>

<Text style={styles.value}>
{ticket.subject}
</Text>

<Text style={styles.label}>
Description
</Text>

<Text style={styles.value}>
{ticket.description}
</Text>

<Text style={styles.label}>
Status
</Text>

<View
style={[
styles.statusBadge,
{
backgroundColor:statusColor,
},
]}
>

<Text style={styles.statusText}>
{ticket.status}
</Text>

</View>

<Text style={styles.label}>
Created
</Text>

<Text style={styles.value}>
{formatDateTime(ticket.created_at)}
</Text>

<Text style={styles.label}>
Engineer Remarks
</Text>

<Text style={styles.value}>
{ticket.admin_remark ||
"No remarks yet."}
</Text>

</ScrollView>

<TouchableOpacity
style={styles.button}
onPress={onClose}
>

<Text style={styles.buttonText}>
Close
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
backgroundColor:"rgba(0,0,0,.7)",
justifyContent:"center",
padding:20,
},

card:{
backgroundColor:"#0F1836",
borderRadius:24,
padding:20,
maxHeight:"85%",
borderWidth:1,
borderColor:"rgba(212,175,55,.15)",
},

title:{
fontSize:24,
fontWeight:"900",
color:"#D4AF37",
textAlign:"center",
marginBottom:20,
},

label:{
marginTop:16,
color:"#94A3B8",
fontWeight:"700",
},

value:{
marginTop:6,
color:"#FFFFFF",
fontSize:16,
lineHeight:24,
},

statusBadge:{
marginTop:10,
alignSelf:"flex-start",
paddingHorizontal:14,
paddingVertical:7,
borderRadius:20,
},

statusText:{
color:"#FFF",
fontWeight:"800",
},

button:{
marginTop:22,
backgroundColor:"#D4AF37",
borderRadius:16,
padding:15,
},

buttonText:{
textAlign:"center",
fontWeight:"900",
color:"#071126",
},

});