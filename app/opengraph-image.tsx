import { ImageResponse } from "next/og";

export const alt = "Revive Fitness gym in Jharsuguda, Odisha";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "72px",
          background: "linear-gradient(135deg, #111315 0%, #272c2f 100%)",
          color: "#f5f7f5",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            color: "#39ff14",
            fontSize: 30,
            fontWeight: 700,
            letterSpacing: "0.16em",
          }}
        >
          REVIVE FITNESS CLUB
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 28,
            fontSize: 76,
            fontWeight: 800,
            lineHeight: 1.05,
          }}
        >
          Train in Jharsuguda.
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 24,
            color: "#c8ceca",
            fontSize: 30,
          }}
        >
          Modern equipment. Expert coaching. Real progress.
        </div>
      </div>
    ),
    size,
  );
}
