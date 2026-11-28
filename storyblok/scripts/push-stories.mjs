import { readdir } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { mapi } from "./mapi.mjs";
import folders from "../content/folders.mjs";

const DIR = "storyblok/content/pages";
const PUBLISH = process.argv.includes("--draft") ? 0 : 1;

// 1. Carpetas
const folderIds = {};
for (const folder of folders) {
  const { stories } = await mapi(`stories?with_slug=${encodeURIComponent(folder.slug)}`);
  const existing = stories.find((s) => s.is_folder);
  if (existing) {
    folderIds[folder.slug] = existing.id;
  } else {
    const { story } = await mapi("stories", {
      method: "POST",
      body: { story: { name: folder.name, slug: folder.slug, is_folder: true, default_root: folder.default_root } },
    });
    folderIds[folder.slug] = story.id;
    console.log(`+ carpeta ${folder.slug}`);
  }
}

// 2. Páginas (cada archivo exporta { name, slug, folder?, startpage?, content })
const pages = [];
for (const file of (await readdir(DIR)).filter((f) => f.endsWith(".mjs"))) {
  const { default: page } = await import(pathToFileURL(path.resolve(DIR, file)));
  pages.push(page);
}

async function findExisting(page, parentId) {
  if (page.startpage) {
    const { stories } = await mapi(`stories?with_parent=${parentId}`);
    return stories.find((s) => s.is_startpage);
  }
  const fullSlug = page.folder ? `${page.folder}/${page.slug}` : page.slug;
  const { stories } = await mapi(`stories?with_slug=${encodeURIComponent(fullSlug)}`);
  return stories.find((s) => !s.is_folder);
}

for (const page of pages) {
  const parentId = page.folder ? folderIds[page.folder] : 0;
  if (page.folder && !parentId) throw new Error(`Carpeta inexistente: ${page.folder}`);

  const story = {
    name: page.name,
    slug: page.slug,
    content: page.content,
    parent_id: parentId,
    ...(page.startpage && { is_startpage: true }),
  };
  const label = page.folder ? `${page.folder}/${page.startpage ? "" : page.slug}` : page.slug;

  const existing = await findExisting(page, parentId);
  if (existing) {
    await mapi(`stories/${existing.id}`, { method: "PUT", body: { story, publish: PUBLISH, force_update: 1 } });
    console.log(`↻ ${label}`);
  } else {
    await mapi("stories", { method: "POST", body: { story, publish: PUBLISH } });
    console.log(`+ ${label}`);
  }
}
