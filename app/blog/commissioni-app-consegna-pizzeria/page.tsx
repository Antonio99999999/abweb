import Link from "next/link";
import { BlogArticle } from "@/components/blog-article";
import { articleMetadata } from "@/lib/blog-metadata";
import { faqPageSchema } from "@/lib/schema";
import { calculateSavings, formatEuro, ORDINI_ONLINE } from "@/lib/ordini-online";
import "../blog.css";

const slug = "commissioni-app-consegna-pizzeria";
const title = "Commissioni Glovo e app di consegna per pizzerie";
export const metadata = articleMetadata({
  slug,
  title,
  published: "2026-12-19",
  description: "Quanto trattengono Glovo e le altre app di consegna su ogni ordine, come calcolare il peso sul margine della pizzeria e quando conviene un sistema di ordini tuo.",
  ogDescription: "Commissioni delle piattaforme di consegna: il calcolo su una serata, su un anno e sul margine.",
});

// Esempio di riferimento: 15 ordini a sera da 30 € per 26 giorni al mese
const base = { ordersPerNight: 15, averageTicket: 30, openDays: 26, shiftedPct: 40 };
const at15 = calculateSavings({ ...base, commissionPct: 15 });
const at30 = calculateSavings({ ...base, commissionPct: 30 });

const faqItems = [
  { question: "Quanto prende Glovo su un ordine?", answer: "Il listino pubblico di Glovo per l’Italia indica il 30% del subtotale dell’ordine quando consegnano i suoi rider e il 15% per gli ordini da asporto, con la precisazione che i costi possono variare in base alla città. Il dato che conta è quello scritto nel tuo contratto e nelle tue fatture." },
  { question: "Just Eat e Deliveroo quanto costano?", answer: "Non pubblicano un listino unico per l’Italia: la percentuale dipende dal contratto, dalla città e da chi fa la consegna. Il modo corretto per saperlo è leggere il contratto o l’ultima fattura delle commissioni, non affidarsi alle cifre che circolano online." },
  { question: "La commissione si paga sul totale o sul guadagno?", answer: "Sull’importo dell’ordine, non sul margine. Per questo pesa molto più di quanto sembri: il 30% di uno scontrino può valere più della metà di quello che resta al locale dopo ingredienti, confezioni e personale." },
  { question: "Conviene uscire dalle app di consegna?", answer: "Di solito no, almeno non del tutto. Le app portano clienti nuovi e, se serve, i fattorini. Conviene invece spostare sul proprio sito i clienti che ordinano già con regolarità: su quegli ordini la commissione non paga più nessuna visibilità." },
] as const;

export default function CommissioniAppConsegnaArticle() {
  return (
    <>
      <BlogArticle
        currentSlug={slug}
        category="Ordini online"
        title={title}
        intro="Le app di consegna trattengono una percentuale su ogni ordine: Glovo pubblica il 30% del subtotale con consegna dei suoi rider e il 15% per l’asporto. La commissione si calcola sul totale, ma si paga con il margine: su una pizzeria con 15 ordini a sera vale migliaia di euro al mese. Conviene tenere le app per i clienti nuovi e portare quelli abituali su un sistema di ordini tuo."
        date="19 dicembre 2026"
        readingTime="11 minuti"
        summary={[
          "Glovo pubblica per l’Italia il 30% del subtotale con la consegna dei suoi rider e il 15% per l’asporto; le altre app applicano percentuali da contratto.",
          `Con 15 ordini a sera da 30 €, al 15% sono circa ${formatEuro(at15.monthlyCommissions)} al mese; al 30% circa ${formatEuro(at30.monthlyCommissions)}.`,
          "La percentuale è sul totale, ma si paga con il margine: può portarsi via più della metà di quello che resta su un ordine.",
          "Le app hanno senso per trovare clienti nuovi; sui clienti abituali la commissione non compra più nulla.",
        ]}
        sections={[
          { id: "come-funziona", title: "Come funziona la commissione", content: <>
            <p>Quando un cliente ordina da un’app di consegna, la piattaforma incassa il pagamento, trattiene una percentuale e gira il resto al locale. La percentuale si applica al <strong>subtotale dell’ordine</strong>, cioè al valore di pizze e bevande, non al guadagno del locale.</p>
            <p>Quasi tutte le piattaforme lavorano con due modelli, e la differenza di prezzo è grande:</p>
            <ul className="editorial-checklist">
              <li><strong>Consegna della piattaforma:</strong> l’ordine lo porta un rider dell’app. È il modello più caro, perché nella commissione c’è anche la logistica.</li>
              <li><strong>Consegna del locale o asporto:</strong> l’app porta solo l’ordine; la consegna la fai tu o il cliente passa a ritirare. La percentuale è più bassa.</li>
            </ul>
            <p>Alla commissione base possono aggiungersi altre voci: promozioni e sconti finanziati dal locale, posizionamenti sponsorizzati nell’app, eventuali costi di attivazione o per i pagamenti. Sono spesso facoltative, ma vanno sommate quando si fa il conto.</p>
          </> },
          { id: "quanto-si-paga", title: "Quanto si paga: i dati pubblici", content: <>
            <p>Delle tre piattaforme più diffuse in Italia, Glovo è quella che pubblica un listino per i partner. Secondo la pagina ufficiale dei prezzi:</p>
            <div className="editorial-table-wrap" tabIndex={0} role="region" aria-label="Commissioni pubblicate da Glovo per l’Italia">
              <table>
                <caption>Fonte: pagina prezzi per i partner di Glovo Italia, consultata il 19 dicembre 2026. I costi possono variare in base alla città.</caption>
                <thead><tr><th scope="col">Modello</th><th scope="col">Commissione sul subtotale</th></tr></thead>
                <tbody>
                  <tr><th scope="row">Consegna con i rider Glovo</th><td>30%</td></tr>
                  <tr><th scope="row">Asporto (il cliente ritira)</th><td>15%</td></tr>
                </tbody>
              </table>
            </div>
            <p>Just Eat e Deliveroo non pubblicano un listino unico: la percentuale viene definita nel contratto e cambia con la città, il tipo di consegna e le condizioni negoziate. Online circolano molte cifre, spesso copiate da un sito all’altro e non aggiornate.</p>
            <div className="editorial-callout"><strong>Il dato giusto è nella tua fattura.</strong> Prendi l’ultima fattura delle commissioni di ogni app e dividi l’importo delle commissioni per il valore degli ordini del periodo: quella è la tua percentuale reale, comprese le voci extra.</div>
          </> },
          { id: "il-conto", title: "Il conto su un mese e su un anno", content: <>
            <p>Prendiamo una pizzeria con <strong>15 ordini a sera</strong>, uno scontrino medio di <strong>30 €</strong> e <strong>26 sere</strong> di apertura al mese. Gli ordini valgono {formatEuro(at15.monthlyRevenue)} al mese. Ecco quanto resta alle piattaforme con le due percentuali pubblicate da Glovo:</p>
            <div className="editorial-table-wrap" tabIndex={0} role="region" aria-label="Esempio di commissioni su un mese e su un anno">
              <table>
                <caption>Esempio di calcolo con numeri ipotetici. Sostituiscili con i tuoi.</caption>
                <thead><tr><th scope="col">Commissione</th><th scope="col">Su un ordine da 30 €</th><th scope="col">Al mese</th><th scope="col">In un anno</th></tr></thead>
                <tbody>
                  <tr><th scope="row">15%</th><td>4,50 €</td><td>{formatEuro(at15.monthlyCommissions)}</td><td>{formatEuro(at15.yearlyCommissions)}</td></tr>
                  <tr><th scope="row">30%</th><td>9,00 €</td><td>{formatEuro(at30.monthlyCommissions)}</td><td>{formatEuro(at30.yearlyCommissions)}</td></tr>
                </tbody>
              </table>
            </div>
            <p>Sono cifre che di solito non si vedono tutte insieme, perché arrivano sotto forma di accrediti già decurtati. Metterle in fila su un anno aiuta a capire di che ordine di grandezza stiamo parlando.</p>
            <p>Per rifare il conto con i tuoi numeri puoi usare il <Link href="/ordini-online-pizzerie#calcolatore">calcolatore delle commissioni</Link>: ordini a sera, scontrino medio, giorni di apertura e percentuale reale.</p>
          </> },
          { id: "margine", title: "Perché pesa sul margine, non sul fatturato", content: <>
            <p>Il 30% sembra “un terzo dello scontrino”. In realtà è molto di più, perché lo scontrino non è tutto guadagno. Prova a rifare il conto su un singolo ordine con i tuoi costi:</p>
            <ol>
              <li>Scontrino dell’ordine: per esempio 30 €.</li>
              <li>Togli ingredienti, confezioni, energia e il tempo di chi prepara. Supponiamo, solo come esempio, che restino 12 €.</li>
              <li>Togli la commissione: al 30% sono 9 €, al 15% sono 4,50 €.</li>
            </ol>
            <p>Nell’esempio, con la consegna della piattaforma al locale restano 3 € su 30. Con l’asporto al 15% ne restano 7,50. La stessa pizza, venduta allo stesso prezzo, rende più del doppio in un caso che nell’altro, e ancora di più se l’ordine arriva dal tuo sito.</p>
            <div className="editorial-callout"><strong>Fai il conto con i tuoi costi.</strong> I 12 € dell’esempio sono un’ipotesi per mostrare il meccanismo. Il tuo margine per ordine lo conosce il tuo commercialista o il tuo controllo di gestione: è il numero da cui partire.</div>
          </> },
          { id: "cosa-danno", title: "Cosa ottieni in cambio", content: <>
            <p>Sarebbe sbagliato dire che le commissioni sono soldi buttati. Le piattaforme offrono cose concrete:</p>
            <ul className="editorial-checklist">
              <li><strong>Clienti nuovi:</strong> persone che non ti conoscevano e ti trovano scorrendo l’app.</li>
              <li><strong>Fattorini:</strong> se non hai personale per le consegne, la piattaforma lo mette lei.</li>
              <li><strong>Pagamenti e assistenza:</strong> incasso online, rimborsi e reclami gestiti dall’app.</li>
            </ul>
            <p>Il punto è distinguere <strong>a cosa serve la commissione su ogni ordine</strong>. Sul primo ordine di un cliente nuovo è un costo di marketing, e può valerne la pena. Sul decimo ordine dello stesso cliente, che ormai ti conosce e ti cerca per nome, la commissione non porta più nulla: paghi una percentuale su un cliente che è già tuo.</p>
          </> },
          { id: "come-ridurre", title: "Come ridurre il peso senza uscire dalle app", content: <>
            <p>Non serve una scelta drastica. Ci sono passi graduali, da fare con i tuoi numeri davanti:</p>
            <ol>
              <li><strong>Separa i canali:</strong> tieni le app per farti scoprire e porta sul tuo sito chi ordina già con regolarità. Come farlo è spiegato nella guida su <Link href="/blog/clienti-abituali-ordini-sito">come portare i clienti abituali a ordinare dal sito</Link>.</li>
              <li><strong>Valuta l’asporto:</strong> dove il listino lo prevede, l’asporto ha una percentuale più bassa della consegna con i rider della piattaforma.</li>
              <li><strong>Controlla le voci extra:</strong> promozioni, sconti finanziati da te e visibilità sponsorizzata. Tienile solo se portano ordini che non avresti avuto comunque.</li>
              <li><strong>Rileggi il contratto:</strong> prima di inserire materiale promozionale negli ordini consegnati dalla piattaforma o di cambiare i prezzi tra i canali, verifica cosa prevede il tuo accordo.</li>
            </ol>
          </> },
          { id: "sistema-proprio", title: "Quando conviene un sistema di ordini tuo", content: <>
            <p>Il conto è semplice: <strong>ordini che sposti sul tuo sito × scontrino medio × percentuale di commissione</strong>. È quello che risparmi ogni mese. Va confrontato con il costo fisso del sistema.</p>
            <p>Riprendendo l’esempio di prima, se il 40% degli ordini passa dal tuo sito, al 15% di commissione risparmi circa {formatEuro(at15.monthlySavings)} al mese; al 30% circa {formatEuro(at30.monthlySavings)}. Sono numeri da verificare con i tuoi dati, ma mostrano perché anche una quota parziale di clienti fa la differenza.</p>
            <p>Un sistema di ordini tuo, collegato al sito, ha senso se:</p>
            <ul className="editorial-checklist">
              <li>hai già una clientela di quartiere che ti ordina con regolarità;</li>
              <li>puoi gestire tu il ritiro o la consegna;</li>
              <li>vuoi che i contatti dei clienti restino tuoi, con il loro consenso, per avvisarli di novità e promozioni.</li>
            </ul>
            <p>Noi realizziamo un <Link href="/ordini-online-pizzerie">sistema di ricezione ordini senza commissioni</Link> per pizzerie: menù online, comanda stampata in automatico all’accettazione, orario aggiornato per il cliente e lista clienti con consenso. Costa {formatEuro(ORDINI_ONLINE.purchasePrice)} una tantum oppure {ORDINI_ONLINE.monthlyPrice} € al mese senza vincoli, stampante compresa. Se non hai ancora un sito adatto, si parte dal <Link href="/siti-web-ristoranti">sito del ristorante</Link>.</p>
          </> },
          { id: "trasparenza", title: "Una nota di trasparenza", content: <>
            <p>AB Web Agency vende un sistema di ordini senza commissioni, quindi ha un interesse nell’argomento. Per questo riportiamo solo il listino che la piattaforma pubblica e non attribuiamo percentuali alle piattaforme che non le pubblicano. Le cifre dell’esempio sono ipotetiche: il calcolo vale solo con i tuoi numeri.</p>
          </> },
          { id: "domande-frequenti", title: "Domande frequenti", content: <div className="editorial-faq">{faqItems.map((item) => <details key={item.question}><summary>{item.question}<span>+</span></summary><p>{item.answer}</p></details>)}</div> },
        ]}
        sources={[
          { label: "Glovo — Prezzi per i partner in Italia", url: "https://sell.glovoapp.com/it/it/services/pricing/", note: "Commissione del 30% sul subtotale con consegna Glovo e del 15% per l’asporto; i costi possono variare in base alla città. Consultata il 19 dicembre 2026." },
          { label: "AB Web Agency — Calcolatore delle commissioni", url: "https://www.abagenziaweb.it/ordini-online-pizzerie#calcolatore", note: "Calcolo di commissioni, risparmio e rientro dell’investimento con i numeri del proprio locale." },
        ]}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageSchema([...faqItems])) }} />
    </>
  );
}
