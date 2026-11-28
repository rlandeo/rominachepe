import { draftMode } from "next/headers";
import { redirect } from "next/navigation";

// /api/draft?secret=...&slug=es/bio → activa Draft Mode y redirige a la página.
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  if (searchParams.get("secret") !== process.env.STORYBLOK_PREVIEW_SECRET) {
    return new Response("Invalid token", { status: 401 });
  }
  (await draftMode()).enable();
  const slug = (searchParams.get("slug") || "").replace(/^\/+/, "");
  redirect(`/${slug}`);
}
