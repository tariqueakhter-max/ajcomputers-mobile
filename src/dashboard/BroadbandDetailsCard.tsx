import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

import DetailRow from "../components/DetailRow";

import { formatCurrency } from "../utils/currency";
import { formatDate } from "../services/dateService";

type Props = {
  showDetails: boolean;
  setShowDetails: (show: boolean) => void;
  customerData: any;
  expiryDate: string;
  planTitle: string;
};

export default function BroadbandDetailsCard({
  showDetails,
  setShowDetails,
  customerData,
  expiryDate,
  planTitle,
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

          <DetailRow
            title="Plan"
            value={planTitle}
          />

          <DetailRow
            title="Amount"
            value={formatCurrency(customerData.plan_amount)}
          />

          <DetailRow
            title="Validity"
            value={`${customerData.plan_validity} Days`}
          />

          <DetailRow
            title="Renewal Date"
            value={formatDate(customerData.renewal_date)}
          />

          <DetailRow
            title="Expiry Date"
            value={formatDate(expiryDate)}
          />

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

      )}

    </>
  );
}

const styles = StyleSheet.create({

detailsHeader:{
marginTop:20,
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
},

});