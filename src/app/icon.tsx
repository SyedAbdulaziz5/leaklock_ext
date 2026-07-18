import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0D1210",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 2 }}>
          <div style={{ width: 9, height: 6, background: "#ECEFE8" }} />
          <div style={{ width: 5, height: 6, background: "#34D399" }} />
          <div style={{ width: 9, height: 6, background: "#ECEFE8" }} />
        </div>
      </div>
    ),
    size,
  );
}
