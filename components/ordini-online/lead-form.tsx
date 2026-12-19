"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";

const PLANS = ["Acquisto", "Noleggio", "Non so ancora"] as const;
type Plan = (typeof PLANS)[number];
type Status = "idle" | "sending" | "sent" | "error";

const FALLBACK_ERROR = "Invio non riuscito. Riprova tra poco o scrivici su WhatsApp.";

export function LeadForm() {
  const [plan, setPlan] = useState<Plan>("Noleggio");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [startedAt] = useState(() => Date.now());

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    setError("");
    const data = new FormData(event.currentTarget);
    try {
      const response = await fetch("/api/ordini-online", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"), restaurant: data.get("restaurant"), phone: data.get("phone"), email: data.get("email"),
          ordersPerNight: data.get("ordersPerNight"), note: data.get("note"), plan,
          consent: data.get("consent") === "on", marketing: data.get("marketing") === "on",
          website: data.get("website"), startedAt,
        }),
      });
      const result = (await response.json().catch(() => null)) as { error?: string } | null;
      if (!response.ok) throw new Error(result?.error || FALLBACK_ERROR);
      setStatus("sent");
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : FALLBACK_ERROR);
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="oo-form-success" role="status">
        <span className="success-check" aria-hidden>✓</span>
        <h3>Richiesta inviata</h3>
        <p>Grazie! Ti ricontattiamo entro un giorno lavorativo per fissare la demo. Se preferisci, scrivici subito su WhatsApp.</p>
      </div>
    );
  }

  const planIndex = PLANS.indexOf(plan);

  return (
    <form className="oo-form" onSubmit={submit} noValidate={false}>
      {/* UI: Tap pill glide — la pillola scivola sotto l'opzione scelta. Sono radio nativi:
          frecce da tastiera, focus e lettura da screen reader funzionano senza JS extra. */}
      <fieldset className="oo-pill">
        <legend>Quale formula ti interessa?</legend>
        <div className="oo-pill-track" style={{ "--i": planIndex, "--n": PLANS.length } as React.CSSProperties}>
        <span className="oo-pill-thumb" aria-hidden />
        {PLANS.map((option) => (
          <label key={option} className={option === plan ? "is-active" : undefined}>
            <input type="radio" name="plan" value={option} checked={option === plan} onChange={() => setPlan(option)} />
            {option}
          </label>
        ))}
        </div>
      </fieldset>

      <div className="form-grid">
        <label>Nome e cognome<input name="name" autoComplete="name" required maxLength={100} /></label>
        <label>Nome del locale<input name="restaurant" autoComplete="organization" required maxLength={120} /></label>
        <label>Telefono<input name="phone" type="tel" autoComplete="tel" required maxLength={30} /></label>
        <label>Email<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
        <label className="full">Ordini da asporto/consegna a sera, più o meno (facoltativo)<input name="ordersPerNight" inputMode="numeric" maxLength={20} /></label>
        <label className="full">Messaggio (facoltativo)<textarea name="note" rows={3} maxLength={1500} /></label>
      </div>
      <input className="oo-honeypot" name="website" tabIndex={-1} autoComplete="off" aria-hidden />

      <label className="consent"><input type="checkbox" name="consent" required /> <span>Ho letto l&apos;<Link className="text-link" href="/privacy">informativa privacy</Link> e acconsento al trattamento dei dati per essere ricontattato.</span></label>
      <label className="consent"><input type="checkbox" name="marketing" /> <span>Facoltativo: voglio ricevere occasionalmente novità e consigli di AB Web Agency.</span></label>

      {/* UI: Button to progress — il pulsante diventa una barra di avanzamento durante l'invio;
          a invio riuscito lascia il posto al messaggio ✓, in caso di errore torna pulsante. */}
      <button className={`button progress-button oo-submit${status === "sending" ? " is-sending" : ""}`} type="submit" disabled={status === "sending"} aria-busy={status === "sending"}>
        <span className="progress-button-label">{status === "sending" ? "Invio in corso…" : "Richiedi una demo"}</span>
        <span className="progress-button-bar" aria-hidden />
      </button>
      {status === "error" && <p className="form-error" role="alert">{error}</p>}
    </form>
  );
}
