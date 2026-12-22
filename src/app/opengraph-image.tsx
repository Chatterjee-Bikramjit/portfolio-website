import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name} — ${site.designation}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#222831", color: "#EEEEEE", padding: 80, position: "relative" }}>
        <div style={{ position: "absolute", right: -120, top: -120, width: 520, height: 520, borderRadius: 9999, background: "#00ADB5", opacity: 0.9, display: "flex" }} />
        <div style={{ position: "absolute", right: 140, bottom: 90, width: 120, height: 120, borderRadius: 28, border: "10px solid #393E46", display: "flex" }} />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", maxWidth: 820 }}>
          <div style={{ display: "flex", fontSize: 30, color: "#3FD0D7", letterSpacing: 4, textTransform: "uppercase" }}>Portfolio</div>
          <div style={{ display: "flex", fontSize: 84, fontWeight: 700, marginTop: 16, color: "#FFFFFF" }}>{site.name}</div>
          <div style={{ display: "flex", fontSize: 36, marginTop: 18 }}>{site.designation}</div>
          <div style={{ display: "flex", fontSize: 30, marginTop: 36, color: "#C3C8CF" }}>Designing Experiences. Building Brands. Creating Impact.</div>
        </div>
      </div>
    ),
    size,
  );
}
