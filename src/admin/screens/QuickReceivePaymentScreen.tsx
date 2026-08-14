import React from "react";

import QuickCustomerSearchScreen from "../components/search/QuickCustomerSearchScreen";

export default function QuickReceivePaymentScreen() {
  return (
    <QuickCustomerSearchScreen
      title="Receive Payment"
      actionIcon="cash-fast"
      actionLabel="RECEIVE"
      actionColor="#16A34A"
      amountColor="#22C55E"
      targetScreen="ReceivePayment"
    />
  );
}
