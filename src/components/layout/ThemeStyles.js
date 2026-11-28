import { themeVars } from "@/lib/theme";

// Inyecta los colores editables de site_config como variables CSS globales.
// Los valores se validan como hex (#RRGGBB) en themeVars, así que es seguro inlinearlos.
export default function ThemeStyles({ config }) {
  const vars = Object.entries(themeVars(config))
    .map(([key, value]) => `${key}:${value};`)
    .join("");
  return <style>{`:root{${vars}}`}</style>;
}
