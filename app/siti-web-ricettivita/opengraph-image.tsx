import { createOgImage, ogImageSize, ogImageContentType } from "@/lib/og-image";

export const alt = "Siti web per case vacanza, B&B e strutture ricettive | AB Web Agency";
export const size = ogImageSize;
export const contentType = ogImageContentType;

export default function Image() {
  return createOgImage({
    eyebrow: "SITI WEB PER L'ACCOGLIENZA",
    title: "Case vacanza, B&B e strutture ricettive",
    subtitle: "Calendario · Richieste dirette · Gestionale su misura",
    theme: "agency",
  });
}
