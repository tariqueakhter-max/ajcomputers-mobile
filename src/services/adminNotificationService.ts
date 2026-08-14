import { supabase } from "../lib/supabase";
import Logger from "./logger";
import { sendExpoNotification } from "./notificationEngine";

export async function notifyCustomer(
  customerId: string,
  title: string,
  body: string,
  data?: any
) {
  const { data: device, error } = await supabase
    .from("device_tokens")
    .select("expo_push_token")
    .eq("customer_id", customerId)
    .single();

  if (error) {
    Logger.error(
      "NOTIFICATION",
      `Device token lookup failed for customer ${customerId}: ${error.message}`
    );
    return false;
  }

  if (!device?.expo_push_token) {
    Logger.warn(
      "NOTIFICATION",
      `No push token registered for customer ${customerId}`
    );
    return false;
  }

  try {
    const result = await sendExpoNotification({
      token: device.expo_push_token,
      title,
      body,
      data,
    });

    Logger.info("NOTIFICATION", result);

    return true;

  } catch (e) {
    Logger.error("NOTIFICATION", e);

    return false;
  }
}
