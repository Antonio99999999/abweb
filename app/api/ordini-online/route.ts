import { NextResponse } from "next/server";
import { cleanText, GENERIC_SEND_ERROR, isValidEmail, isValidPhone } from "@/lib/lead-validation";

// Richieste demo della landing /ordini-online-pizzerie. Stesso webhook Apps Script e stessa
// forma dei dati di /api/quote (nessun campo "kind"), così la richiesta finisce nello stesso
// foglio dei preventivi con le colonne già esistenti: il servizio è indicato in "services".
const PLANS = new Set(["Acquisto", "Noleggio", "Non so ancora"]);

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Richiesta non valida" }, { status: 400 });
  }
  if (cleanText(body.website, 200) || (typeof body.startedAt === "number" && Date.now() - body.startedAt < 1000)) {
    return NextResponse.json({ ok: true });
  }

  const name = cleanText(body.name, 100);
  const restaurant = cleanText(body.restaurant, 120);
  const phone = cleanText(body.phone, 30);
  const email = cleanText(body.email, 254);
  const ordersPerNight = cleanText(body.ordersPerNight, 20);
  const note = cleanText(body.note, 1500);
  const plan = typeof body.plan === "string" && PLANS.has(body.plan) ? body.plan : "Non so ancora";
  if (!name || !restaurant || !isValidEmail(email) || !isValidPhone(phone) || body.consent !== true) {
    return NextResponse.json({ error: "Controlla i dati inseriti e riprova." }, { status: 400 });
  }

  const summary = [
    `Formula: ${plan}`,
    ordersPerNight ? `Ordini a sera: ${ordersPerNight}` : "",
    `Consenso marketing: ${body.marketing === true ? "sì" : "no"}`,
    note ? `Messaggio: ${note}` : "",
  ].filter(Boolean).join(" · ");

  const payload = {
    name, email, phone, company: restaurant, note: summary,
    services: ["Ricezione ordini online (richiesta demo)"], pages: "", texts: "", logo: "", extras: [], module: "",
    seo: "", social: "", socialPlan: "", sedia: "", ai: "", duration: plan,
    estimate: "", minimum: "", maximum: "", monthly: "", monthlySavings: "", firstYearSavings: "", tier: "",
    source: "www.abagenziaweb.it/ordini-online-pizzerie", receivedAt: new Date().toISOString(),
  };

  const endpoint = process.env.APPS_SCRIPT_WEBHOOK_URL;
  const secret = process.env.APPS_SCRIPT_SECRET;
  if (!endpoint || !secret) {
    console.error("Apps Script lead delivery is not configured");
    return NextResponse.json({ error: GENERIC_SEND_ERROR }, { status: 503 });
  }
  try {
    const url = new URL(endpoint);
    url.searchParams.set("key", secret);
    const response = await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload) });
    const responseBody = await response.text();
    const result = JSON.parse(responseBody || "null") as { ok?: boolean } | null;
    if (!response.ok || !result?.ok) throw new Error(`Apps Script returned ${response.status}: ${responseBody.slice(0, 300)}`);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Google Sheets ordini-online lead delivery failed", error);
    return NextResponse.json({ error: GENERIC_SEND_ERROR }, { status: 502 });
  }
}
