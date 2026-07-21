
import TicketDetailsModal from "../support/TicketDetailsModal";
import TicketCard from "../support/TicketCard";
import IssueTypeSelector from "../support/IssueTypeSelector";
import { useToast, } from "../context/ToastContext";
import React, { useEffect, useState, } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { supabase } from "../lib/supabase";
import { createTicket } from "../services/supportService";


export default function TicketsScreen({
  customer,
  refreshTicketCount,
}: any) {

const { showToast } =
  useToast();

const [
selectedTicket,
setSelectedTicket,
] = useState<any>(null);

const [
showTicketModal,
setShowTicketModal,
] = useState(false);


  const [issueType, setIssueType] =
    useState("Internet Down");

  const [subject, setSubject] =
    useState("");

  const [description, setDescription] =
    useState("");

const [tickets, setTickets] =
  useState<any[]>([]);

const [submitting, setSubmitting] =
  useState(false);

useEffect(() => {

  loadTickets();

  const channel = supabase
    .channel(`tickets-${customer.id}`)
    .on(
      "postgres_changes",
      {
        event: "*",
        schema: "public",
        table: "support_tickets",
      },
      (payload) => {

        const ticket = payload.new as any;

        if (
          ticket &&
          ticket.customer_id === customer.id
        ) {

          loadTickets();

          if (
            selectedTicket &&
            selectedTicket.id === ticket.id
          ) {

            setSelectedTicket(ticket);

          }

        }

      }
    )
    .subscribe();

  return () => {

    supabase.removeChannel(channel);

  };

}, [customer, selectedTicket]);

  async function loadTickets() {

    const { data } =
      await supabase
        .from("support_tickets")
        .select("*")
        .eq(
          "customer_id",
          customer.id
        )
        .order(
          "created_at",
          {
            ascending: false,
          }
        );

    setTickets(data || []);
  }

async function submitTicket() {

  if (!subject.trim() || !description.trim()) {
    showToast(
      "Please fill all fields",
      "error"
    );
    return;
  }

  setSubmitting(true);

  try {

    await createTicket({
      customer_id: customer.id,
      customer_name: customer.customer_name,
      mobile_number: customer.mobile_number,
      issue_type: issueType,
      subject,
      description,
    });

    showToast(
      "Support ticket submitted successfully.",
      "success"
    );

    setSubject("");
    setDescription("");

    await loadTickets();

    if (refreshTicketCount) {
      await refreshTicketCount();
    }

  } catch (err: any) {

    showToast(
      err.message || "Failed to submit ticket.",
      "error"
    );

  } finally {

    setSubmitting(false);

  }

}



return (

<KeyboardAvoidingView
style={{flex:1}}
behavior={
Platform.OS==="ios"
?"padding"
:"height"
}

>

<ScrollView
keyboardShouldPersistTaps="handled"

      style={styles.container}
      contentContainerStyle={{
  paddingTop:12,
  paddingBottom:140,
}}


    >

      <View style={styles.header}>

  <Text style={styles.title}>
    Support Center
  </Text>

  <Text style={styles.subtitle}>
    Need help? Create a ticket and track its progress.
  </Text>

</View>


      <View style={styles.card}>

<Text style={styles.label}>
  Issue Type
</Text>

<IssueTypeSelector
  value={issueType}
  onChange={setIssueType}
/>


        <Text style={styles.label}>
          Subject
        </Text>

        <TextInput
style={styles.input}
placeholder="Short title..."
placeholderTextColor="#64748B"
returnKeyType="next"
value={subject}
onChangeText={setSubject}
/>



        <Text style={styles.label}>
          Description
        </Text>

        <TextInput
style={[
styles.input,
styles.descriptionInput,
]}
multiline
textAlignVertical="top"
placeholder="Describe your issue in detail..."
placeholderTextColor="#64748B"
value={description}
onChangeText={setDescription}
/>



        <TouchableOpacity
  style={styles.button}
  onPress={submitTicket}
  disabled={submitting}
>


          <Text style={styles.buttonText}>
  {submitting
    ? "Submitting..."
    : "Submit Support Ticket"}
</Text>


        </TouchableOpacity>

      </View>

<Text style={styles.ticketHeading}>
My Tickets
</Text>

{tickets.length===0 ? (

<View style={styles.emptyCard}>

<Text style={styles.emptyIcon}>
🎫
</Text>

<Text style={styles.emptyTitle}>
No Support Tickets
</Text>

<Text style={styles.emptyText}>
Create your first support ticket if you need assistance.
</Text>

</View>

):(

<>

{tickets.map(ticket => (


<TicketCard
key={ticket.id}
ticket={ticket}
onPress={()=>{
setSelectedTicket(ticket);
setShowTicketModal(true);
}}
/>

))}

</>

)}

<TicketDetailsModal
visible={showTicketModal}
ticket={selectedTicket}
onClose={()=>{
setShowTicketModal(false);
setSelectedTicket(null);
}}

/>


</ScrollView>

</KeyboardAvoidingView>

);
}

const styles = StyleSheet.create({

container: {
  flex: 1,
  backgroundColor: "#071126",
  paddingHorizontal: 20,
  paddingTop: 20,
},

header: {
  marginTop: 12,
  marginBottom: 24,
},


title: {
  color: "#D4AF37",
  fontSize: 24,
  fontWeight: "800",
  marginTop: 0,
  marginBottom: 20,
},


subtitle:{
color:"#94A3B8",
fontSize:14,
marginTop:6,
lineHeight:22,
},


card:{
backgroundColor:"#0F1836",
borderRadius:24,
padding:24,
marginBottom:28,
borderWidth:1,
borderColor:"rgba(212,175,55,.15)",
},


  label: {
    color: "#FFFFFF",
    marginBottom: 6,
    marginTop: 10,
  },

input:{
backgroundColor:"#071126",
borderRadius:16,
paddingHorizontal:16,
paddingVertical:14,
fontSize:16,
color:"#FFFFFF",
borderWidth:1,
borderColor:"rgba(212,175,55,.15)",
},

descriptionInput:{
height:220,
},


button:{
backgroundColor:"#D4AF37",
borderRadius:18,
paddingVertical:18,
marginTop:28,
},

  buttonText: {
    textAlign: "center",
    fontWeight: "800",
    color: "#071126",
  },

ticketHeading:{
fontSize:22,
fontWeight:"900",
color:"#D4AF37",
marginBottom:16,
marginTop:8,
},

emptyCard:{
backgroundColor:"#0F1836",
borderRadius:24,
padding:30,
alignItems:"center",
borderWidth:1,
borderColor:"rgba(212,175,55,.15)",
},

emptyIcon:{
fontSize:46,
marginBottom:14,
},

emptyTitle:{
fontSize:22,
fontWeight:"900",
color:"#FFFFFF",
},

emptyText:{
marginTop:10,
fontSize:15,
textAlign:"center",
color:"#94A3B8",
lineHeight:24,
},



});