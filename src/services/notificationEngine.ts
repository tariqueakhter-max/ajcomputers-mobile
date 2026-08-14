const EXPO_PUSH_URL =
  "https://exp.host/--/api/v2/push/send";

type NotificationData = {

  token: string;

  title: string;

  body: string;

  data?: any;

};

export async function sendExpoNotification({

  token,

  title,

  body,

  data,

}: NotificationData) {

  const response = await fetch(

    EXPO_PUSH_URL,

    {

      method: "POST",

      headers: {

        Accept: "application/json",

        "Accept-Encoding": "gzip, deflate",

        "Content-Type": "application/json",

      },

      body: JSON.stringify({

        to: token,

        title,

        body,

        sound: "default",

        priority: "high",

        data,

      }),

    }

  );

  const text = await response.text();

  if (!response.ok) {

    throw new Error(
      `Expo push service returned ${response.status}: ${text}`
    );

  }

  const result = JSON.parse(text);

  // Expo returns HTTP 200 with a per-ticket error status.
  const ticket = result?.data;

  if (result?.errors?.length) {

    throw new Error(
      result.errors[0]?.message ||
      "Expo push service rejected the request."
    );

  }

  if (ticket?.status === "error") {

    throw new Error(
      ticket.message ||
      "Expo push service could not deliver the notification."
    );

  }

  return result;

}