import { API } from "../config/api";

export class HttpError extends Error {
  status: number;
  body: string;

  constructor(status: number, body: string) {
    super(`Request failed with status ${status}`);
    this.name = "HttpError";
    this.status = status;
    this.body = body;
  }
}

async function parse(response: Response) {
  const text = await response.text();

  if (!response.ok) {
    throw new HttpError(response.status, text);
  }

  if (!text) return null;

  try {
    return JSON.parse(text);
  } catch {
    throw new Error("Received a malformed response from the server.");
  }
}

export async function GET(url: string) {
  const controller = new AbortController();

  const timer = setTimeout(() => {
    controller.abort();
  }, API.TIMEOUT);

  try {
    const response = await fetch(url, {
      headers: {
        apikey: API.SUPABASE_KEY,
        Authorization: `Bearer ${API.SUPABASE_KEY}`,
      },
      signal: controller.signal,
    });

    return await parse(response);
  } finally {
    clearTimeout(timer);
  }
}

export async function POST(url: string, body: any) {
  const controller = new AbortController();

  const timer = setTimeout(() => {
    controller.abort();
  }, API.TIMEOUT);

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        apikey: API.SUPABASE_KEY,
        Authorization: `Bearer ${API.SUPABASE_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
      signal: controller.signal,
    });

    return await parse(response);
  } finally {
    clearTimeout(timer);
  }
}
