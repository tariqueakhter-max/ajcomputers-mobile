import * as Device from "expo-device";
import * as Notifications from "expo-notifications";
import Constants from "expo-constants";

import { Platform } from "react-native";

import { supabase } from "../lib/supabase";
import Logger from "./logger";

Notifications.setNotificationHandler({

  handleNotification: async () => ({

    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: true,

  }),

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

const { error } = await supabase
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
  Logger.error(
    "PUSH",
    "Unable to save device token"
  );
}

  return token;

}