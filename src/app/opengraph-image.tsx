import { ImageResponse } from "next/og";

export const alt = "GuanacoPet AI: cuadros de tu mascota hechos con IA en El Salvador";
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
          background: "#1B365D",
          padding: 40,
        }}
      >
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            background: "#FAF8F5",
            color: "#18181B",
            border: "6px solid #C9A45C",
            textAlign: "center",
            padding: 60,
          }}
        >
          <div style={{ fontSize: 34, color: "#A4553A", letterSpacing: 4 }}>EL SALVADOR</div>
          <div style={{ fontSize: 96, marginTop: 16 }}>GuanacoPet AI</div>
          <div style={{ fontSize: 40, marginTop: 24, color: "#1B365D" }}>
            Tu chucho o mishi, convertido en obra de arte
          </div>
          <div style={{ fontSize: 30, marginTop: 20 }}>Transformación gratis · Cuadros a domicilio</div>
        </div>
      </div>
    ),
    size,
  );
}
