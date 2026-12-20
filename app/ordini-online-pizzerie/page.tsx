import type { Metadata } from "next";
import { RelatedGuides } from "@/components/related-guides";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SavingsCalculator } from "@/components/ordini-online/savings-calculator";
import { OrdersDemo } from "@/components/ordini-online/orders-demo";
import { LeadForm } from "@/components/ordini-online/lead-form";
import { BUSINESS } from "@/lib/business";
import { AUTHOR } from "@/lib/author";
import { breadcrumbSchema } from "@/lib/breadcrumb";
import { faqPageSchema, ORGANIZATION_ID } from "@/lib/schema";
import { calculateSavings, DEFAULT_INPUT, formatEuro, ORDINI_ONLINE } from "@/lib/ordini-online";
import "./ordini-online.css";

const canonical = `${BUSINESS.url}${ORDINI_ONLINE.path}`;
const title = "Ordini online per pizzerie senza commissioni";
const description = "Ricevi gli ordini dal sito della tua pizzeria senza commissioni: menù online, comande stampate in automatico e clienti tuoi. Calcola quanto risparmi.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical },
  openGraph: { type: "website", locale: "it_IT", title: `${title} | AB Web Agency`, description, url: canonical, images: [{ url: `${canonical}/opengraph-image`, width: 1200, height: 630, alt: title }] },
  twitter: { card: "summary_large_image", title: `${title} | AB Web Agency`, description, images: [`${canonical}/opengraph-image`] },
};

// Esempio già calcolato, scritto nell'HTML iniziale: leggibile anche da chi (o cosa) non esegue
// JavaScript. Stessi numeri e stessa funzione del calcolatore interattivo.
const example = calculateSavings(DEFAULT_INPUT);
const updatedLabel = new Date(ORDINI_ONLINE.dateModified).toLocaleDateString("it-IT", { day: "numeric", month: "long", year: "numeric" });
const rentalTotal = ORDINI_ONLINE.monthlyPrice * ORDINI_ONLINE.buyoutMonths;

const faq = [
  { question: "Devo abbandonare Glovo, JustEat o Deliveroo?", answer: "No. Le piattaforme sono utili per farti trovare da clienti nuovi. Il sistema proprio serve per i clienti che ti conoscono già e ordinano spesso: se ordinano dal tuo sito, su quegli ordini non paghi commissioni. Molti locali usano entrambi i canali." },
  { question: "Chi fa le consegne?", answer: "Le consegne le fai tu, con i tuoi fattorini, come già succede per gli ordini al telefono. Nel pannello imposti le zone servite, il costo di consegna e l'ordine minimo per ogni zona. Puoi anche accettare solo ordini da ritirare al banco." },
  { question: "Come arrivano gli ordini?", answer: "L'ordine arriva nel pannello del locale, su tablet o computer, con un avviso sonoro. Quando lo accetti la comanda si stampa in automatico sulla stampante termica che ti forniamo, e il cliente vede lo stato del suo ordine aggiornato." },
  { question: "Posso cambiare l'orario di consegna quando accetto un ordine?", answer: "Sì. Quando accetti puoi confermare l'orario richiesto oppure anticiparlo o posticiparlo di qualche minuto. Il cliente vede subito l'orario aggiornato sulla pagina del suo ordine, senza bisogno di telefonate." },
  { question: "Serve un registratore telematico?", answer: "Il sistema non è fiscale: non emette scontrini. Lo scontrino continui a farlo con il registratore telematico che usi già, come per qualsiasi altro ordine." },
  { question: "Come pagano i clienti?", answer: "Nella versione che realizziamo il cliente paga alla consegna o al ritiro, in contanti o con il POS del locale. Se ti serve il pagamento online, parliamone: lo valutiamo su richiesta." },
  { question: "Posso disdire il noleggio?", answer: `Sì, quando vuoi, senza pagare i mesi restanti. Il servizio ordini viene disattivato e la stampante ritirata. Prima puoi esportare i tuoi dati e la lista clienti, che sono tuoi. Dopo ${ORDINI_ONLINE.buyoutMonths} canoni pagati il sistema diventa tuo.` },
  { question: "Cosa succede se qualcosa non funziona?", answer: `Bug e malfunzionamenti del sistema li correggiamo sempre gratis, anche dopo il periodo di assistenza inclusa (${ORDINI_ONLINE.purchaseSupportMonths} mesi con l'acquisto, tutta la durata con il noleggio).` },
  { question: "I dati dei clienti di chi sono?", answer: "Sono tuoi. Al momento dell'ordine il cliente può scegliere, con una casella separata e facoltativa, se ricevere le tue promozioni. Chi accetta entra nella tua lista contatti, che puoi esportare quando vuoi. Dominio e hosting sono intestati al tuo locale." },
  { question: "In quanto tempo è pronto?", answer: `Di solito in ${ORDINI_ONLINE.deliveryWeeks} settimane dalla conferma. Carichiamo noi il menù, configuriamo la stampante nel locale e ti facciamo vedere come usare il pannello. Lavoriamo di persona a Torino.` },
];

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${canonical}#webpage`,
    url: canonical,
    name: title,
    description,
    inLanguage: "it-IT",
    datePublished: ORDINI_ONLINE.datePublished,
    dateModified: ORDINI_ONLINE.dateModified,
    isPartOf: { "@id": `${BUSINESS.url}/#website` },
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Sistema di ricezione ordini online per ristoranti e pizzerie",
    name: "Ricezione ordini online senza commissioni",
    description,
    url: canonical,
    provider: { "@type": "ProfessionalService", "@id": ORGANIZATION_ID, name: BUSINESS.name, url: BUSINESS.url },
    areaServed: { "@type": "City", name: "Torino" },
    offers: [
      { "@type": "Offer", name: "Acquisto", price: String(ORDINI_ONLINE.purchasePrice), priceCurrency: "EUR", url: canonical },
      { "@type": "Offer", name: "Noleggio", priceCurrency: "EUR", url: canonical, priceSpecification: { "@type": "UnitPriceSpecification", price: String(ORDINI_ONLINE.monthlyPrice), priceCurrency: "EUR", unitText: "mese", referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "MON" } } },
    ],
  },
  faqPageSchema(faq),
  breadcrumbSchema([
    { name: "Home", url: BUSINESS.url },
    { name: "Servizi", url: `${BUSINESS.url}/servizi` },
    { name: "Ordini online per pizzerie", url: canonical },
  ]),
];

const included = [
  ["Menù online", "Categorie, piatti, varianti (impasto, dimensione) e aggiunte a pagamento. Un piatto finito si spegne con un tocco."],
  ["Ordini dal tuo sito", "Ritiro o consegna, fasce orarie, zone con costo e ordine minimo. Il cliente ordina dal telefono in pochi passaggi."],
  ["Comanda stampata in automatico", "Accetti l'ordine e la comanda esce dalla stampante termica. La stampante è compresa nel prezzo."],
  ["Orario modificabile", "Accetti con +10 o +20 minuti quando sei pieno: il cliente vede l'orario aggiornato in tempo reale."],
  ["Clienti tuoi", "Consenso marketing separato e facoltativo: chi accetta entra nella tua lista, esportabile quando vuoi."],
  ["Pannello in autonomia", "Menù, prezzi, disponibilità dei piatti, orari e giorni di chiusura: li gestisci da solo."],
];

const steps = [
  ["Il cliente ordina", "Dal tuo sito o dal QR sul cartone della pizza sceglie i piatti, il ritiro o la consegna e l'orario."],
  ["Ti arriva l'avviso", "L'ordine compare nel pannello del locale, con un avviso sonoro per non perderlo nel caos della serata."],
  ["Accetti e stampi", "Confermi l'orario o lo sposti di qualche minuto. La comanda si stampa da sola."],
  ["Il cliente è aggiornato", "Sulla pagina del suo ordine vede che è accettato e a che ora arriva. Niente telefonate per chiedere."],
];

export default function OrdiniOnlinePizzerie() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="oo-page">
        <section className="page-hero shell oo-hero">
          <p className="eyebrow">ORDINI ONLINE PER PIZZERIE E RISTORANTI · TORINO</p>
          <h1>Ordini online per la tua pizzeria, senza commissioni</h1>
          <p>Realizziamo per il tuo locale un sistema per ricevere gli ordini dal tuo sito: menù online, comande stampate in automatico e clienti che restano tuoi. Paghi il sistema, non una percentuale su ogni pizza.</p>
          <div className="hero-actions oo-hero-actions">
            <Link className="button" href="#calcolatore">Calcola quanto risparmi <span aria-hidden>↓</span></Link>
            <a className="text-link" href={`https://wa.me/${ORDINI_ONLINE.whatsappNumber}?text=${encodeURIComponent("Ciao, vorrei informazioni sul sistema di ordini online senza commissioni.")}`} target="_blank" rel="noreferrer">Scrivici su WhatsApp <span aria-hidden>↗</span></a>
          </div>
          <p className="oo-updated">Aggiornato il <time dateTime={ORDINI_ONLINE.dateModified}>{updatedLabel}</time></p>
        </section>

        <section className="shell oo-summary" aria-labelledby="in-breve">
          <h2 id="in-breve">In breve</h2>
          <ul>
            <li>Le piattaforme di consegna trattengono una <strong>percentuale su ogni ordine</strong>: con 15 ordini a sera da 30 € e una commissione del 15% sono circa <strong>{formatEuro(example.monthlyCommissions)} al mese</strong>.</li>
            <li>Con un sistema di ordini tuo, sugli ordini che arrivano dal tuo sito <strong>non paghi commissioni</strong>.</li>
            <li>Il sistema include menù online, <strong>comanda stampata in automatico</strong> (stampante compresa), orario modificabile e lista clienti tua.</li>
            <li>Prezzo: <strong>{formatEuro(ORDINI_ONLINE.purchasePrice)} una tantum</strong> oppure <strong>{ORDINI_ONLINE.monthlyPrice} € al mese</strong> senza vincoli, tuo dopo {ORDINI_ONLINE.buyoutMonths} canoni.</li>
            <li>Pronto in {ORDINI_ONLINE.deliveryWeeks} settimane, installato di persona nel tuo locale a Torino.</li>
          </ul>
        </section>

        <section className="section shell oo-prose" aria-labelledby="commissioni">
          <p className="eyebrow">IL PROBLEMA</p>
          <h2 id="commissioni">Quanto costano le commissioni delle piattaforme a una pizzeria?</h2>
          <p className="oo-answer">Le piattaforme di consegna trattengono di solito una percentuale su ogni ordine, indicativamente tra il 15% e il 35%: la cifra dipende dal contratto, dalla città e dal fatto che la consegna la faccia la piattaforma o il locale. Con 15 ordini a sera da 30 € per 26 giorni, al 15% sono circa {formatEuro(example.monthlyCommissions)} al mese.</p>
          <p>Le percentuali variano per contratto e città: <strong>verifica sempre quella indicata sul tuo contratto o sulla tua fattura</strong>. Il calcolo qui sotto parte dal 15%, la parte bassa della fascia, proprio per non gonfiare i numeri.</p>
          <p>Il punto non è che le piattaforme siano inutili. Portano clienti nuovi, gestiscono i fattorini quando il locale non li ha e ti mettono davanti a chi non ti conosce. Il problema è un altro: la commissione la paghi <strong>su ogni ordine</strong>, anche su quello del cliente che ti ordina da anni e che ormai cerca direttamente il tuo nome. Su quel cliente non stai pagando visibilità: stai pagando un intermediario per una persona che era già tua.</p>
          <p>C&apos;è poi una seconda cosa che si perde: il rapporto con il cliente. Sulle piattaforme il contatto resta loro. Non puoi avvisare i tuoi clienti abituali di una pizza nuova, di una serata speciale o di una promozione infrasettimanale, perché non sai chi sono.</p>
        </section>

        <section className="oo-calc-section" id="calcolatore" aria-labelledby="calcolatore-titolo">
          <div className="shell">
            <div className="section-intro">
              <p className="eyebrow">CALCOLATORE DEL RISPARMIO</p>
              <h2 id="calcolatore-titolo">Quanto ti costano oggi le commissioni?</h2>
              <p>Inserisci i numeri del tuo locale. Il risparmio è calcolato solo sulla parte di ordini che sposti sul tuo sito: chi ti scopre per la prima volta può continuare a ordinare dalla piattaforma.</p>
            </div>
            <SavingsCalculator />
            <div className="oo-example">
              <h3>Esempio già calcolato</h3>
              <p>15 ordini a sera × 30 € di scontrino medio × 26 giorni di apertura = <strong>{formatEuro(example.monthlyRevenue)}</strong> di ordini al mese. Con una commissione del 15% sono circa <strong>{formatEuro(example.monthlyCommissions)} al mese</strong>, cioè circa <strong>{formatEuro(example.yearlyCommissions)} all&apos;anno</strong>.</p>
              <p>Se il 40% di questi ordini passa dal tuo sito, risparmi circa <strong>{formatEuro(example.monthlySavings)} al mese</strong>. Con il noleggio, tolto il canone, restano circa <strong>{formatEuro(example.monthlyNetWithRental)} al mese</strong>; con l&apos;acquisto la spesa si ripaga in circa <strong>{Math.ceil(example.paybackMonths ?? 0)} mesi</strong>.</p>
              <p className="oo-note">Stima di dicembre 2026 con commissione indicativa del 15%. Non include eventuali costi di pagamento elettronico.</p>
            </div>
          </div>
        </section>

        <section className="section shell oo-prose" aria-labelledby="senza-commissioni">
          <p className="eyebrow">LA SOLUZIONE</p>
          <h2 id="senza-commissioni">Come ricevere ordini online senza commissioni?</h2>
          <p className="oo-answer">Serve un sistema di ordini tuo, collegato al sito del locale: il cliente sceglie dal menù online, l&apos;ordine arriva in un pannello del locale e la comanda si stampa da sola. Paghi il sistema una volta o con un canone fisso, non una percentuale: più ordini ricevi, più risparmi.</p>
          <p>Il messaggio che funziona con i clienti è semplice: <strong>tieni le piattaforme per farti trovare, porta sul tuo sito chi ti conosce già</strong>. Un QR sul cartone della pizza, un volantino nel sacchetto, il link nella bio di Instagram e sulla scheda Google: il cliente abituale ordina da te, e tu non paghi nessuna percentuale.</p>
        </section>

        <section className="section oo-steps-section" aria-labelledby="come-funziona">
          <div className="shell">
            <div className="section-intro"><p className="eyebrow">COME FUNZIONA</p><h2 id="come-funziona">Dall&apos;ordine alla comanda in quattro passi</h2></div>
            <ol className="oo-flow">
              {steps.map(([heading, text], index) => <li key={heading} data-reveal><span>{String(index + 1).padStart(2, "0")}</span><h3>{heading}</h3><p>{text}</p></li>)}
            </ol>
          </div>
        </section>

        <section className="section shell" aria-labelledby="demo">
          <div className="section-intro"><p className="eyebrow">ANTEPRIMA DIMOSTRATIVA</p><h2 id="demo">Guarda come arrivano gli ordini</h2><p>Una simulazione di una serata, con ordini di esempio: niente di quello che vedi è un ordine reale. Serve a mostrarti il flusso, compreso l&apos;ordine accettato con 10 minuti in più e l&apos;orario che si aggiorna dal lato del cliente.</p></div>
          <OrdersDemo />
        </section>

        <section className="section oo-included-section" aria-labelledby="incluso">
          <div className="shell">
            <div className="section-intro"><p className="eyebrow">COSA TI REALIZZIAMO</p><h2 id="incluso">Cosa è incluso nel sistema</h2><p>Lo realizziamo su misura per il tuo locale, partendo dal tuo menù e dal modo in cui lavori già. Configurazione, caricamento del menù, formazione e grafiche con QR per volantini e cartoni li facciamo noi.</p></div>
            <ul className="oo-included">
              {included.map(([heading, text]) => <li key={heading} data-reveal><h3>{heading}</h3><p>{text}</p></li>)}
            </ul>
            <p className="oo-guarantee"><strong>Bug e malfunzionamenti li correggiamo sempre gratis</strong>, anche dopo il periodo di assistenza inclusa. Il sistema non è fiscale: lo scontrino resta sul tuo registratore telematico.</p>
          </div>
        </section>

        <section className="section section-navy oo-compare-section" aria-labelledby="confronto">
          <div className="shell">
            <div className="section-intro light"><p className="eyebrow">CONFRONTO</p><h2 id="confronto">Piattaforme a commissione o sistema proprio?</h2><p>Non sono alternative una all&apos;altra: fanno due lavori diversi. Ecco le differenze, senza giri di parole.</p></div>
            <div className="oo-table-wrap" tabIndex={0} role="region" aria-label="Tabella di confronto scorrevole">
              <table className="oo-table">
                <thead><tr><th scope="col">Aspetto</th><th scope="col">Piattaforme a commissione</th><th scope="col">Sistema di ordini proprio</th></tr></thead>
                <tbody>
                  <tr><th scope="row">Costo per ordine</th><td>Percentuale su ogni ordine, indicativamente 15–35%*</td><td>Nessuna commissione</td></tr>
                  <tr><th scope="row">Costo fisso</th><td>Variabile secondo contratto</td><td>{formatEuro(ORDINI_ONLINE.purchasePrice)} una tantum o {ORDINI_ONLINE.monthlyPrice} €/mese</td></tr>
                  <tr><th scope="row">Clienti nuovi</th><td>Sì: ti trovano anche persone che non ti conoscono</td><td>Arrivano da sito, Google, social e passaparola</td></tr>
                  <tr><th scope="row">Consegne</th><td>Fattorini della piattaforma, dove il servizio è attivo</td><td>I tuoi fattorini, oppure solo ritiro</td></tr>
                  <tr><th scope="row">Dati dei clienti</th><td>Restano alla piattaforma</td><td>Tuoi, con consenso per le promozioni</td></tr>
                  <tr><th scope="row">Menù e prezzi</th><td>Nelle regole e nella grafica della piattaforma</td><td>Li decidi tu, sul tuo sito</td></tr>
                  <tr><th scope="row">Comanda stampata</th><td>Dipende dalla piattaforma e dal dispositivo</td><td>Automatica all&apos;accettazione, stampante compresa</td></tr>
                </tbody>
              </table>
            </div>
            <p className="oo-table-note">* Fascia indicativa: le commissioni variano per contratto e città. Verifica sempre la percentuale indicata sul tuo contratto.</p>
          </div>
        </section>

        <section className="section shell oo-prose" aria-labelledby="conviene">
          <p className="eyebrow">CONVIENE?</p>
          <h2 id="conviene">Conviene avere un sistema di ordini proprio?</h2>
          <p className="oo-answer">Conviene quando una parte dei tuoi ordini arriva da clienti abituali. Con 15 ordini a sera e il 40% spostato sul tuo sito, al 15% di commissione risparmi circa {formatEuro(example.monthlySavings)} al mese: più del canone di noleggio. Con pochi ordini a sera, invece, il canone può superare il risparmio: il calcolatore te lo mostra.</p>
          <p>Fai il conto con i tuoi numeri, non con i nostri. Se il risultato non ti convince, te lo diciamo noi per primi: preferiamo un cliente in meno a un cliente scontento.</p>
        </section>

        <section className="section oo-pricing-section" id="prezzi" aria-labelledby="prezzi-titolo">
          <div className="shell">
            <div className="section-intro"><p className="eyebrow">PREZZI</p><h2 id="prezzi-titolo">Due formule, nessuna commissione</h2><p>In entrambe le formule la stampante per le comande è compresa, e dominio e hosting sono intestati al tuo locale: il sistema e i dati restano a nome tuo.</p></div>
            <div className="oo-plans">
              <article className="oo-plan">
                <h3>Acquisto</h3>
                <p className="oo-price"><strong>{formatEuro(ORDINI_ONLINE.purchasePrice)}</strong><span>una tantum</span></p>
                <ul><li>Il sistema è tuo da subito</li><li>Assistenza inclusa per i primi {ORDINI_ONLINE.purchaseSupportMonths} mesi</li><li>Bug e malfunzionamenti corretti sempre gratis</li><li>Stampante termica compresa</li><li>Spendi meno in totale</li></ul>
              </article>
              <article className="oo-plan oo-plan-featured">
                <h3>Noleggio</h3>
                <p className="oo-price"><strong>{ORDINI_ONLINE.monthlyPrice} €</strong><span>al mese</span></p>
                <ul><li>Nessun anticipo e nessun vincolo: disdici quando vuoi</li><li>Assistenza inclusa per tutta la durata</li><li>Bug e malfunzionamenti corretti sempre gratis</li><li>Stampante termica compresa</li><li>Dopo {ORDINI_ONLINE.buyoutMonths} canoni il sistema è tuo ({formatEuro(rentalTotal)} in totale)</li></ul>
              </article>
            </div>
            <p className="oo-note">Prezzi finali: IVA non applicata (regime forfettario, art. 1 commi 54-89 L. 190/2014). Dominio e hosting sono a carico del locale. Se disdici il noleggio, il servizio ordini viene disattivato e la stampante ritirata; puoi esportare prima i tuoi dati.</p>
          </div>
        </section>

        <section className="section shell oo-about" aria-labelledby="chi-siamo">
          <div>
            <p className="eyebrow">CHI TI SEGUE</p>
            <h2 id="chi-siamo">Una persona vera, a Torino</h2>
          </div>
          <div>
            <p>Dietro il servizio c&apos;è {AUTHOR.name}, fondatore di {BUSINESS.name}: esperienza diretta nella ristorazione e nello sviluppo di siti, automazioni e gestionali per ristoranti. Installazione, configurazione della stampante e formazione le facciamo di persona nel tuo locale, a Torino.</p>
            <p>Se hai un problema non apri un ticket in un call center: scrivi a una persona che conosce il tuo locale.</p>
            <Link className="text-link" href="/chi-siamo">Scopri chi siamo <span aria-hidden>→</span></Link>
          </div>
        </section>

        <section className="section shell faq" aria-labelledby="faq-titolo">
          <div className="section-intro"><p className="eyebrow">DOMANDE FREQUENTI</p><h2 id="faq-titolo">Le domande dei ristoratori</h2></div>
          <div>{faq.map((item) => <details key={item.question}><summary>{item.question}<span aria-hidden>+</span></summary><p>{item.answer}</p></details>)}</div>
        </section>

        <RelatedGuides slugs={["commissioni-app-consegna-pizzeria", "clienti-abituali-ordini-sito", "qr-cartone-pizza-ordini", "stampante-comande-ordini-online", "lista-clienti-pizzeria-gdpr"]} />

        <section className="section oo-contact-section" id="richiedi-demo" aria-labelledby="richiedi-demo-titolo">
          <div className="shell oo-contact">
            <div>
              <p className="eyebrow">PARLIAMONE</p>
              <h2 id="richiedi-demo-titolo">Richiedi una demo per il tuo locale</h2>
              <p>Ti mostriamo come funziona, guardiamo insieme i tuoi numeri e ti diciamo con onestà se ti conviene. Ti rispondiamo entro un giorno lavorativo.</p>
              <a className="button button-secondary" href={`https://wa.me/${ORDINI_ONLINE.whatsappNumber}?text=${encodeURIComponent("Ciao, vorrei una demo del sistema di ordini online senza commissioni.")}`} target="_blank" rel="noreferrer">Oppure scrivici su WhatsApp <span aria-hidden>↗</span></a>
              <p className="oo-related">Servizi collegati: <Link className="text-link" href="/siti-web-ristoranti">siti web per ristoranti</Link>, <Link className="text-link" href="/seo-locale-ristoranti">SEO locale</Link>, <Link className="text-link" href="/automazioni-ristoranti">automazioni</Link> e <Link className="text-link" href="/gestionale-ristoranti">Sedia, il gestionale per le prenotazioni</Link>.</p>
            </div>
            <LeadForm />
          </div>
        </section>
      </main>
      <SiteFooter />
      {jsonLd.map((schema, index) => <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />)}
    </>
  );
}
