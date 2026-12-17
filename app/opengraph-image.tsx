import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { pages } from "@/content/site";
import { ogImage } from "@/lib/server/seo";

export const alt = ogImage.alt;
export const size = { width: ogImage.width, height: ogImage.height };
export const contentType = ogImage.type;

const root = process.cwd();
const [displayFont, monoFont, markSvg, wordmarkPng] = await Promise.all([
  readFile(join(root, "lib/server/og/Unbounded-ExtraBold.ttf")),
  readFile(join(root, "lib/server/og/JetBrainsMono-Medium.ttf")),
  readFile(join(root, "public/brand/pdyn-mark.svg"), "base64"),
  readFile(join(root, "public/brand/pdyn-wordmark-white.png"), "base64"),
]);

// CSS variables don't exist in ImageResponse. These mirror app/theme.css.
const color = { bg: "#0A0A0A", fg: "#FFFFFF", accent: "#F26A0F" };

const background = [
  "radial-gradient(ellipse 660px 473px at 1104px 176px, rgba(242,106,15,0.95) 0%, rgba(228,93,0,0.6) 22%, rgba(113,50,6,0.35) 50%, rgba(113,50,6,0) 74%)",
  "radial-gradient(ellipse 336px 252px at 0px 0px, rgba(157,157,158,0.35) 0%, rgba(30,30,30,0.4) 55%, rgba(30,30,30,0) 100%)",
].join(", ");

export default function OpengraphImage() {
  const { eyebrow, headline } = pages.home;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 80px",
          backgroundColor: color.bg,
          backgroundImage: background,
          color: color.fg,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", width: 700 }}>
          <div style={{ display: "flex", alignItems: "center", fontFamily: "JetBrains Mono", fontSize: 22, letterSpacing: "0.3em" }}>
            <div style={{ width: 52, height: 3, marginRight: 20, backgroundColor: color.accent }} />
            {eyebrow}
          </div>
          <div style={{ display: "flex", flexDirection: "column", marginTop: 32, fontFamily: "Unbounded", fontSize: 54, lineHeight: 1.12, letterSpacing: "-0.02em" }}>
            <div>{headline.lead}</div>
            <div style={{ color: color.accent }}>{headline.accent}</div>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <img
            src={`data:image/svg+xml;base64,${markSvg}`}
            width={200}
            height={200}
            alt=""
            style={{ borderRadius: 42, boxShadow: "0 12px 32px rgba(0,0,0,0.45)" }}
          />
          <img
            src={`data:image/png;base64,${wordmarkPng}`}
            width={245}
            height={80}
            alt=""
            style={{ marginTop: 28 }}
          />
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Unbounded", data: displayFont, weight: 800, style: "normal" },
        { name: "JetBrains Mono", data: monoFont, weight: 500, style: "normal" },
      ],
    },
  );
}
