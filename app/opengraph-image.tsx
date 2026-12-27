import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name}, ${site.calling} and ${site.role} of ${site.company}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const photo = await readFile(join(process.cwd(), "assets/portrait-og.jpg"), "base64");
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#130e0a", color: "#fff" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`data:image/jpeg;base64,${photo}`} alt="" width={630} height={630} style={{ position: "absolute", right: 0, top: 0 }} />
        <div style={{ position: "absolute", left: 570, top: 0, width: 220, height: 630, display: "flex", background: "linear-gradient(to right, #130e0a, rgba(19,14,10,0))" }} />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: 620, paddingLeft: 64 }}>
          <div style={{ fontSize: 72, lineHeight: 1.02, letterSpacing: -2, display: "flex" }}>{site.name}</div>
          <div style={{ fontSize: 30, marginTop: 28, color: "#e3ab78", display: "flex" }}>{site.calling} · {site.role}, iDealz Lanka</div>
        </div>
      </div>
    ),
    size,
  );
}
