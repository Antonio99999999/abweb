import { articleOgImage, ARTICLE_OG_SIZE } from "@/lib/article-og";

export const alt = "Clienti abituali: come farli ordinare dal sito della pizzeria";
export const size = ARTICLE_OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return articleOgImage({ eyebrow: "ORDINI ONLINE", title: "Clienti abituali, ordini dal tuo sito", subtitle: "Dove intercettarli e come rendere l’ordine diretto più comodo", symbol: "+1", background: "linear-gradient(135deg,#93c5fd,#12233d)" });
}
