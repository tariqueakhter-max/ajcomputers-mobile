import React from "react";

import { timeAgo } from "../../utils/timeAgo";

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

import { MaterialCommunityIcons } from "@expo/vector-icons";

type Props = {
  notification: any;
  onPress?: () => void;
};

export default function NotificationCard({
  notification,
  onPress,
}: Props) {

  const unread = !notification.is_read;

  function getIcon() {

    const title =
      (notification.title || "").toLowerCase();

    if (title.includes("payment")) {
      return {
        icon: "cash-check",
        color: "#10B981",
      };
    }

    if (title.includes("renew")) {
      return {
        icon: "calendar-refresh",
        color: "#3B82F6",
      };
    }

    if (title.includes("maintenance")) {
      return {
        icon: "tools",
        color: "#F59E0B",
      };
    }

    if (title.includes("announcement")) {
      return {
        icon: "bullhorn",
        color: "#8B5CF6",
      };
    }

    if (title.includes("due")) {
      return {
        icon: "alert-circle",
        color: "#EF4444",
      };
    }

    return {
      icon: "bell-ring",
      color: "#D4AF37",
    };
  }

  const info = getIcon();

  return (

<TouchableOpacity
  activeOpacity={0.85}
  style={[
    styles.card,
    unread && styles.unreadCard,
  ]}
  onPress={onPress}
>

<View style={styles.row}>

<View
  style={[
    styles.iconContainer,
    {
      backgroundColor: `${info.color}20`,
    },
  ]}
>


<MaterialCommunityIcons
name={info.icon as any}
size={26}
color={info.color}
/>

</View>

<View style={styles.content}>

<View style={styles.titleRow}>

<Text
  numberOfLines={2}
  style={styles.title}
>


{notification.title}

</Text>

{unread && (

<View style={styles.newBadge}>
<Text style={styles.newText}>
NEW
</Text>
</View>

)}

</View>

<Text style={styles.message}>
{notification.message}
</Text>

<Text style={styles.time}>
{timeAgo(notification.created_at)}

</Text>

</View>

<MaterialCommunityIcons
  name="chevron-right"
  size={22}
  color="#666"
/>

</View>

</TouchableOpacity>

  );

}

const styles = StyleSheet.create({

card: {
  backgroundColor: "#18181b",
  borderRadius: 22,
  padding: 18,
  marginBottom: 14,
  borderWidth: 1,
  borderColor: "#2f2f35",
  overflow: "hidden",
},


unreadCard: {
  borderLeftWidth: 5,
  borderLeftColor: "#FFD700",
  backgroundColor: "#1d1b16",
},


iconContainer: {
  width: 54,
  height: 54,
  borderRadius: 27,
  justifyContent: "center",
  alignItems: "center",
  marginRight: 14,
  backgroundColor: "#27272a",
},


content: {
  flex: 1,
},

title: {
  color: "#ffffff",
  fontSize: 16,
  fontWeight: "700",
  flex: 1,
  marginRight: 10,
},


message: {
  color: "#cfcfcf",
  fontSize: 14,
  marginTop: 8,
  lineHeight: 22,
},


time: {
  color: "#9ca3af",
  fontSize: 12,
  marginTop: 12,
},


newBadge:{
backgroundColor:"#EF4444",
paddingHorizontal:8,
paddingVertical:3,
borderRadius:8,
marginLeft:8,
},

newText:{
color:"#FFF",
fontWeight:"800",
fontSize:10,
},

row: {
  flexDirection: "row",
  alignItems: "flex-start",
},

titleRow: {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
},

});