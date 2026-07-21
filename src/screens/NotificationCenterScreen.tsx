import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, ScrollView, RefreshControl, } from "react-native";
import { COLORS } from "../constants/colors";
import { getCustomer } from "../services/storageService";
import {
  getNotifications,
  markAsRead,
} from "../services/notificationService";
import NotificationHeader from "../components/notifications/NotificationHeader";
import NotificationFilter from "../components/notifications/NotificationFilter";
import NotificationCard from "../components/notifications/NotificationCard";
import { supabase } from "../lib/supabase";



type Props = {
  refreshNotificationCount?: () => void;
};

export default function NotificationCenterScreen({
  refreshNotificationCount,
}: Props) {

const [refreshing, setRefreshing] = useState(false);
const [notifications, setNotifications] = useState<any[]>([]);
const [loading, setLoading] = useState(true);
const [filter, setFilter] = useState<
  "all" | "unread" | "read"
>("all");

useEffect(() => {
  loadNotifications();

  let channel: any;

  async function subscribe() {
    const customer = await getCustomer();

    if (!customer) return;

    channel = supabase
      .channel(`notifications-${customer.id}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "app_notifications",
          filter: `customer_id=eq.${customer.id}`,
        },
        () => {
          loadNotifications();
        }
      )
      .subscribe();
  }

  subscribe();

  return () => {
    if (channel) {
      supabase.removeChannel(channel);
    }
  };
}, []);


async function loadNotifications() {
  try {
    const customer = await getCustomer();

    if (!customer) {
      setNotifications([]);
      return;
    }

    const data = await getNotifications(customer.id);

    setNotifications(data);
  } catch (error) {
    console.log(error);
  } finally {
    setLoading(false);
  }
}


  async function refresh() {
    setRefreshing(true);

    await loadNotifications();

    setRefreshing(false);
  }

const unreadCount = notifications.filter(
  n => !n.is_read
).length;

const filteredNotifications = notifications.filter(n => {
  if (filter === "unread") {
    return !n.is_read;
  }

  if (filter === "read") {
    return n.is_read;
  }

  return true;
});

async function openNotification(id: string) {

  try {

    await markAsRead(id);

refreshNotificationCount?.();

    setNotifications(current =>
      current.map(item =>
        item.id === id
          ? {
              ...item,
              is_read: true,
            }
          : item
      )
    );

  } catch (e) {

    console.log(e);

  }

}

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={refresh}
          tintColor="#D4AF37"
          colors={["#D4AF37"]}
          progressBackgroundColor="#071126"
        />
      }
      showsVerticalScrollIndicator={false}
    >
      

<NotificationHeader unreadCount={unreadCount} />

<NotificationFilter
  selected={filter}
  onChange={setFilter}
/>

{filteredNotifications.length === 0 ? (

<View style={styles.emptyCard}>

<Text style={styles.emptyTitle}>
No Notifications
</Text>

<Text style={styles.emptyText}>
You're all caught up.
</Text>

</View>

) : (

filteredNotifications.map(notification => (

<NotificationCard
key={notification.id}
notification={notification}
onPress={() => openNotification(notification.id)}
/>

))

)}


    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  content: {
    padding: 20,
    paddingBottom: 120,
  },


  emptyCard: {
    backgroundColor: "#172235",
    borderRadius: 20,
    paddingVertical: 60,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#31445F",
  },

  emptyTitle: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "700",
    marginTop: 20,
  },

  emptyText: {
    color: "#94A3B8",
    textAlign: "center",
    marginTop: 10,
    paddingHorizontal: 30,
    fontSize: 14,
  },


});