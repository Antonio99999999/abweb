import { articleOgImage, ARTICLE_OG_SIZE } from "@/lib/article-og";

export const alt = "QR sul cartone della pizza: come usarlo per gli ordini diretti";
export const size = ARTICLE_OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return articleOgImage({ eyebrow: "ORDINI ONLINE", title: "Il QR sul cartone della pizza", subtitle: "Dove deve portare, come stamparlo e come misurarlo", symbol: "QR", background: "linear-gradient(135deg,#d9f99d,#84cc16)" });
}
