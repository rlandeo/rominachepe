import { renderBrandIcon } from "@/lib/brand-icon";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// iOS ya redondea las esquinas: fondo cuadrado completo.
export default function AppleIcon() {
  return renderBrandIcon(size);
}
