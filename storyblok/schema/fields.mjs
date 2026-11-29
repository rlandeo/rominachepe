// Helpers para declarar campos de bloques (formato de la Management API de Storyblok).
// Los textos son traducibles por defecto (traducción por campo: es + en).

export const text = (o = {}) => ({ type: "text", translatable: true, ...o });
export const textarea = (o = {}) => ({ type: "textarea", translatable: true, ...o });
export const richtext = (o = {}) => ({ type: "richtext", translatable: true, ...o });
export const number = (o = {}) => ({ type: "number", ...o });
export const boolean = (o = {}) => ({ type: "boolean", ...o });
export const asset = (o = {}) => ({ type: "asset", filetypes: ["images"], ...o });
export const multiasset = (o = {}) => ({ type: "multiasset", filetypes: ["images"], ...o });
export const video = (o = {}) => ({ type: "asset", filetypes: ["videos"], ...o });

// Multilink: story, URL, email y asset (por ejemplo el PDF de un dossier)
export const link = (o = {}) => ({
  type: "multilink",
  translatable: true,
  asset_link_type: true,
  email_link_type: true,
  show_anchor: true,
  allow_target_blank: true,
  ...o,
});

const toOptions = (values) =>
  values.map((v) => (typeof v === "string" ? { name: v, value: v } : v));

// Single-option
export const option = (values, o = {}) => ({
  type: "option",
  exclude_empty_option: true,
  options: toOptions(values),
  ...o,
});

// Multi-option (por ejemplo los estados de una producción)
export const options = (values, o = {}) => ({
  type: "options",
  options: toOptions(values),
  ...o,
});

export const bloks = (whitelist = [], o = {}) => ({
  type: "bloks",
  ...(whitelist.length && { restrict_components: true, component_whitelist: whitelist }),
  ...o,
});

// Color hexadecimal (#RRGGBB) validado por regex
export const hexColor = (o = {}) => ({
  type: "text",
  regex: "^#[0-9A-Fa-f]{6}$",
  description: "Color en hexadecimal, por ejemplo #106669",
  ...o,
});

// Pestaña para agrupar campos en la interfaz de Storyblok
export const tab = (display_name, keys) => ({ type: "tab", display_name, keys });

// Fondo de la página: primario (fijo) o secundario (editable en Configuración)
export const background = (o = {}) =>
  option(
    [
      { name: "Primario (oscuro, fijo)", value: "primary" },
      { name: "Secundario (editable en Configuración)", value: "secondary" },
    ],
    { display_name: "Fondo", default_value: "primary", ...o }
  );

// Agrega `pos` automáticamente según el orden de declaración
export const withPos = (fields) =>
  Object.fromEntries(Object.entries(fields).map(([k, f], i) => [k, { pos: i, ...f }]));
