import { readdir, readFile, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { mapi } from "./mapi.mjs";

const DIR = "storyblok/assets";
const MAP_FILE = "storyblok/.assets-map.json";
const map = existsSync(MAP_FILE) ? JSON.parse(await readFile(MAP_FILE, "utf8")) : {};
const toHttps = (url = "") => (url.startsWith("//") ? `https:${url}` : url.replace(/^http:/, "https:"));

for (const file of await readdir(DIR)) {
  if (file.startsWith(".") || map[file]) continue; // ya subido

  // 1. Pedir una URL firmada
  const signed = await mapi("assets", { method: "POST", body: { filename: file } });

  // 2. Subir el archivo a esa URL
  const form = new FormData();
  for (const [k, v] of Object.entries(signed.fields)) form.append(k, v);
  form.append("file", new Blob([await readFile(path.join(DIR, file))]), file);
  const up = await fetch(signed.post_url, { method: "POST", body: form });
  if (!up.ok) throw new Error(`Error subiendo ${file}: ${up.status}`);

  // 3. Confirmar la subida
  await mapi(`assets/${signed.id}/finish_upload`);

  map[file] = { id: signed.id, filename: toHttps(signed.pretty_url || signed.public_url) };
  console.log(`⬆ ${file}`);
  await writeFile(MAP_FILE, JSON.stringify(map, null, 2));
}

await writeFile(MAP_FILE, JSON.stringify(map, null, 2));
console.log(`✓ ${Object.keys(map).length} assets en ${MAP_FILE}`);
