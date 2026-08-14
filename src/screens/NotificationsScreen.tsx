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
  NotificationHeader,
  NotificationCard,
  NotificationFilter,
  EmptyNotifications,
} from "../notifications";

import { COLORS } from "../constants/colors";

import { useToast } from "../context/ToastContext";
import { handleError } from "../services/errorHandler";

export default function NotificationsScreen() {

  const [notifications, setNotifications] =
    useState<any[]>([]);

  const [refreshing, setRefreshing] =
    useState(false);

  const [filter, setFilter] =
    useState("All");

  const { showToast } = useToast();

  useEffect(() => {

    loadNotifications();

  }, []);


async function loadNotifications() {

  try {

    const data =
      await getNotifications();

    setNotifications(data);

  } catch (error) {

    showToast(
      handleError(
        "NOTIFICATIONS",
        error,
        "Unable to load notifications."
      ),
      "error"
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
style={styles.container}
contentContainerStyle={{
paddingBottom:120,
}}
refreshControl={
<RefreshControl
refreshing={refreshing}
onRefresh={refresh}
/>
}
>

<NotificationHeader
unread={unreadCount}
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

    showToast(
      handleError(
        "NOTIFICATIONS",
        error,
        "Unable to mark the notification as read."
      ),
      "error"
    );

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