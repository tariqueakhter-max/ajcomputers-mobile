import { supabase } from "../lib/supabase";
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
    console.log("DEVICE TOKEN NOT FOUND");
    console.log(error);
    return false;
  }

  if (!device?.expo_push_token) {
    console.log("NO PUSH TOKEN");
    return false;
  }

  try {
    const result = await sendExpoNotification({
      token: device.expo_push_token,
      title,
      body,
      data,
    });

    console.log("NOTIFICATION SENT");
    console.log(result);

    return true;

  } catch (e) {

    console.log("NOTIFICATION FAILED");
    console.log(e);

    return false;
  }
}