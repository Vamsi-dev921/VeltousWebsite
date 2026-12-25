import { ImageResponse } from "next/og";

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
          justifyContent: "space-between",
          backgroundColor: "#f7f5f0",
          color: "#161614",
          padding: "72px 80px",
          border: "1px solid #dfdcd3",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              fontSize: "22px",
              fontWeight: 700,
              letterSpacing: "0.14em",
              color: "#161614",
            }}
          >
            VELTOUS LLC
          </div>
          <div
            style={{
              fontSize: "19px",
              color: "#57534e",
            }}
          >
            veltous.com
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.02em",
              color: "#161614",
              maxWidth: "900px",
            }}
          >
            We build tools people actually want to use.
          </div>
          <div
            style={{
              fontSize: "27px",
              lineHeight: 1.4,
              color: "#57534e",
              maxWidth: "880px",
            }}
          >
            Rotating savings software, an interactive AI inference guide, and mobile utilities.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "28px",
            paddingTop: "28px",
            borderTop: "1px solid #dfdcd3",
            fontSize: "20px",
            color: "#1d4ed8",
            fontWeight: 600,
          }}
        >
          <div>chitty.veltous.com</div>
          <div style={{ color: "#a8a29e" }}>·</div>
          <div>learn.veltous.com</div>
          <div style={{ color: "#a8a29e" }}>·</div>
          <div style={{ color: "#57534e", fontWeight: 400 }}>
            scorekeeper.veltous.com
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
