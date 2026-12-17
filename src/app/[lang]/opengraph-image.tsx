import { ImageResponse } from "next/og";
import { isLocale } from "@/content/types";
import { ui } from "@/content/ui";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Faruk Gürbüz — Water Resources Engineer";

export default async function OpengraphImage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const role = ui[isLocale(lang) ? lang : "en"].role;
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
          background: "#000",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 30, color: "#86868b" }}>{role}</div>
        <div style={{ marginTop: 12, fontSize: 112, fontWeight: 700, letterSpacing: "-0.04em", color: "#f5f5f7" }}>
          Faruk Gürbüz
        </div>
      </div>
    ),
    { ...size }
  );
}
