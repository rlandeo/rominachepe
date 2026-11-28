import { mapi } from "./mapi.mjs";
import { loadComponents } from "../schema/index.mjs";

// 1. Idioma inglés en el space (traducción por campo; el español es el idioma por defecto)
const { space } = await mapi("");
const languages = space.languages || [];
if (!languages.some((l) => l.code === "en")) {
  await mapi("", {
    method: "PUT",
    body: { space: { languages: [...languages, { code: "en", name: "English" }] } },
  });
  console.log("+ idioma: en");
}

// 2. Bloques: crea o actualiza según el schema local
const local = await loadComponents();
const { components: remote } = await mapi("components");
const byName = new Map(remote.map((c) => [c.name, c]));

for (const component of local) {
  const existing = byName.get(component.name);
  if (existing) {
    await mapi(`components/${existing.id}`, { method: "PUT", body: { component } });
    console.log(`↻ actualizado: ${component.name}`);
  } else {
    await mapi("components", { method: "POST", body: { component } });
    console.log(`+ creado: ${component.name}`);
  }
}

// 3. Bloques de ejemplo del space que no están en el schema
const localNames = new Set(local.map((c) => c.name));
const extra = remote.filter((c) => !localNames.has(c.name)).map((c) => c.name);
if (extra.length) {
  if (process.argv.includes("--prune")) {
    for (const c of remote.filter((r) => !localNames.has(r.name))) {
      await mapi(`components/${c.id}`, { method: "DELETE" });
      console.log(`− eliminado: ${c.name}`);
    }
  } else {
    console.log(`ℹ Bloques en Storyblok que no están en el schema: ${extra.join(", ")} (usar --prune para borrarlos)`);
  }
}
