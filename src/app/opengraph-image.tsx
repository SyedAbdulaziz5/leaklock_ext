import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "#f7f7f5",
          fontFamily: "ui-sans-serif, system-ui, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: 12,
              background: "#0b0d12",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#f4f4f5",
              fontSize: 22,
              fontWeight: 700,
            }}
          >
            L
          </div>
          <span style={{ fontSize: 34, fontWeight: 600, color: "#18181b" }}>LeakLock</span>
        </div>

        <div
          style={{
            marginTop: 40,
            fontSize: 52,
            fontWeight: 600,
            color: "#18181b",
            lineHeight: 1.1,
            maxWidth: 900,
            letterSpacing: "-0.03em",
          }}
        >
          Catch secrets before you paste them.
        </div>

        <div
          style={{
            marginTop: 28,
            fontSize: 20,
            color: "#5b5ceb",
            fontFamily: "ui-monospace, monospace",
          }}
        >
          Local · Zero network · Open source
        </div>
      </div>
    ),
    size,
  );
}
