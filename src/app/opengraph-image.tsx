import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/seo/site-config";

export const runtime = "edge";

export const alt = siteConfig.ogImageAlt;

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage(): ImageResponse {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 64,
          background: "#0c0d0f",
          color: "#e6edf3",
          fontFamily:
            'ui-sans-serif, system-ui, "Segoe UI", Roboto, Helvetica, Arial',
        }}
      >
        <div
          style={{
            fontSize: 14,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "#6e7681",
            fontWeight: 600,
          }}
        >
          Kynlet
        </div>
        <div style={{ fontSize: 48, fontWeight: 500, marginTop: 16, maxWidth: 900, lineHeight: 1.15 }}>
          See what breaks when a decision changes.
        </div>
        <div
          style={{
            fontSize: 22,
            marginTop: 24,
            maxWidth: 820,
            lineHeight: 1.45,
            color: "#8b949e",
            fontWeight: 400,
          }}
        >
          {siteConfig.description}
        </div>
      </div>
    ),
    { ...size },
  );
}
