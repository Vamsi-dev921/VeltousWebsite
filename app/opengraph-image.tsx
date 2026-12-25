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
          backgroundColor: "#0a0a0b",
          color: "#fafafa",
          padding: "72px 80px",
          border: "1px solid #1f1f23",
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
              gap: "14px",
              fontSize: "22px",
              fontWeight: 700,
              letterSpacing: "0.22em",
              color: "#fafafa",
            }}
          >
            <div
              style={{
                width: "14px",
                height: "14px",
                backgroundColor: "#3b82f6",
              }}
            />
            VELTOUS LLC
          </div>
          <div
            style={{
              fontSize: "18px",
              color: "#71717a",
              letterSpacing: "0.08em",
            }}
          >
            veltous.com
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div
            style={{
              fontSize: "72px",
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              color: "#fafafa",
            }}
          >
            Building the Imperishable.
          </div>
          <div
            style={{
              fontSize: "28px",
              lineHeight: 1.4,
              color: "#a1a1aa",
              maxWidth: "880px",
            }}
          >
            Software infrastructure, financial ledgers, and systems built to last.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "36px",
            paddingTop: "28px",
            borderTop: "1px solid #1f1f23",
            fontSize: "20px",
            color: "#d4d4d8",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "9999px",
                backgroundColor: "#10b981",
              }}
            />
            chitty.veltous.com
          </div>
          <div style={{ color: "#3f3f46" }}>/</div>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "9999px",
                backgroundColor: "#3b82f6",
              }}
            />
            learn.veltous.com
          </div>
          <div style={{ color: "#3f3f46" }}>/</div>
          <div>scorekeeper.veltous.com</div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
