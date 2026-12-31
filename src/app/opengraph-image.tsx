import { ImageResponse } from "next/og";
import { resume } from "@/data/resume";

export const alt = `${resume.name}: ${resume.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#f7f6f2",
          color: "#16181d",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 32 }}>
          <div
            style={{
              display: "flex",
              width: 64,
              height: 64,
              borderRadius: 14,
              background: "#16181d",
              color: "#f7f6f2",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 700,
            }}
          >
            NR
          </div>
          {resume.name}
        </div>
        <div style={{ display: "flex", fontSize: 68, fontWeight: 600, lineHeight: 1.1, letterSpacing: -2 }}>
          {resume.hero.headline}
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#17694d" }}>
          Full Stack & AI Engineer · Open to roles & freelance projects
        </div>
      </div>
    ),
    size,
  );
}
