import { articleOgImage, ARTICLE_OG_SIZE } from "@/lib/article-og";

export const alt = "Stampante comande per ordini online: cosa serve in pizzeria";
export const size = ARTICLE_OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return articleOgImage({ eyebrow: "ORDINI ONLINE", title: "La stampante delle comande", subtitle: "Cosa serve perché gli ordini online arrivino in cucina", symbol: "#", background: "linear-gradient(135deg,#86efac,#173e33)" });
}
