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

  return response.json();

}