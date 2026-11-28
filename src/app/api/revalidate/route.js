import { revalidateTag } from "next/cache";
import { CACHE_TAG } from "@/lib/storyblok-api";

// Webhook de Storyblok (Story published/unpublished) → revalida todo el contenido.
export async function POST(request) {
  const { searchParams } = new URL(request.url);
  if (searchParams.get("secret") !== process.env.STORYBLOK_WEBHOOK_SECRET) {
    return Response.json({ message: "Invalid secret" }, { status: 401 });
  }
  revalidateTag(CACHE_TAG, { expire: 0 }); // expiración inmediata (webhooks)
  return Response.json({ revalidated: true, now: Date.now() });
}
