import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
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
          alignItems: "center",
          background: "linear-gradient(135deg, #071A15 0%, #003B2D 55%, #006A4E 100%)",
          color: "#FFFDF7",
          position: "relative",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 340,
            height: 340,
            borderRadius: "50%",
            background: "radial-gradient(circle, #E11D32 0%, rgba(225,29,50,0.2) 70%, transparent 100%)",
            opacity: 0.9,
          }}
        />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            zIndex: 2,
            textAlign: "center",
            padding: "0 60px",
          }}
        >
          <div style={{ fontSize: 24, letterSpacing: 6, color: "#D6AD60", marginBottom: 16 }}>
            16 DECEMBER 1971 • VICTORY DAY STUDIO
          </div>
          <div style={{ fontSize: 72, fontWeight: 700, marginBottom: 18 }}>
            BIJOYER RONG
          </div>
          <div style={{ fontSize: 28, color: "#E2EFE9", maxWidth: 820 }}>
            Bangladesh Victory Day Creative Studio — Cards, Posters & Historical Infographics
          </div>
        </div>
      </div>
    ),
    size
  );
}
