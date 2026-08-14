import React from "react";

import QuickCustomerSearchScreen from "../components/search/QuickCustomerSearchScreen";

export default function QuickRenewCustomerScreen() {
  return (
    <QuickCustomerSearchScreen
      title="Renew Customer"
      titleIcon="calendar-refresh"
      titleIconColor="#3B82F6"
      actionIcon="calendar-refresh"
      actionLabel="RENEW"
      actionColor="#2563EB"
      amountColor="#3B82F6"
      amountSuffix=" Due"
      targetScreen="RenewCustomer"
    />
  );
}
