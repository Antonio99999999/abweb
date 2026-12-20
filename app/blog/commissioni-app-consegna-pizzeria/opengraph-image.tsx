import { articleOgImage, ARTICLE_OG_SIZE } from "@/lib/article-og";

export const alt = "Commissioni Glovo e app di consegna: quanto costano a una pizzeria";
export const size = ARTICLE_OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return articleOgImage({ eyebrow: "ORDINI ONLINE", title: "Commissioni delle app di consegna", subtitle: "Quanto pesano davvero sul margine di una pizzeria", symbol: "%" });
}
