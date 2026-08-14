import { serve } from "https://deno.land/std@0.224.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const ALLOWED_ORIGINS = (
  Deno.env.get("ALLOWED_ORIGINS") ?? ""
)
  .split(",")
  .map((o) => o.trim())
  .filter(Boolean);

function corsHeaders(origin: string | null) {
  const headers: Record<string, string> = {
    "Access-Control-Allow-Headers":
      "authorization, x-client-info, apikey, content-type, x-push-secret",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    Vary: "Origin",
  };

  if (origin && ALLOWED_ORIGINS.includes(origin)) {
    headers["Access-Control-Allow-Origin"] = origin;
  }

  return headers;
}

function json(
  body: unknown,
  status: number,
  origin: string | null,
) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...corsHeaders(origin),
      "Content-Type": "application/json",
    },
  });
}

// Only authenticated callers may relay push notifications, otherwise anyone
// holding the public anon key can push arbitrary content to any device token.
async function isAuthorized(req: Request) {
  const sharedSecret = Deno.env.get("PUSH_FUNCTION_SECRET");

  if (
    sharedSecret &&
    req.headers.get("x-push-secret") === sharedSecret
  ) {
    return true;
  }

  const authorization = req.headers.get("Authorization");

  if (!authorization?.startsWith("Bearer ")) return false;

  const token = authorization.slice("Bearer ".length);

  const serviceRoleKey = Deno.env.get(
    "SUPABASE_SERVICE_ROLE_KEY",
  );

  if (serviceRoleKey && token === serviceRoleKey) return true;

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const anonKey = Deno.env.get("SUPABASE_ANON_KEY");

  if (!supabaseUrl || !anonKey) return false;

  // The anon key itself is a valid JWT, so reject it explicitly.
  if (token === anonKey) return false;

  const client = createClient(supabaseUrl, anonKey);

  const { data, error } = await client.auth.getUser(token);

  return !error && !!data.user;
}

function isNonEmptyString(value: unknown, max: number) {
  return (
    typeof value === "string" &&
    value.trim().length > 0 &&
    value.length <= max
  );
}

serve(async (req) => {
  const origin = req.headers.get("Origin");

  if (req.method === "OPTIONS") {
    return new Response("ok", {
      headers: corsHeaders(origin),
    });
  }

  if (req.method !== "POST") {
    return json({ error: "Method not allowed" }, 405, origin);
  }

  if (!(await isAuthorized(req))) {
    return json({ error: "Unauthorized" }, 401, origin);
  }

  let payload: unknown;

  try {
    payload = await req.json();
  } catch {
    return json({ error: "Invalid JSON body" }, 400, origin);
  }

  const { token, title, body, data } = (payload ?? {}) as Record<
    string,
    unknown
  >;

  if (
    !isNonEmptyString(token, 200) ||
    !(token as string).startsWith("ExponentPushToken[") ||
    !isNonEmptyString(title, 200) ||
    !isNonEmptyString(body, 1000) ||
    (data !== undefined &&
      (typeof data !== "object" || data === null))
  ) {
    return json({ error: "Invalid payload" }, 400, origin);
  }

  try {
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
      },
    );

    const result = await expoResponse.json();

    return json(result, 200, origin);
  } catch (e) {
    console.error("send-push failed", e);

    return json({ error: "Push delivery failed" }, 500, origin);
  }
});
