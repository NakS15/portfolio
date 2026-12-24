import { ImageResponse } from "next/og";
import { site } from "@/lib/site.config";

export const alt = `${site.name}, ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#11100d",
          color: "#ede8dc",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, color: "#a8a293", letterSpacing: 3 }}>
          <span>NAGPUR, INDIA</span>
          <span style={{ display: "flex", alignItems: "center", gap: 12, color: "#ede8dc" }}>
            <span style={{ width: 12, height: 12, borderRadius: 6, background: "#f26b38" }} />
            {site.availability.toUpperCase()}
          </span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 112, fontWeight: 700, letterSpacing: -5, lineHeight: 1 }}>{site.name}</div>
          <div style={{ fontSize: 40, marginTop: 28, maxWidth: 940, lineHeight: 1.2 }}>{site.headline}</div>
        </div>
        <div style={{ display: "flex", borderTop: "2px solid #ede8dc", paddingTop: 24, gap: 64 }}>
          {site.proof.map((p) => (
            <div key={p.label} style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: 52, fontWeight: 700, letterSpacing: -2 }}>{p.value}</span>
              <span style={{ fontSize: 18, color: "#a8a293", letterSpacing: 2 }}>{p.source.toUpperCase()}</span>
            </div>
          ))}
        </div>
      </div>
    ),
    size
  );
}
