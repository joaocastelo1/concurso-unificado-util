import { ImageResponse } from "next/og";
import { totalQuestions, totalShortcuts } from "@/data";

export const alt = `Concurso TI PI — atalhos, flashcards, ${totalQuestions} questões e orações para o concurso do Piauí`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0f1d3a",
          padding: "56px 64px",
          position: "relative",
          fontFamily: "sans-serif",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 620,
            height: 620,
            borderRadius: 999,
            background: "rgba(49,87,213,0.35)",
            filter: "blur(80px)",
            right: -160,
            top: -200,
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 460,
            height: 460,
            borderRadius: 999,
            background: "rgba(216,180,106,0.16)",
            filter: "blur(70px)",
            left: 220,
            bottom: -260,
            display: "flex",
          }}
        />

        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 80,
              height: 80,
              borderRadius: 22,
              background: "linear-gradient(135deg, #233b9b, #0f1d3a)",
              border: "1px solid rgba(216,180,106,0.55)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#f3d99a",
              fontSize: 34,
              fontWeight: 800,
              letterSpacing: -2,
            }}
          >
            TI
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                color: "#ffffff",
                fontSize: 28,
                fontWeight: 800,
                display: "flex",
                gap: 8,
              }}
            >
              Concurso TI <span style={{ color: "#9daeff" }}>PI</span>
            </div>
            <div
              style={{
                color: "#94a3b8",
                fontSize: 15,
                letterSpacing: 3,
                marginTop: 6,
                textTransform: "uppercase",
              }}
            >
              COPESE • Técnico em Informática
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              color: "#f3d99a",
              fontSize: 18,
              fontWeight: 700,
              letterSpacing: 4,
              textTransform: "uppercase",
              marginBottom: 18,
              display: "flex",
            }}
          >
            Concurso Unificado do Piauí
          </div>
          <div
            style={{
              color: "#ffffff",
              fontSize: 64,
              fontWeight: 900,
              lineHeight: 1.08,
              letterSpacing: -2,
              display: "flex",
              flexDirection: "column",
              maxWidth: 960,
            }}
          >
            <span>Atalhos, questões e fé</span>
            <span style={{ color: "#9daeff" }}>para a sua aprovação.</span>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {[
            `${totalShortcuts} atalhos`,
            "Flashcards",
            `${totalQuestions} questões`,
            "Simulados",
            "Orações",
          ].map((item) => (
            <div
              key={item}
              style={{
                display: "flex",
                border: "1px solid rgba(255,255,255,0.18)",
                background: "rgba(255,255,255,0.08)",
                borderRadius: 999,
                padding: "10px 20px",
                color: "#e2e8f0",
                fontSize: 18,
                fontWeight: 600,
              }}
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
