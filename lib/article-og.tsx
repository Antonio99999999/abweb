import { ImageResponse } from "next/og";

export const ARTICLE_OG_SIZE = { width: 1200, height: 630 };

// Immagine di anteprima per i social degli articoli: stesso schema grafico usato dalle guide
// esistenti (eyebrow, titolo, sottotitolo, firma e un simbolo nel riquadro a destra).
export function articleOgImage({ eyebrow, title, subtitle, symbol, background = "linear-gradient(135deg,#fdba74,#f97316)" }: {
  eyebrow: string; title: string; subtitle: string; symbol: string; background?: string;
}) {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", background, color: "#1e1711", padding: 72, fontFamily: "Arial" }}>
      <div style={{ display: "flex", flexDirection: "column", width: "74%" }}>
        <div style={{ display: "flex", color: "#12233d", fontSize: 22, fontWeight: 800, letterSpacing: 3 }}>{eyebrow}</div>
        <div style={{ display: "flex", marginTop: 26, fontSize: 56, fontWeight: 800, lineHeight: 1.05, letterSpacing: -3, color: "#fff" }}>{title}</div>
        <div style={{ display: "flex", marginTop: 30, fontSize: 24, color: "#1e1711" }}>{subtitle}</div>
        <div style={{ display: "flex", marginTop: 42, fontSize: 19, fontWeight: 700, color: "#fff" }}>AB WEB AGENCY</div>
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 210, height: 210, marginLeft: "auto", borderRadius: 48, background: "#12233d", color: "#fff", fontSize: 90, fontWeight: 800 }}>{symbol}</div>
    </div>,
    ARTICLE_OG_SIZE
  );
}
