import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  View,
} from "react-native";
import { NavigationContainer, } from "@react-navigation/native";
import { createNativeStackNavigator, } from "@react-navigation/native-stack";
import AdminLoginScreen from "../screens/AdminLoginScreen";
import AdminDashboardScreen from "../screens/AdminDashboardScreen";
import CustomersScreen from "../screens/CustomersScreen";
import CustomerDetailsScreen from "../screens/CustomerDetailsScreen";
import ReceivePaymentScreen from "../screens/ReceivePaymentScreen";
import TicketsScreen from "../screens/TicketsScreen";
import TicketDetailsScreen from "../screens/TicketDetailsScreen";
import AnnouncementsScreen from "../screens/AnnouncementsScreen";
import NotificationCenterScreen from "../screens/NotificationCenterScreen";
import AnalyticsScreen from "../screens/AnalyticsScreen";
import SettingsScreen from "../screens/SettingsScreen";
import PaymentsExplorerScreen from "../screens/PaymentsExplorerScreen";
import RenewCustomerScreen from "../screens/RenewCustomerScreen";
import SelectPlanScreen from "../screens/SelectPlanScreen";
import { getAdminSession, } from "../services/adminAuthService";
import CreateAnnouncementScreen from "../screens/CreateAnnouncementScreen";
import AddCustomerScreen from "../screens/AddCustomerScreen";
import EditCustomerScreen from "../screens/EditCustomerScreen";
import PaymentHistoryScreen from "../screens/PaymentHistoryScreen";
import RenewalHistoryScreen from "../screens/RenewalHistoryScreen";
import PaymentReceiptScreen from "../screens/PaymentReceiptScreen";
import ReportsDashboardScreen from "../screens/ReportsDashboardScreen";
import FinanceDashboardScreen from "../screens/FinanceDashboardScreen";
import BackupScreen from "../screens/BackupScreen";
import PlansScreen from "../screens/PlansScreen";
import CompanyInformationScreen from "../screens/CompanyInformationScreen";
import AdminProfileScreen from "../screens/AdminProfileScreen";
import AdminChangePasswordScreen from "../screens/AdminChangePasswordScreen";
import AboutScreen from "../screens/AboutScreen";
import AppUpdatesScreen from "../screens/AppUpdatesScreen";
import PublishUpdateScreen from "../screens/PublishUpdateScreen";
import DailyReportScreen from "../screens/DailyReportScreen";
import MonthlyReportScreen from "../screens/MonthlyReportScreen";
import AddPlanScreen from "../screens/AddPlanScreen";
import EditPlanScreen from "../screens/EditPlanScreen";
import QuickReceivePaymentScreen from "../screens/QuickReceivePaymentScreen";
import QuickRenewCustomerScreen from "../screens/QuickRenewCustomerScreen";


const Stack =
  createNativeStackNavigator();

export default function AdminNavigator() {

  const [loading, setLoading] =
    useState(true);

  const [loggedIn, setLoggedIn] =
    useState(false);

  useEffect(() => {

    checkLogin();

  }, []);

async function checkLogin() {

  try {

    const admin =
      await getAdminSession();

    setLoggedIn(!!admin);

  } catch (error) {

    console.error("Admin session check failed:", error);

    setLoggedIn(false);

  } finally {

    setLoading(false);

  }

}

if (loading) {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#0f172a",
      }}
    >
      <ActivityIndicator
        size="large"
        color="#22c55e"
      />
    </View>
  );
}

  return (

    <NavigationContainer>

      <Stack.Navigator
        initialRouteName={
          loggedIn
            ? "Dashboard"
            : "Login"
        }
        screenOptions={{
          headerStyle: {
            backgroundColor: "#0f172a",
          },
          headerTintColor: "#fff",
          contentStyle: {
            backgroundColor: "#0f172a",
          },
        }}
      >

        <Stack.Screen
          name="Login"
          component={AdminLoginScreen}
          options={{
            headerShown: false,
          }}
        />

        <Stack.Screen
  name="Dashboard"
  component={AdminDashboardScreen}
  options={{
    headerShown: false,
  }}
/>


        <Stack.Screen
          name="Customers"
          component={CustomersScreen}
        />

<Stack.Screen
  name="AddCustomer"
  component={AddCustomerScreen}
  options={{
    title: "Add Customer",
  }}
/>

<Stack.Screen
  name="EditCustomer"
  component={EditCustomerScreen}
  options={{
    title:"Edit Customer",
  }}
/>

        <Stack.Screen
  name="CustomerDetails"
  component={CustomerDetailsScreen}
/>

<Stack.Screen
  name="SelectPlan"
  component={SelectPlanScreen}
  options={{
    title: "Select Plan",
  }}
/>


        <Stack.Screen
  name="ReceivePayment"
  component={ReceivePaymentScreen}
/>

<Stack.Screen
  name="QuickReceivePayment"
  component={QuickReceivePaymentScreen}
  options={{
    title: "Receive Payment",
  }}
/>

<Stack.Screen
  name="QuickRenewCustomer"
  component={QuickRenewCustomerScreen}
  options={{
    title: "Renew Customer",
  }}
/>

<Stack.Screen
  name="PaymentHistory"
  component={PaymentHistoryScreen}
  options={{
    title: "Payment History",
  }}
/>

<Stack.Screen
  name="RenewalHistory"
  component={RenewalHistoryScreen}
  options={{
    title: "Renewal History",
  }}
/>

<Stack.Screen
  name="PaymentReceipt"
  component={PaymentReceiptScreen}
  options={{
    title: "Receipt",
  }}
/>

<Stack.Screen
  name="RenewCustomer"
  component={RenewCustomerScreen}
  options={{
    title: "Renew Customer",
  }}
/>

        <Stack.Screen
          name="Tickets"
          component={TicketsScreen}
        />

<Stack.Screen
  name="TicketDetails"
  component={TicketDetailsScreen}
  options={{
    title: "Ticket Details",
  }}
/>

        <Stack.Screen
  name="NotificationCenter"
  component={NotificationCenterScreen}
/>

<Stack.Screen
  name="Announcements"
  component={AnnouncementsScreen}
/>



<Stack.Screen
  name="CreateAnnouncement"
  component={CreateAnnouncementScreen}
  options={{
    title: "New Announcement",
  }}
/>

        <Stack.Screen
          name="Analytics"
          component={AnalyticsScreen}
        />

<Stack.Screen
  name="DailyReport"
  component={DailyReportScreen}
  options={{
    title: "Daily Report",
  }}
/>

        <Stack.Screen
          name="Settings"
          component={SettingsScreen}
        />

<Stack.Screen
  name="PaymentsExplorer"
  component={PaymentsExplorerScreen}
  options={{
    title: "Payments Explorer",
  }}
/>

<Stack.Screen
  name="ReportsDashboard"
  component={ReportsDashboardScreen}
  options={{
    title: "Reports Dashboard",
  }}
/>

<Stack.Screen
  name="FinanceDashboard"
  component={FinanceDashboardScreen}
  options={{
    title: "Finance Dashboard",
  }}
/>

<Stack.Screen
  name="MonthlyReport"
  component={MonthlyReportScreen}
  options={{
    title: "Monthly Report",
  }}
/>

<Stack.Screen
  name="Backup"
  component={BackupScreen}
  options={{
    title: "Backup",
  }}
/>

<Stack.Screen
  name="Plans"
  component={PlansScreen}
  options={{
    title: "Broadband Plans",
  }}
/>


<Stack.Screen
  name="CompanyInformation"
  component={CompanyInformationScreen}
  options={{
    title: "Company Information",
  }}
/>

<Stack.Screen
  name="AdminProfile"
  component={AdminProfileScreen}
  options={{
    title: "Admin Profile",
  }}
/>

<Stack.Screen
  name="AdminChangePassword"
  component={AdminChangePasswordScreen}
  options={{
    title:"Change Password",
  }}
/>

<Stack.Screen
  name="About"
  component={AboutScreen}
  options={{
    title: "About",
  }}
/>

<Stack.Screen
  name="AppUpdates"
  component={AppUpdatesScreen}
  options={{
    headerShown: false,
  }}
/>

<Stack.Screen
  name="PublishUpdate"
  component={PublishUpdateScreen}
  options={{
    headerShown: false,
  }}
/>

<Stack.Screen
  name="AddPlan"
  component={AddPlanScreen}
  options={{
    title: "Add Plan",
  }}
/>

<Stack.Screen
  name="EditPlan"
  component={EditPlanScreen}
  options={{
    title: "Edit Plan",
  }}
/>

      </Stack.Navigator>

    </NavigationContainer>

  );

}