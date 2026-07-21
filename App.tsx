import AdminNavigator from "./src/admin/navigation/AdminNavigator";
import { registerForPushNotifications, } from "./src/services/pushNotificationService";
import { supabase } from "./src/lib/supabase";
import NotificationCenterScreen from "./src/screens/NotificationCenterScreen";
import TicketsScreen from "./src/screens/TicketsScreen";
import ChangePasswordScreen from "./src/screens/ChangePasswordScreen";
import SupportScreen from "./src/screens/SupportScreen";
import ProfileScreen from "./src/screens/ProfileScreen";
import PaymentsScreen from "./src/screens/PaymentsScreen";
import PaymentHistoryScreen from "./src/screens/PaymentHistoryScreen";
import React, { useEffect, useState, } from "react";
import LoginScreen from "./src/screens/LoginScreen";
import DashboardScreen from "./src/screens/DashboardScreenPremium";
import SplashScreen from "./src/screens/SplashScreen";
import UpdateScreen from "./src/screens/UpdateScreen";
import { getCustomer, } from "./src/services/storageService";
import BottomNav from "./src/components/BottomNav";
import { ToastProvider, } from "./src/context/ToastContext";
import PortalSelectorScreen from "./src/screens/PortalSelectorScreen";



export default function App() {
  const [customer, setCustomer] =
    useState<any>(null);

const [portal, setPortal] = useState<"select" | "admin" | "customer">("select");

const [activeTab, setActiveTab] =
  useState("home");

const [
  openTicketCount,
  setOpenTicketCount,
] = useState(0);

const [
  notificationCount,
  setNotificationCount,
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

  }

  initializeApp();

}, []);


useEffect(() => {

  if (customer) {
    loadOpenTickets();
    loadUnreadNotifications();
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

    console.log(e);

  }

}

  } catch {}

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
    console.log(error);
    return;
  }

  setOpenTicketCount(count || 0);

}

async function loadUnreadNotifications() {

  if (!customer) {
    setNotificationCount(0);
    return;
  }

  const { count, error } = await supabase
    .from("app_notifications")
    .select("*", {
      count: "exact",
      head: true,
    })
    .eq("customer_id", customer.id)
    .eq("is_read", false);

  if (error) {
    console.log(error);
    return;
  }

  setNotificationCount(count || 0);
}


async function refreshCustomer() {
  await loadCustomer();
}


if (showSplash) {
  return (
    <SplashScreen
      onFinished={() =>
        setShowSplash(false)
      }
    />
  );
}


if (loading) {
  return null;
}

if (portal === "select") {
  return (
    <PortalSelectorScreen
      onSelectAdmin={() => setPortal("admin")}
      onSelectCustomer={() => setPortal("customer")}
    />
  );
}


if (portal === "admin") {
  return (
    <ToastProvider>
      <AdminNavigator />
    </ToastProvider>
  );
}


if (portal === "customer" && customer) {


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
setPortal("select");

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

{activeTab === "payment-history" && (
  <PaymentHistoryScreen
    customer={customer}
  />
)}


{activeTab === "notifications" && (
<NotificationCenterScreen
  refreshNotificationCount={
    loadUnreadNotifications
  }
/>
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

{activeTab === "updates" && (
  <UpdateScreen
    setActiveTab={setActiveTab}
  />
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
  notificationCount={notificationCount}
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