import React from "react";
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

type Props = {
  visible: boolean;
  announcement: {
    title?: string;
    message?: string;
  } | null;
  onClose: () => void;
};


export default function AnnouncementModal({
  visible,
  announcement,
  onClose,
}: Props) {

  return (

<Modal
  visible={visible}
  transparent
  animationType="fade"
>

<View style={styles.modalOverlay}>

<View style={styles.modalCard}>

<Text style={styles.modalTitle}>
📢 New Announcement
</Text>

<Text style={styles.modalHeading}>
{announcement?.title}
</Text>

<Text style={styles.modalMessage}>
{announcement?.message}
</Text>

<TouchableOpacity
  style={styles.modalButton}
  onPress={onClose}
>

<Text style={styles.modalButtonText}>
OK
</Text>

</TouchableOpacity>

</View>

</View>

</Modal>

  );
}

const styles = StyleSheet.create({

modalOverlay:{
flex:1,
justifyContent:"center",
alignItems:"center",
backgroundColor:"rgba(0,0,0,0.75)",
},

modalCard:{
width:"88%",
backgroundColor:"#0F1836",
borderRadius:24,
padding:24,
borderWidth:1,
borderColor:"rgba(212,175,55,0.3)",
},

modalTitle:{
color:"#D4AF37",
fontSize:18,
fontWeight:"800",
marginBottom:12,
},

modalHeading:{
color:"#FFFFFF",
fontSize:16,
fontWeight:"700",
},

modalMessage:{
color:"#FFFFFF",
marginTop:12,
lineHeight:22,
},

modalButton:{
backgroundColor:"#D4AF37",
borderRadius:16,
padding:14,
marginTop:20,
},

modalButtonText:{
textAlign:"center",
color:"#071126",
fontWeight:"800",
},

});