import { ImageResponse } from "next/og";
import { LOGO_COLORS, LOGO_PATHS } from "@/components/brand/logo-paths";

export const alt = "CJP Isolation : isolation et menuiserie à Denain, dans le Nord";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Image de partage (Facebook, WhatsApp, LinkedIn…) aux couleurs du logo.
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          background: "#1e1c1b",
          padding: "0 90px",
          gap: 80,
        }}
      >
        <svg width="330" height="393" viewBox="260 40 1192 1420">
          <path fill="#F3F0EA" d={LOGO_PATHS.roof} />
          <path fill={LOGO_COLORS.orange} d={LOGO_PATHS.box} />
          <path fill={LOGO_COLORS.anthracite} d={LOGO_PATHS.letters} />
          <path fill="#F3F0EA" d={LOGO_PATHS.bar} />
          <path fill={LOGO_COLORS.orangeVif} d={LOGO_PATHS.wordmark} />
        </svg>
        <div style={{ display: "flex", flexDirection: "column", color: "#F3F0EA" }}>
          <div style={{ fontSize: 64, lineHeight: 1.05, letterSpacing: -2, fontWeight: 600 }}>
            Isolation & menuiserie
          </div>
          <div style={{ fontSize: 64, lineHeight: 1.05, letterSpacing: -2, color: LOGO_COLORS.orange }}>
            à Denain, dans le Nord
          </div>
          <div style={{ marginTop: 36, fontSize: 30, color: "#bdb6ab" }}>Devis gratuit · 03 27 37 74 49</div>
        </div>
      </div>
    ),
    size,
  );
}
