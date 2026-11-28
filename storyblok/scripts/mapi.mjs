// Cliente mínimo de la Management API de Storyblok.
const BASE_URLS = {
  eu: "https://mapi.storyblok.com/v1",
  us: "https://api-us.storyblok.com/v1",
  ap: "https://api-ap.storyblok.com/v1",
  ca: "https://api-ca.storyblok.com/v1",
  cn: "https://app.storyblokchina.cn/v1",
};

const TOKEN = process.env.STORYBLOK_MANAGEMENT_TOKEN;
const SPACE_ID = process.env.STORYBLOK_SPACE_ID;
const BASE = BASE_URLS[process.env.NEXT_PUBLIC_STORYBLOK_REGION || "eu"];

if (!TOKEN || !SPACE_ID) {
  throw new Error("Faltan STORYBLOK_MANAGEMENT_TOKEN o STORYBLOK_SPACE_ID en .env / .env.local");
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export async function mapi(path, { method = "GET", body } = {}, retries = 3) {
  const url = path ? `${BASE}/spaces/${SPACE_ID}/${path}` : `${BASE}/spaces/${SPACE_ID}`;
  const res = await fetch(url, {
    method,
    headers: { Authorization: TOKEN, "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });

  if (res.status === 429 && retries > 0) {
    // rate limit → reintentar
    await sleep(1000);
    return mapi(path, { method, body }, retries - 1);
  }
  if (!res.ok) throw new Error(`${method} ${path || "(space)"} → ${res.status}: ${await res.text()}`);

  await sleep(250); // respetar el rate limit de la Management API
  return res.status === 204 ? null : res.json();
}
