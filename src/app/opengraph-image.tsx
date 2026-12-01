import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const runtime = "nodejs";
export const alt = "Rarestar Studio is building String Theory Ads in Bengaluru.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const [font, logo] = await Promise.all([
    readFile(path.join(process.cwd(), "src/app/_fonts/Fraunces-Regular.ttf")),
    readFile(path.join(process.cwd(), "public/brand/rarestar-header.png"))
  ]);

  return new ImageResponse(
    <div
      style={{
        width: "100%", height: "100%", padding: "56px 76px",
        display: "flex", flexDirection: "column", justifyContent: "space-between",
        background: "#f7f7f4", color: "#050505", fontFamily: "Fraunces"
      }}
    >
      <img src={`data:image/png;base64,${logo.toString("base64")}`} width={280} height={59} alt="" />
      <div style={{ display: "flex", flexDirection: "column", fontSize: 96, lineHeight: 1.04, letterSpacing: "-4px" }}>
        <span>We’re building</span>
        <span>String Theory Ads.</span>
      </div>
      <div style={{ display: "flex", borderTop: "1px solid #c7c7c2", paddingTop: 21, fontSize: 30 }}>
        An independent venture in Bengaluru.
      </div>
    </div>,
    {
      ...size,
      fonts: [{ name: "Fraunces", data: font, style: "normal", weight: 400 }]
    }
  );
}
