import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { COLORS } from "@/lib/theme";

// Iniciales del logo (mismo fallback que SiteHeader) en la fuente display.
const INITIALS = "RC";

const righteous = readFile(join(process.cwd(), "assets/fonts/Righteous-Regular.ttf"));

export async function renderBrandIcon({ width, height }, { radius = 0 } = {}) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: COLORS.dark,
          color: COLORS.light,
          borderRadius: radius,
          fontFamily: "Righteous",
          fontSize: Math.round(height * 0.56),
          lineHeight: 1,
          letterSpacing: -Math.round(height * 0.02),
        }}
      >
        {INITIALS}
      </div>
    ),
    {
      width,
      height,
      fonts: [{ name: "Righteous", data: await righteous, style: "normal", weight: 400 }],
    }
  );
}
