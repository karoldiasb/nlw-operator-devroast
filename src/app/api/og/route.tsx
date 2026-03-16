import { ImageResponse } from "next/og";

export const runtime = "edge";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const score = searchParams.get("score") || "3.5";
  const verdict = searchParams.get("verdict") || "needs_serious_help";
  const lang = searchParams.get("lang") || "javascript";
  const lines = searchParams.get("lines") || "7";
  const quote =
    searchParams.get("quote") ||
    "\u201cthis code was written during a power outage...\u201d";

  // Determine score color based on value
  const scoreNum = Number.parseFloat(score);
  const scoreColor =
    scoreNum <= 3 ? "#EF4444" : scoreNum <= 6 ? "#F59E0B" : "#10B981";
  const verdictColor =
    scoreNum <= 3 ? "#EF4444" : scoreNum <= 6 ? "#F59E0B" : "#10B981";

  try {
    return new ImageResponse(
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0A0A0A",
          padding: "64px",
          gap: "28px",
          fontFamily: "monospace",
        }}
      >
        {/* Logo */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
          }}
        >
          <span
            style={{
              fontSize: "24px",
              fontWeight: 700,
              color: "#10B981",
            }}
          >
            {">"}
          </span>
          <span
            style={{
              fontSize: "20px",
              fontWeight: 500,
              color: "#FAFAFA",
            }}
          >
            devroast
          </span>
        </div>

        {/* Score */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            gap: "4px",
          }}
        >
          <span
            style={{
              fontSize: "160px",
              fontWeight: 900,
              color: scoreColor,
              lineHeight: 1,
            }}
          >
            {score}
          </span>
          <span
            style={{
              fontSize: "56px",
              fontWeight: 400,
              color: "#4B5563",
              lineHeight: 1,
            }}
          >
            /10
          </span>
        </div>

        {/* Verdict */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
          }}
        >
          <div
            style={{
              width: "12px",
              height: "12px",
              borderRadius: "50%",
              backgroundColor: verdictColor,
            }}
          />
          <span
            style={{
              fontSize: "20px",
              color: verdictColor,
            }}
          >
            {verdict}
          </span>
        </div>

        {/* Lang info */}
        <span
          style={{
            fontSize: "16px",
            color: "#4B5563",
          }}
        >
          lang: {lang} &middot; {lines} lines
        </span>

        {/* Quote */}
        <span
          style={{
            fontSize: "22px",
            color: "#FAFAFA",
            textAlign: "center",
            lineHeight: 1.5,
            maxWidth: "900px",
          }}
        >
          {quote}
        </span>
      </div>,
      {
        width: 1200,
        height: 630,
      },
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return new Response(`Failed to generate OG image: ${message}`, {
      status: 500,
    });
  }
}
