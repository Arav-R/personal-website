import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          alignItems: "center",
          background: "#fcfcfa",
          border: "1px solid #d8d8d8",
          color: "#111111",
          display: "flex",
          fontFamily: "Arial, sans-serif",
          fontSize: 15,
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
