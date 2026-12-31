import { ImageResponse } from "next/og";

export const alt = "Codarafroj — Web Development, SEO, Google & Meta Ads";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#050505",
          color: "#f7f7f5",
          padding: "64px",
          border: "1px solid rgba(255,255,255,0.16)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 20,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "#b4b4b0",
          }}
        >
          <span>CODARAFROJ STUDIO</span>
          <span style={{ color: "#e9ff4f" }}>WEB · ADS · SEO</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div
            style={{
              fontSize: 108,
              fontWeight: 800,
              letterSpacing: "-0.05em",
              lineHeight: 0.92,
              color: "#f7f7f5",
            }}
          >
            CODARAFROJ
          </div>
          <div
            style={{
              fontSize: 34,
              color: "#b4b4b0",
              maxWidth: 920,
              lineHeight: 1.25,
            }}
          >
            Websites that rank, ads that convert, systems that scale.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.18)",
            paddingTop: 24,
            fontSize: 20,
            color: "#8e8e88",
            letterSpacing: "0.14em",
            textTransform: "uppercase",
          }}
        >
          <span>Next.js · Full-Stack · Technical SEO · Google & Meta Ads</span>
          <span style={{ color: "#f7f7f5" }}>coderafroj.me</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
