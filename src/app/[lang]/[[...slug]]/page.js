import { notFound } from "next/navigation";
import { StoryblokStory } from "@storyblok/react/rsc";
import "@/lib/storyblok"; // registra los componentes de Storyblok
import { fetchStory } from "@/lib/storyblok-api";
import { hasLocale, locales, storyPath } from "@/lib/i18n";

const ROUTABLE = new Set(["page", "production"]);

async function getStory({ params, searchParams }) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) return null;
  const sp = await searchParams;
  const story = await fetchStory(slug?.join("/") || "home", lang, {
    forceDraft: Boolean(sp?._storyblok), // vista previa dentro del Visual Editor
  });
  return story && ROUTABLE.has(story.content?.component) ? story : null;
}

export async function generateMetadata(props) {
  const story = await getStory(props);
  if (!story) return {};
  const { lang } = await props.params;
  const { content } = story;
  const path = storyPath(story.full_slug, lang);
  const image = content.cover_image?.filename || content.poster?.filename;

  return {
    title: content.seo_title || content.title?.replace(/\s+/g, " ") || story.name,
    description: content.seo_description || undefined,
    alternates: {
      canonical: path,
      languages: {
        ...Object.fromEntries(locales.map((l) => [l, storyPath(story.full_slug, l)])),
        "x-default": storyPath(story.full_slug, "es"),
      },
    },
    openGraph: image ? { images: [`${image}/m/1200x630`] } : undefined,
  };
}

export default async function StoryPage(props) {
  const { lang } = await props.params;
  if (!hasLocale(lang)) notFound();

  const story = await getStory(props);
  if (!story) notFound();

  // Solo props primitivas: se reenvían también en el live editing del Visual Editor.
  // `pageTitle` identifica la página de origen en el formulario de contacto (las producciones usan su título).
  return <StoryblokStory story={story} lang={lang} pageTitle={story.name} />;
}
