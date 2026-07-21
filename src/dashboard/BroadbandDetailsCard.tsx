import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

import DetailRow from "../components/DetailRow";

type Props = {
  showDetails: boolean;
  setShowDetails: (show: boolean) => void;
  customerData: any;
  expiryDate: string;
  planTitle: string;
  formatDate: (date: string) => string;
};

export default function BroadbandDetailsCard({
  showDetails,
  setShowDetails,
  customerData,
  expiryDate,
  planTitle,
  formatDate,
}: Props) {

  return (
    <>

      <TouchableOpacity
        style={styles.detailsHeader}
        onPress={() =>
          setShowDetails(!showDetails)
        }
      >
        <Text style={styles.detailsHeaderText}>
          📡 Broadband Details
        </Text>

        <Text style={styles.detailsArrow}>
          {showDetails ? "▲" : "▼"}
        </Text>
      </TouchableOpacity>

      {showDetails && (

<View style={styles.detailsCard}>

  <View style={styles.section}>
    <Text style={styles.sectionTitle}>PLAN INFORMATION</Text>

    <DetailRow
      title="Plan"
      value={planTitle}
    />

    <DetailRow
      title="Monthly Price"
      value={`₹${customerData.plan_amount}`}
    />

    <DetailRow
      title="Validity"
      value={`${customerData.plan_validity} Days`}
    />
  </View>

  <View style={styles.separator} />

  <View style={styles.section}>
    <Text style={styles.sectionTitle}>SERVICE DATES</Text>

    <DetailRow
      title="Renewal Date"
      value={formatDate(customerData.renewal_date)}
    />

    <DetailRow
      title="Expiry Date"
      value={formatDate(expiryDate)}
    />
  </View>

  <View style={styles.separator} />

  <View style={styles.section}>
    <Text style={styles.sectionTitle}>CUSTOMER</Text>

    <DetailRow
      title="Customer ID"
      value={customerData.customer_id}
    />

    <DetailRow
      title="Mobile"
      value={customerData.mobile_number}
    />

    <DetailRow
      title="ISP"
      value={customerData.isp_name}
    />
  </View>

</View>



      )}

    </>
  );
}

const styles = StyleSheet.create({

detailsHeader:{
backgroundColor:"#0F1836",
padding:18,
borderRadius:20,
flexDirection:"row",
justifyContent:"space-between",
alignItems:"center",
borderWidth:1,
borderColor:"rgba(212,175,55,0.18)",
},

detailsHeaderText:{
color:"#D4AF37",
fontSize:16,
fontWeight:"700",
},

detailsArrow:{
color:"#FFFFFF",
fontSize:18,
fontWeight:"700",
},

detailsCard:{
marginTop:12,
backgroundColor:"#0F1836",
padding:18,
borderRadius:20,
borderWidth:1,
borderColor:"rgba(212,175,55,0.18)",
},

section: {
  marginVertical: 4,
},

sectionTitle: {
  color: "#D4AF37",
  fontSize: 11,
  fontWeight: "800",
  letterSpacing: 1.2,
  marginBottom: 12,
},

separator: {
  height: 1,
  backgroundColor: "rgba(255,255,255,0.08)",
  marginVertical: 14,
},

});