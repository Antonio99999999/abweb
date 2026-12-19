"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Odometer } from "@/components/ordini-online/odometer";
import { calculateSavings, DEFAULT_INPUT, formatEuro, ORDINI_ONLINE, type SavingsInput } from "@/lib/ordini-online";

type Field = { key: keyof SavingsInput; label: string; min: number; max: number; step: number; unit: (v: number) => string };

const FIELDS: Field[] = [
  { key: "ordersPerNight", label: "Ordini a sera", min: 1, max: 80, step: 1, unit: (v) => `${v} ordini` },
  { key: "averageTicket", label: "Scontrino medio", min: 10, max: 80, step: 1, unit: (v) => `${v} €` },
  { key: "openDays", label: "Giorni di apertura al mese", min: 8, max: 31, step: 1, unit: (v) => `${v} giorni` },
  { key: "commissionPct", label: "Commissione della piattaforma", min: 10, max: 35, step: 1, unit: (v) => `${v}%` },
  { key: "shiftedPct", label: "Ordini spostati sul tuo sito", min: 10, max: 100, step: 5, unit: (v) => `${v}%` },
];

export function SavingsCalculator() {
  const [input, setInput] = useState<SavingsInput>(DEFAULT_INPUT);
  const result = useMemo(() => calculateSavings(input), [input]);
  const [announcement, setAnnouncement] = useState("");

  // Annuncio per screen reader con un piccolo ritardo: trascinando un cursore il valore cambia
  // decine di volte al secondo, e leggerli tutti renderebbe il calcolatore inutilizzabile.
  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) { firstRender.current = false; return; }
    const timer = setTimeout(() => setAnnouncement(`Commissioni ${formatEuro(result.monthlyCommissions)} al mese. Risparmio stimato ${formatEuro(result.monthlySavings)} al mese.`), 700);
    return () => clearTimeout(timer);
  }, [result]);

  const payback = result.paybackMonths === null ? "—" : result.paybackMonths < 1 ? "meno di 1" : result.paybackMonths.toLocaleString("it-IT", { maximumFractionDigits: 1 });
  const whatsappText = [
    "Ciao, ho fatto il calcolo sul vostro sito:",
    `${input.ordersPerNight} ordini a sera, scontrino medio ${input.averageTicket} €, ${input.openDays} giorni al mese, commissione ${input.commissionPct}%.`,
    `Commissioni stimate: ${formatEuro(result.monthlyCommissions)} al mese.`,
    `Spostando il ${input.shiftedPct}% degli ordini sul mio sito risparmierei circa ${formatEuro(result.monthlySavings)} al mese.`,
    "Vorrei saperne di più.",
  ].join("\n");
  const whatsappHref = `https://wa.me/${ORDINI_ONLINE.whatsappNumber}?text=${encodeURIComponent(whatsappText)}`;

  return (
    <div className="oo-calc">
      <form className="oo-calc-inputs" onSubmit={(event) => event.preventDefault()} aria-label="Dati del tuo locale">
        {FIELDS.map((field) => {
          const value = input[field.key];
          const id = `oo-${field.key}`;
          return (
            <div className="oo-range" key={field.key}>
              <label htmlFor={id}>{field.label}<output htmlFor={id}>{field.unit(value)}</output></label>
              <input
                id={id}
                type="range"
                min={field.min}
                max={field.max}
                step={field.step}
                value={value}
                aria-valuetext={field.unit(value)}
                style={{ "--fill": `${((value - field.min) / (field.max - field.min)) * 100}%` } as React.CSSProperties}
                onChange={(event) => setInput((current) => ({ ...current, [field.key]: Number(event.target.value) }))}
              />
            </div>
          );
        })}
        <button type="button" className="oo-reset" onClick={() => setInput(DEFAULT_INPUT)}>Ripristina i valori di esempio</button>
      </form>

      <div className="oo-calc-results">
        <p className="sr-only" aria-live="polite">{announcement}</p>
        <div className="oo-result">
          <span>Commissioni che paghi oggi</span>
          <strong className="oo-negative"><Odometer value={formatEuro(result.monthlyCommissions)} /><small> al mese</small></strong>
          <em>{formatEuro(result.yearlyCommissions)} all&apos;anno</em>
        </div>
        <div className="oo-result oo-result-main">
          <span>Risparmio stimato con il tuo sito</span>
          <strong className="oo-positive"><Odometer value={formatEuro(result.monthlySavings)} /><small> al mese</small></strong>
          <em>{formatEuro(result.yearlySavings)} all&apos;anno, sul {input.shiftedPct}% degli ordini</em>
        </div>
        <dl className="oo-result-compare">
          <div><dt>Acquisto ({formatEuro(ORDINI_ONLINE.purchasePrice)})</dt><dd>ripagato in <b>{payback}</b> {payback === "—" ? "" : "mesi"}</dd></div>
          <div><dt>Noleggio ({ORDINI_ONLINE.monthlyPrice} €/mese)</dt><dd>{result.monthlyNetWithRental >= 0 ? <>ti restano <b>{formatEuro(result.monthlyNetWithRental)}</b> al mese</> : <>il canone supera il risparmio di <b>{formatEuro(-result.monthlyNetWithRental)}</b> al mese</>}</dd></div>
        </dl>
        <a className="button oo-whatsapp" href={whatsappHref} target="_blank" rel="noreferrer">Ricevi questo calcolo su WhatsApp <span aria-hidden>↗</span></a>
        <p className="oo-note">Stima indicativa basata sui dati inseriti. Non include eventuali costi di pagamento elettronico, che esistono con qualsiasi canale.</p>
      </div>
    </div>
  );
}
