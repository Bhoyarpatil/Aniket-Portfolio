import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt = "Aniket Bhoyar — Full-Stack Developer";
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
          background: "#F2EDE4",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          fontFamily: "sans-serif",
          color: "#111111",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "14px",
              background: "#111111",
              color: "#FFFFFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "24px",
              fontWeight: 800,
            }}
          >
            AB
          </div>
          <span style={{ fontSize: "24px", fontWeight: 600, color: "#8C8070" }}>
            aniketbhoyar
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              fontSize: "20px",
              fontWeight: 700,
              color: "#D4500A",
              letterSpacing: "0.14em",
            }}
          >
            <div
              style={{
                width: "36px",
                height: "3px",
                background: "#D4500A",
              }}
            />
            B.TECH CSE (FINAL YEAR)
          </div>
          <div
            style={{
              fontSize: "84px",
              fontWeight: 900,
              lineHeight: 0.96,
              letterSpacing: "-0.04em",
            }}
          >
            ANIKET BHOYAR.
          </div>
          <div style={{ fontSize: "28px", color: "#8C8070", maxWidth: "880px" }}>
            Full-Stack Developer — React.js, Node.js, Express.js, MongoDB, FastAPI & PostgreSQL
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(17,17,17,0.12)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#8C8070",
          }}
        >
          <span>aniketbhoyar.tech@gmail.com</span>
          <span style={{ color: "#111111", fontWeight: 700 }}>
            github.com/Bhoyarpatil
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
