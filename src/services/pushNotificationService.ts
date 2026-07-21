import * as Device from "expo-device";
import * as Notifications from "expo-notifications";
import Constants from "expo-constants";

import { Platform } from "react-native";

import { supabase } from "../lib/supabase";

Notifications.setNotificationHandler({

  handleNotification: async () => ({

    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: true,

  }),

});

Notifications.addNotificationReceivedListener((notification) => {
  console.log("🔔 Notification received:");
  console.log(notification);
});

Notifications.addNotificationResponseReceivedListener((response) => {

  console.log("👆 Notification tapped:");
  console.log(response);

  const data =
    response.notification.request.content.data;

  console.log("Notification Data:", data);

});


export async function registerForPushNotifications(
  customerId: string
) {

  if (!Device.isDevice) {

    console.log("Physical device required.");

    return null;

  }

  let { status } =
    await Notifications.getPermissionsAsync();

  if (status !== "granted") {

    const permission =
      await Notifications.requestPermissionsAsync();

    status = permission.status;

  }

  if (status !== "granted") {

    console.log("Permission denied.");

    return null;

  }

  const projectId =
    Constants.expoConfig?.extra?.eas?.projectId ??
    Constants.easConfig?.projectId;

  if (!projectId) {

    console.log("Missing EAS Project ID");

    return null;

  }

  const token =
    (
      await Notifications.getExpoPushTokenAsync({
        projectId,
      })
    ).data;

  if (Platform.OS === "android") {

    await Notifications.setNotificationChannelAsync(
      "default",
      {

        name: "Default",

        importance:
          Notifications.AndroidImportance.MAX,

        vibrationPattern: [
          0,
          250,
          250,
          250,
        ],

        lightColor: "#D4AF37",

      }
    );

  }

  const deviceName =
    Device.deviceName || "Android";

const { data, error } = await supabase
  .from("device_tokens")
.upsert(
  {
    customer_id: customerId,
    expo_push_token: token,
    platform: Platform.OS,
    device_name: deviceName,
  },
  {
    onConflict: "customer_id",
  }
)

  .select();

if (error) {
  console.log("SUPABASE PUSH ERROR");
  console.log(error);
} else {
  console.log("DEVICE TOKEN SAVED");
  console.log(data);
}


  console.log(
    "Push Token:",
    token
  );

  return token;

}