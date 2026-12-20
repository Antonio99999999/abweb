import { articleOgImage, ARTICLE_OG_SIZE } from "@/lib/article-og";

export const alt = "Tavolate con menù fisso: il tempo perso al telefono";
export const size = ARTICLE_OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return articleOgImage({ eyebrow: "GESTIONE PRENOTAZIONI", title: "Tavolate con menù fisso", subtitle: "Quanto tempo costano al telefono, una chiamata alla volta", symbol: "40'" });
}
