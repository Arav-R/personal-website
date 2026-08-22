import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          alignItems: "center",
          background: "#fcfcfa",
          border: "4px solid #d8d8d8",
          color: "#111111",
          display: "flex",
          fontFamily: "Arial, sans-serif",
          fontSize: 76,
          fontWeight: 700,
          height: "100%",
          justifyContent: "center",
          width: "100%",
        }}
      >
        AR
      </div>
    ),
    size,
  );
}
