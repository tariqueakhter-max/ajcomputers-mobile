import React, {
  useEffect,
  useState,
} from "react";

import {
  ScrollView,
  RefreshControl,
  StyleSheet,
} from "react-native";

import {
  getNotifications,
  markAsRead,
} from "../services/notificationService";

import {
  getCustomer,
} from "../services/storageService";

import {
  NotificationHeader,
  NotificationCard,
  NotificationFilter,
  EmptyNotifications,
} from "../notifications";

import { COLORS } from "../constants/colors";

export default function NotificationsScreen() {

  console.log("NotificationsScreen mounted");

  const [notifications, setNotifications] =
    useState<any[]>([]);

  const [refreshing, setRefreshing] =
    useState(false);

  const [filter, setFilter] =
    useState("All");

  useEffect(() => {

    loadNotifications();

  }, []);


async function loadNotifications() {

  console.log("loadNotifications() called");


  try {

const customer =
      await getCustomer();

console.log(
  "Customer object:",
  customer
);


if (!customer?.id) {
  setNotifications([]);
  return;
}

console.log(
  "Loading notifications for:",
  customer.id
);


    const data =
      await getNotifications(
        customer.id
      );

console.log(
  "Notifications:",
  data
);

setNotifications(data);

} catch (error: any) {

  alert(
    error?.message ??
    JSON.stringify(error)
  );

}


}


async function refresh() {

  setRefreshing(true);

  await loadNotifications();

  setRefreshing(false);

}




  const unreadCount =
    notifications.filter(
      (item) => !item.is_read
    ).length;

  const filtered =
    notifications.filter((item) => {

      if (filter === "Unread")
        return !item.is_read;

      if (filter === "Payments")
        return item.type === "payment";

      if (filter === "Announcements")
        return item.type === "announcement";

      return true;

    });

return (
<ScrollView
keyboardShouldPersistTaps="handled"
showsVerticalScrollIndicator={false}
style={styles.container}
contentContainerStyle={{
paddingTop:12,
paddingBottom:140,
}}

refreshControl={
<RefreshControl
  refreshing={refreshing}
  onRefresh={refresh}
  colors={["#D4AF37"]}
  tintColor="#D4AF37"
  progressBackgroundColor="#071126"
/>

}
>

<NotificationHeader
  unread={unreadCount}
/>

<NotificationCard
  title="DEBUG"
  message={`Notifications: ${notifications.length}`}
  date="NOW"
  read={false}
/>


<NotificationFilter
selected={filter}
onSelect={setFilter}
/>

{filtered.length===0 ? (

<EmptyNotifications />

) : (

filtered.map((item)=>(
<NotificationCard
key={item.id}
title={item.title}
message={item.message}
date={new Date(
item.created_at
).toLocaleDateString()}
read={item.is_read}
onPress={async () => {

  try {

    await markAsRead(item.id);

    await loadNotifications();


  } catch (error) {

  }

}}
/>
))

)}

</ScrollView>

  );

}

const styles = StyleSheet.create({

container:{
flex:1,
backgroundColor:COLORS.background,
padding:20,
},

});