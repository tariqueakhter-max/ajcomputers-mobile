import { serve } from "https://deno.land/std/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", {
      headers: corsHeaders,
    });
  }

  try {
    const { token, title, body, data } = await req.json();

    const expoResponse = await fetch(
      "https://exp.host/--/api/v2/push/send",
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
  channelId: "default",
  priority: "high",
  data,
}),

      }
    );

const result = await expoResponse.json();

console.log("Expo response:");
console.log(result);

if (result.data?.id) {
  console.log("Waiting for receipt...");

  await new Promise((r) => setTimeout(r, 3000));

  const receiptResponse = await fetch(
    "https://exp.host/--/api/v2/push/getReceipts",
    {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ids: [result.data.id],
      }),
    }
  );

  const receipt = await receiptResponse.json();

  console.log("Receipt:");
  console.log(receipt);
}

console.log("Expo response:", result);

if (result.data?.id) {
  await new Promise((r) => setTimeout(r, 3000));

  const receiptResponse = await fetch(
    "https://exp.host/--/api/v2/push/getReceipts",
    {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ids: [result.data.id],
      }),
    }
  );

  const receipt = await receiptResponse.json();

  console.log("Receipt:");
  console.log(receipt);
}

    return new Response(JSON.stringify(result), {
      headers: {
        ...corsHeaders,
        "Content-Type": "application/json",
      },
    });

  } catch (e) {
    return new Response(
      JSON.stringify({
        error: String(e),
      }),
      {
        status: 500,
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  }
});