import AdminNavigator from "./src/admin/navigation/AdminNavigator";
import { registerForPushNotifications, } from "./src/services/pushNotificationService";
import { supabase } from "./src/lib/supabase";
import NotificationsScreen from "./src/screens/NotificationsScreen";
import TicketsScreen from "./src/screens/TicketsScreen";
import ChangePasswordScreen from "./src/screens/ChangePasswordScreen";
import SupportScreen from "./src/screens/SupportScreen";
import ProfileScreen from "./src/screens/ProfileScreen";
import PaymentsScreen from "./src/screens/PaymentsScreen";
import React, { useEffect, useState, } from "react";
import LoginScreen from "./src/screens/LoginScreen";
import DashboardScreen from "./src/screens/DashboardScreenPremium";
import SplashScreen from "./src/screens/SplashScreen";
import { getCustomer, } from "./src/services/storageService";
import BottomNav from "./src/components/BottomNav";
import { ToastProvider, } from "./src/context/ToastContext";
import Logger from "./src/services/logger";



export default function App() {
  const [customer, setCustomer] =
    useState<any>(null);

const [adminMode] = useState(true);

const [activeTab, setActiveTab] =
  useState("home");

const [
  openTicketCount,
  setOpenTicketCount,
] = useState(0);


const [showChangePassword, setShowChangePassword] =
  useState(false);

  const [loading, setLoading] =
    useState(true);

const [showSplash, setShowSplash] =
  useState(true);

useEffect(() => {

  async function initializeApp() {

    await loadCustomer();

    setTimeout(() => {
      setShowSplash(false);
    }, 2000);

  }

  initializeApp();

}, []);

useEffect(() => {

  if (customer) {
    loadOpenTickets();
  }

}, [customer]);

async function loadCustomer() {

  try {

    const savedCustomer =
      await getCustomer();

if (savedCustomer) {

  setCustomer(savedCustomer);

  try {

    await registerForPushNotifications(
      savedCustomer.id
    );

  } catch (e) {

    // Push notifications are optional, so a failure must not block startup.
    Logger.error("PUSH", e);

  }

}

  } catch (e) {

    Logger.error("STARTUP", e);

  }

  setLoading(false);

}



async function loadOpenTickets() {

  if (!customer) {
    setOpenTicketCount(0);
    return;
  }

  const { count, error } =
    await supabase
      .from("support_tickets")
      .select("*", {
        count: "exact",
        head: true,
      })
      .eq("customer_id", customer.id)
      .eq("status", "Open");

  if (error) {
    Logger.error("TICKETS", error);
    return;
  }

  setOpenTicketCount(count || 0);

}


async function refreshCustomer() {
  await loadCustomer();
}


if (showSplash) {
  return <SplashScreen />;
}

if (loading) {
  return null;
}

if (adminMode) {
  return (
    <ToastProvider>
      <AdminNavigator />
    </ToastProvider>
  );
}

if (customer) {

if (showChangePassword) {
  return (
    <ChangePasswordScreen
      customer={customer}
      onBack={() =>
        setShowChangePassword(false)
      }
    />
  );
}

return (
  <ToastProvider>
    {activeTab === "home" && (
      <DashboardScreen
  customer={customer}
onLogout={async () => {

  setCustomer(null);

  setActiveTab("home");

}}
  setActiveTab={setActiveTab}
  refreshCustomer={refreshCustomer}
/>


    )}

    {activeTab === "payments" && (
      <PaymentsScreen
  customer={customer}
  setActiveTab={setActiveTab}
  refreshCustomer={refreshCustomer}
/>
)}

{activeTab === "notifications" && (
  <NotificationsScreen />
)}

{activeTab === "tickets" && (
  <TicketsScreen
    customer={customer}
    refreshTicketCount={loadOpenTickets}
  />
)}


{activeTab === "support" && (
  <SupportScreen />
)}


{activeTab === "profile" && (
  <ProfileScreen
    customer={customer}
    setActiveTab={setActiveTab}
onLogout={async () => {

  setCustomer(null);

  setActiveTab("home");

}}
    onChangePassword={() =>
      setShowChangePassword(true)
    }
    onSupport={() =>
      setActiveTab("support")
    }
  />
)}


<BottomNav
  activeTab={activeTab}
  setActiveTab={setActiveTab}
  ticketCount={openTicketCount}
/>


  </ToastProvider>

);

}


  return (
    <ToastProvider>

<LoginScreen
  onLogin={async (loggedInCustomer: any) => {

    setCustomer(loggedInCustomer);

    try {

      await registerForPushNotifications(
        loggedInCustomer.id
      );

    } catch (e) {

      console.log(
        "Push registration failed",
        e
      );

    }

  }}
/>

</ToastProvider>

  );
}