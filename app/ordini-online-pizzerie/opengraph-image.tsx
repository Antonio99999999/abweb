import { createOgImage, ogImageSize, ogImageContentType } from "@/lib/og-image";

export const alt = "Ordini online per pizzerie senza commissioni | AB Web Agency";
export const size = ogImageSize;
export const contentType = ogImageContentType;

export default function Image() {
  return createOgImage({
    eyebrow: "ORDINI ONLINE PER PIZZERIE",
    title: "Ordini dal tuo sito, senza commissioni",
    subtitle: "Menù online · Comanda stampata in automatico · Clienti tuoi",
    theme: "agency",
  });
}
