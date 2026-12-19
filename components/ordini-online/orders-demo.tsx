"use client";

import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { Odometer } from "@/components/ordini-online/odometer";

type DemoOrder = { id: number; items: string; total: number; mode: "Consegna" | "Ritiro"; requested: string; shifted?: { minutes: number; time: string } };

// Dati di pura simulazione: nessun ordine reale. Il totale della serata (168 €) è la somma
// esatta di questi importi, usata anche nel riepilogo finale.
const ORDERS: DemoOrder[] = [
  { id: 124, items: "2 Margherite + 1 Diavola", total: 24.5, mode: "Consegna", requested: "20:15" },
  { id: 125, items: "3 Capricciose + 2 Coca-Cola", total: 31, mode: "Consegna", requested: "20:30", shifted: { minutes: 10, time: "20:40" } },
  { id: 126, items: "1 Marinara + 1 Quattro formaggi", total: 18.5, mode: "Ritiro", requested: "20:35" },
  { id: 127, items: "4 Margherite + 2 Patatine", total: 42, mode: "Consegna", requested: "20:50" },
  { id: 128, items: "2 Bufaline + 1 Birra", total: 27, mode: "Ritiro", requested: "21:00" },
  { id: 129, items: "1 Calzone + 1 Diavola + 1 Acqua", total: 25, mode: "Consegna", requested: "21:15" },
];

const ARRIVAL_MS = 1500;
const ACCEPT_MS = 750;
const euro = (n: number) => n.toLocaleString("it-IT", { style: "currency", currency: "EUR" });

type Phase = "idle" | "running" | "done";

export function OrdersDemo() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [arrived, setArrived] = useState(0);
  const [accepted, setAccepted] = useState(0);
  const [dismissed, setDismissed] = useState<number[]>([]);
  const [expanded, setExpanded] = useState(false);
  const [summary, setSummary] = useState({ orders: "0", total: euro(0) });
  const [announcement, setAnnouncement] = useState("");
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const drag = useRef<{ id: number; startX: number; dx: number; el: HTMLElement } | null>(null);

  const clearTimers = () => { timers.current.forEach(clearTimeout); timers.current = []; };
  useEffect(() => clearTimers, []);

  function start() {
    clearTimers();
    setPhase("running"); setArrived(0); setAccepted(0); setDismissed([]); setExpanded(false);
    setSummary({ orders: "0", total: euro(0) });
    ORDERS.forEach((order, index) => {
      timers.current.push(setTimeout(() => {
        setArrived(index + 1);
        setAnnouncement(`Nuovo ordine numero ${order.id}: ${order.items}, ${euro(order.total)}.`);
      }, 400 + index * ARRIVAL_MS));
      timers.current.push(setTimeout(() => {
        setAccepted(index + 1);
        if (order.shifted) setAnnouncement(`Ordine ${order.id} accettato con ${order.shifted.minutes} minuti in più: il cliente vede l'orario aggiornato alle ${order.shifted.time}.`);
      }, 400 + index * ARRIVAL_MS + ACCEPT_MS));
    });
    const end = 400 + ORDERS.length * ARRIVAL_MS + 400;
    timers.current.push(setTimeout(() => {
      setPhase("done");
      setAnnouncement("Fine della simulazione. 6 ordini, 168 euro, commissioni pagate zero euro.");
      // Il riepilogo nasce a zero e poi sale: così il Number odometer ha qualcosa da far scorrere.
      timers.current.push(setTimeout(() => setSummary({ orders: String(ORDERS.length), total: euro(ORDERS.reduce((sum, o) => sum + o.total, 0)) }), 60));
    }, end));
  }

  const visible = ORDERS.slice(0, arrived).filter((order) => !dismissed.includes(order.id)).reverse().slice(0, 3);
  const featured = ORDERS.slice(0, accepted).filter((order) => order.shifted).slice(-1)[0] ?? null;

  /* UI: Toast stack — swipe laterale per chiudere una notifica (pointer events, gesto che
     segue il dito); sotto la soglia la notifica torna al suo posto con una molla. */
  function onPointerDown(event: ReactPointerEvent<HTMLLIElement>, id: number) {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    drag.current = { id, startX: event.clientX, dx: 0, el: event.currentTarget };
    event.currentTarget.setPointerCapture(event.pointerId);
  }
  function onPointerMove(event: ReactPointerEvent<HTMLLIElement>) {
    const current = drag.current;
    if (!current) return;
    current.dx = event.clientX - current.startX;
    current.el.classList.add("is-dragging");
    current.el.style.setProperty("--dx", `${current.dx}px`);
  }
  function onPointerUp() {
    const current = drag.current;
    drag.current = null;
    if (!current) return;
    current.el.classList.remove("is-dragging");
    if (Math.abs(current.dx) > 90) {
      current.el.style.setProperty("--dx", `${Math.sign(current.dx) * 420}px`);
      setTimeout(() => setDismissed((list) => [...list, current.id]), 180);
    } else {
      current.el.style.setProperty("--dx", "0px");
      // Un tocco senza trascinamento apre/chiude la pila (su mobile non c'è l'hover).
      if (Math.abs(current.dx) < 6) setExpanded((value) => !value);
    }
  }

  return (
    <div className="oo-demo">
      <div className="oo-device" role="group" aria-label="Anteprima dimostrativa del pannello ordini">
        <div className="oo-device-bar"><span>Pannello ordini</span><span className="oo-demo-badge">Anteprima dimostrativa</span></div>
        <div className="oo-device-screen">
          {phase === "idle" && <p className="oo-device-empty">Premi “Simula una serata” per vedere come arrivano gli ordini.</p>}
          {phase !== "idle" && (
            <ul className={`oo-stack${expanded ? " is-expanded" : ""}`} aria-label="Ordini in arrivo (simulazione)">
              {visible.map((order, position) => {
                const isAccepted = ORDERS.indexOf(order) < accepted;
                return (
                  <li
                    key={order.id}
                    className="oo-toast"
                    style={{ "--pos": position } as React.CSSProperties}
                    onPointerDown={(event) => onPointerDown(event, order.id)}
                    onPointerMove={onPointerMove}
                    onPointerUp={onPointerUp}
                    onPointerCancel={onPointerUp}
                  >
                    <div className="oo-toast-head"><b>Nuovo ordine #{order.id}</b><span>{euro(order.total)}</span></div>
                    <p>{order.items}</p>
                    <div className="oo-toast-foot">
                      <span>{order.mode} · {order.requested}</span>
                      {isAccepted
                        ? <span className="oo-chip-ok">{order.shifted ? `Accettato · +${order.shifted.minutes} min` : "✓ Comanda stampata"}</span>
                        : <span className="oo-chip-new">In attesa</span>}
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
          {phase === "done" && (
            <div className="oo-demo-summary">
              <span>Serata simulata</span>
              <strong><Odometer value={summary.orders} /> ordini · <Odometer value={summary.total} /></strong>
              <b>Commissioni pagate: 0 €</b>
            </div>
          )}
        </div>
      </div>

      <div className="oo-demo-side">
        <div className="oo-customer" aria-label="Cosa vede il cliente (simulazione)">
          <span className="oo-demo-badge">Vista del cliente</span>
          {featured ? (
            <>
              <b>Ordine #{featured.id} accettato</b>
              <p>Consegna prevista alle <strong>{featured.shifted?.time}</strong> <s>{featured.requested}</s></p>
              <ol className="oo-steps"><li className="done">Ricevuto</li><li className="done">Accettato</li><li>In consegna</li></ol>
            </>
          ) : <p>Qui il cliente vede lo stato del suo ordine, aggiornato in tempo reale quando la pizzeria lo accetta o sposta l&apos;orario.</p>}
        </div>
        <button type="button" className="button" onClick={start} disabled={phase === "running"}>
          {phase === "done" ? "↻ Rivedi la simulazione" : "▶ Simula una serata"}
        </button>
        <p className="oo-demo-hint">Su computer passa sopra alle notifiche per aprirle. Su telefono toccale per aprirle e trascinale di lato per chiuderle.</p>
      </div>
      <p className="sr-only" aria-live="polite">{announcement}</p>
    </div>
  );
}
