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
          background: "#E9EBE3",
          fontFamily: "ui-sans-serif, system-ui, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 56,
              height: 56,
              background: "#0D1210",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 3,
            }}
          >
            <div style={{ width: 14, height: 10, background: "#ECEFE8" }} />
            <div style={{ width: 8, height: 10, background: "#34D399" }} />
            <div style={{ width: 14, height: 10, background: "#ECEFE8" }} />
          </div>
          <span style={{ fontSize: 34, fontWeight: 600, color: "#14181A" }}>LeakLock</span>
        </div>

        <div
          style={{
            marginTop: 40,
            fontSize: 52,
            fontWeight: 600,
            color: "#14181A",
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
            color: "#4A524C",
            fontFamily: "ui-monospace, monospace",
            letterSpacing: "0.04em",
            textTransform: "uppercase",
          }}
        >
          Local · Zero network · Open source
        </div>
      </div>
    ),
    size,
  );
}
