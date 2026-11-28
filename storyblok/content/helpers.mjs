import { readFileSync, existsSync } from "node:fs";
import { randomUUID } from "node:crypto";

const MAP_FILE = "storyblok/.assets-map.json";
const assets = existsSync(MAP_FILE) ? JSON.parse(readFileSync(MAP_FILE, "utf8")) : {};

// ── Traducción por campo ──────────────────────────────────────────────────
// tr("Hola", "Hello") → al armar el bloque se guarda como `campo` + `campo__i18n__en`.
export const tr = (es, en) => ({ __tr: true, es, en });

function expandFields(fields) {
  const out = {};
  for (const [key, value] of Object.entries(fields)) {
    if (value && value.__tr) {
      out[key] = value.es;
      if (value.en !== undefined) out[`${key}__i18n__en`] = value.en;
    } else {
      out[key] = value;
    }
  }
  return out;
}

// Bloque: agrega _uid y component, y expande las traducciones
export const blok = (component, fields = {}) => ({
  _uid: randomUUID(),
  component,
  ...expandFields(fields),
});

// ── Rich text ─────────────────────────────────────────────────────────────
// rt("párrafo", ["texto ", bold("negrita")]) → cada argumento es un párrafo
export const t = (text) => ({ type: "text", text });
export const bold = (text) => ({ type: "text", text, marks: [{ type: "bold" }] });
export const italic = (text) => ({ type: "text", text, marks: [{ type: "italic" }] });
export const br = () => ({ type: "hard_break" });

export const rt = (...paragraphs) => ({
  type: "doc",
  content: paragraphs.map((p) => ({
    type: "paragraph",
    content: (Array.isArray(p) ? p : [p]).map((n) => (typeof n === "string" ? t(n) : n)),
  })),
});

// ── Assets ────────────────────────────────────────────────────────────────
// Referencia un archivo de storyblok/assets/ ya subido (npm run sb:assets)
export const img = (file, alt = "") => {
  const a = assets[file];
  if (!a) throw new Error(`Asset no subido: ${file} (correr npm run sb:assets)`);
  return { fieldtype: "asset", id: a.id, filename: a.filename, alt };
};

// ── Links ─────────────────────────────────────────────────────────────────
export const url = (href, target = "_self") => ({
  fieldtype: "multilink",
  linktype: "url",
  url: href,
  cached_url: href,
  target,
});
export const anchor = (id) => ({ fieldtype: "multilink", linktype: "url", url: `#${id}`, cached_url: `#${id}` });
export const storyLink = (fullSlug) => ({ fieldtype: "multilink", linktype: "story", cached_url: fullSlug });
