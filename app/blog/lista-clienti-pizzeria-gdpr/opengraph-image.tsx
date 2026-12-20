import { articleOgImage, ARTICLE_OG_SIZE } from "@/lib/article-og";

export const alt = "Lista clienti e promozioni: cosa può fare una pizzeria con il GDPR";
export const size = ARTICLE_OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return articleOgImage({ eyebrow: "ORDINI ONLINE", title: "Lista clienti e promozioni", subtitle: "Consenso, soft spam e WhatsApp: cosa si può fare", symbol: "@", background: "linear-gradient(135deg,#93c5fd,#12233d)" });
}
