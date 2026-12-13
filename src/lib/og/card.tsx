import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { SITE_HOST, SITE_NAME } from "@/lib/site";
import { OG_SIZE } from "./metadata";

const PAPER = "#f4f1ea";
const INK = "#161616";
const INK_2 = "#3d3a34";
const SIGNAL = "#ffd100";

const font = (file: string) => readFile(join(process.cwd(), "assets/fonts", file));

/** Long titles step down so they stay within three lines. */
function titleSize(title: string): number {
  if (title.length <= 28) return 104;
  if (title.length <= 60) return 80;
  return 62;
}

/** The share card: a paper sheet with a ruled header, the title and a title block. */
export async function renderCard({ label, title }: { label: string; title: string }) {
  const [serif, mono] = await Promise.all([
    font("Newsreader-Regular.ttf"),
    font("IBMPlexMono-Medium.ttf"),
  ]);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 56,
        background: PAPER,
        color: INK,
        fontFamily: "Plex Mono",
        fontSize: 26,
        textTransform: "uppercase",
        letterSpacing: 2,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 20,
          paddingBottom: 24,
          borderBottom: `3px solid ${INK}`,
        }}
      >
        <div style={{ width: 22, height: 22, background: SIGNAL, border: `3px solid ${INK}` }} />
        <div style={{ display: "flex" }}>{label}</div>
      </div>
      <div
        style={{
          display: "flex",
          fontFamily: "Newsreader",
          fontSize: titleSize(title),
          lineHeight: 1.1,
          letterSpacing: -1,
          textTransform: "none",
        }}
      >
        {title}
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          paddingTop: 24,
          borderTop: `3px solid ${INK}`,
          color: INK_2,
        }}
      >
        <div style={{ display: "flex" }}>{title === SITE_NAME ? "" : SITE_NAME}</div>
        <div style={{ display: "flex", textTransform: "none" }}>{SITE_HOST}</div>
      </div>
    </div>,
    {
      ...OG_SIZE,
      fonts: [
        { name: "Newsreader", data: serif, weight: 400, style: "normal" },
        { name: "Plex Mono", data: mono, weight: 500, style: "normal" },
      ],
    },
  );
}
