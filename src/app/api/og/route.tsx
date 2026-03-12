import { ImageResponse } from "next/og";
import type { NextRequest } from "next/server";

export const runtime = "edge";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const title = searchParams.get("title") || "CommuTree";
  const subtitle =
    searchParams.get("subtitle") ||
    "Digital Family Tree & Matrimony for 400+ Communities";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #15803d 0%, #166534 50%, #14532d 100%)",
          padding: "60px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            flex: 1,
          }}
        >
          <div
            style={{
              fontSize: 64,
              fontWeight: 700,
              color: "white",
              lineHeight: 1.2,
              maxWidth: "900px",
              display: "flex",
              textAlign: "center",
              justifyContent: "center",
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontSize: 32,
              color: "rgba(255, 255, 255, 0.85)",
              marginTop: "24px",
              maxWidth: "800px",
              display: "flex",
              textAlign: "center",
              justifyContent: "center",
            }}
          >
            {subtitle}
          </div>
        </div>
        <div
          style={{
            fontSize: 28,
            color: "rgba(255, 255, 255, 0.7)",
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <span style={{ fontSize: 36 }}>🌳</span>
          <span>CommuTree</span>
          <span style={{ margin: "0 8px" }}>|</span>
          <span>commutree.com</span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
