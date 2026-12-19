"use client";

/* UI: Number odometer — ogni cifra è una colonna 0–9 che scorre in verticale (solo transform),
   come un contachilometri. Il testo reale resta leggibile dagli screen reader tramite
   .sr-only; le colonne sono decorative (aria-hidden). Con prefers-reduced-motion la
   transizione è disattivata in CSS e il numero cambia di colpo. */
const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

export function Odometer({ value, className }: { value: string; className?: string }) {
  return (
    <span className={`odometer${className ? ` ${className}` : ""}`}>
      <span className="sr-only">{value}</span>
      <span className="odometer-track" aria-hidden>
        {Array.from(value).map((char, index) => {
          const digit = DIGITS.indexOf(char);
          // La chiave conta dalla fine: quando il numero guadagna una cifra (999 → 1.000) le
          // colonne delle unità restano le stesse e scorrono, invece di essere ricreate.
          const key = value.length - index;
          if (digit === -1) return <span key={`c${key}`} className="odometer-char">{char}</span>;
          return (
            <span key={`d${key}`} className="odometer-digit">
              <span className="odometer-strip" style={{ transform: `translateY(-${digit * 10}%)` }}>
                {DIGITS.map((d) => <span key={d}>{d}</span>)}
              </span>
            </span>
          );
        })}
      </span>
    </span>
  );
}
