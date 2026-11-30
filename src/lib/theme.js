// Colores editables desde Storyblok (site_config) y contraste automático del texto.
export const COLORS = {
  dark: "#0D1215",
  light: "#F5F3F4",
};

const HEX = /^#?([0-9a-f]{6})$/i;

export function normalizeHex(value) {
  const match = HEX.exec(typeof value === "string" ? value.trim() : "");
  return match ? `#${match[1].toUpperCase()}` : null;
}

function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

const contrast = (a, b) => {
  const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
};

// Devuelve el color de texto (claro u oscuro) con mejor contraste sobre `background`.
export function getContrastColor(background) {
  return contrast(background, COLORS.light) >= contrast(background, COLORS.dark)
    ? COLORS.light
    : COLORS.dark;
}

// Variables CSS globales a partir de site_config (sin valores por defecto:
// si Storyblok no trae un color válido, la variable no se define).
export function themeVars(config = {}) {
  const vars = {};
  const bgSecondary = normalizeHex(config.color_background_secondary);
  const accent = normalizeHex(config.color_accent);
  if (bgSecondary) {
    vars["--color-bg-secondary"] = bgSecondary;
    vars["--color-fg-secondary"] = getContrastColor(bgSecondary);
  }
  if (accent) {
    vars["--color-accent"] = accent;
    vars["--color-on-accent"] = getContrastColor(accent);
  }
  return vars;
}
