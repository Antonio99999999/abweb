// Dati e calcoli del servizio di ricezione ordini online (landing /ordini-online-pizzerie).
// Fonte unica: la pagina (testo statico, JSON-LD, esempio già calcolato) e il calcolatore
// interattivo leggono gli stessi numeri, così testo e risultati non possono divergere.
// Condizioni confermate da Antonio Pio Brattoli il 2026-12-19. Il costo degli interventi dopo
// l'assistenza inclusa NON va mostrato in pagina (resta nella documentazione commerciale).

export const ORDINI_ONLINE = {
  path: "/ordini-online-pizzerie",
  datePublished: "2026-12-19",
  dateModified: "2026-12-19",
  purchasePrice: 2500,
  monthlyPrice: 119,
  buyoutMonths: 24,
  purchaseSupportMonths: 6,
  deliveryWeeks: "2–3",
  whatsappNumber: "393801881262",
} as const;

export type SavingsInput = {
  ordersPerNight: number;
  averageTicket: number;
  openDays: number;
  commissionPct: number;
  shiftedPct: number;
};

export const DEFAULT_INPUT: SavingsInput = { ordersPerNight: 15, averageTicket: 30, openDays: 26, commissionPct: 15, shiftedPct: 40 };

export function calculateSavings(input: SavingsInput) {
  const monthlyRevenue = input.ordersPerNight * input.averageTicket * input.openDays;
  const monthlyCommissions = monthlyRevenue * (input.commissionPct / 100);
  const monthlySavings = monthlyCommissions * (input.shiftedPct / 100);
  return {
    monthlyRevenue,
    monthlyCommissions,
    yearlyCommissions: monthlyCommissions * 12,
    monthlySavings,
    yearlySavings: monthlySavings * 12,
    // Con il noleggio il canone si paga comunque: il risparmio netto può essere negativo per
    // locali con pochi ordini, e va mostrato com'è, senza arrotondarlo a zero.
    monthlyNetWithRental: monthlySavings - ORDINI_ONLINE.monthlyPrice,
    paybackMonths: monthlySavings > 0 ? ORDINI_ONLINE.purchasePrice / monthlySavings : null,
  };
}

// Formato manuale e non Intl: in it-IT Intl non separa le migliaia nei numeri a 4 cifre
// ("1755" ma "11.700"), e in una pagina di numeri l'incoerenza si nota. Così è sempre "1.755 €".
export const formatNumber = (value: number) => String(Math.round(value)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
// Spazio non separabile tra cifra ed euro: il simbolo non va mai a capo da solo
export const formatEuro = (value: number) => `${formatNumber(value)}\u00A0€`;
