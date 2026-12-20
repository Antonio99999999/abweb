import Link from "next/link";
import { BlogArticle } from "@/components/blog-article";
import { articleMetadata } from "@/lib/blog-metadata";
import { faqPageSchema } from "@/lib/schema";
import "../blog.css";

const slug = "tavolate-menu-fisso-prenotazioni";
const title = "Tavolate con menù fisso: il tempo perso al telefono";
export const metadata = articleMetadata({
  slug,
  title,
  published: "2026-12-20",
  description: "Cene aziendali di Natale e tavolate con menù fisso: una simulazione delle chiamate per un solo gruppo, quanto tempo costano in un mese e come farle gestire a una pagina di prenotazione dedicata.",
  ogDescription: "Una simulazione delle chiamate per una tavolata con menù fisso e come risparmiarle.",
});

const faqItems = [
  { question: "Quanto tempo richiede organizzare una tavolata con menù fisso al telefono?", answer: "Dipende dal gruppo, ma raramente basta una chiamata. Nella nostra simulazione una cena aziendale richiede cinque contatti e circa 40 minuti tra telefonate, messaggi e appunti. Con quattro tavolate a settimana sono più di due ore e mezza a settimana, spezzate in una ventina di interruzioni." },
  { question: "Il cliente può modificare da solo la prenotazione?", answer: "Sì, se la prenotazione passa da una pagina dedicata: l’organizzatore riceve un link e può aggiornare numero di persone, scelte dei piatti ed esigenze alimentari fino alla scadenza che decide il locale. Dopo la scadenza le modifiche passano di nuovo dal ristorante." },
  { question: "Serve un gestionale completo per le tavolate?", answer: "No. Per le tavolate con menù fisso basta uno strumento che presenti il menù, raccolga le scelte e mandi un riepilogo al locale. Può affiancare il sistema di prenotazioni che usi già per i tavoli di tutti i giorni." },
  { question: "Vale solo per le cene di Natale?", answer: "No. Natale è il periodo con più richieste, ma lo stesso schema vale per Pasqua, comunioni, lauree, compleanni e cene di fine anno: ogni volta che un gruppo prenota con un menù concordato." },
  { question: "Le informazioni sugli allergeni vanno date anche nel menù fisso?", answer: "Sì. Anche per un menù concordato il cliente deve poter conoscere gli allergeni presenti nei piatti. Una pagina dedicata aiuta: le informazioni sono scritte una volta, accanto a ogni piatto, invece di essere ripetute a voce a ogni chiamata." },
] as const;

export default function TavolateMenuFissoArticle() {
  return (
    <>
      <BlogArticle
        currentSlug={slug}
        category="Gestione prenotazioni"
        title={title}
        intro="Una tavolata con menù fisso, come una cena aziendale di Natale, richiede di solito più chiamate: una per spiegare il menù, una per decidere, una per fissare numeri e torta, altre per le modifiche e la conferma. Nella simulazione di questo articolo sono cinque contatti e circa 40 minuti per un solo gruppo. Il problema non sono solo i minuti, ma quando arrivano: durante la preparazione o il servizio. Una pagina dedicata, con il menù già spiegato e le scelte fatte dal cliente, toglie quasi tutte queste chiamate."
        date="20 dicembre 2026"
        readingTime="9 minuti"
        summary={[
          "Una tavolata con menù fisso raramente si chiude in una chiamata: di solito ne servono diverse, distribuite su più giorni.",
          "Nella simulazione: 5 contatti e circa 40 minuti per gruppo; con 4 tavolate a settimana, oltre 2 ore e mezza e 20 interruzioni.",
          "Il costo più alto è il momento: le chiamate arrivano mentre si prepara o si serve, e ogni passaggio a voce è un’occasione di errore.",
          "Una pagina di prenotazione dedicata spiega il menù, raccoglie le scelte e lascia al cliente le modifiche fino a una scadenza.",
        ]}
        sections={[
          { id: "il-problema", title: "Una tavolata, tante telefonate", content: <>
            <p>Sotto Natale le cene aziendali si prenotano quasi tutte allo stesso modo: qualcuno dell’ufficio chiama, chiede il menù, dice che “deve sentire i colleghi” e richiama. Poi richiama ancora. Il menù è semplice, antipasto, primo, secondo e contorno, ma ogni gruppo ha le sue domande: cosa è compreso, se c’è un’alternativa senza carne, se si può portare la torta, se il conto si può dividere.</p>
            <p>Nessuna di queste chiamate è lunga. Il problema è che sono tante, arrivano in giorni diversi e quasi mai nel momento giusto. Proviamo a contarle.</p>
          </> },
          { id: "simulazione", title: "La simulazione: una cena aziendale di 20 persone", content: <>
            <p>Prendiamo una tavolata tipo: un ufficio di 20 persone, menù fisso con antipasto, primo, secondo e contorno, una torta con scritta. I minuti sono una <strong>stima ipotetica</strong>, pensata per essere prudente: sostituiscili con quelli che vedi nel tuo locale.</p>
            <div className="editorial-table-wrap" tabIndex={0} role="region" aria-label="Simulazione delle chiamate per una tavolata con menù fisso">
              <table>
                <caption>Simulazione con tempi ipotetici per una sola tavolata.</caption>
                <thead><tr><th scope="col">Quando</th><th scope="col">Cosa succede</th><th scope="col">Minuti</th></tr></thead>
                <tbody>
                  <tr><td>Giorno 1</td><td>Prima chiamata: spieghi il menù, il prezzo a persona, cosa è compreso (acqua, vino, caffè) e le date libere.</td><td>10</td></tr>
                  <tr><td>Giorno 2</td><td>Richiamano: hanno scelto la data, chiedono un’alternativa vegetariana e se c’è qualcosa per un collega celiaco.</td><td>7</td></tr>
                  <tr><td>Giorno 3</td><td>Numero di partecipanti “circa 18” e richiesta della torta, con scritta e gusto da decidere.</td><td>6</td></tr>
                  <tr><td>Giorno 5</td><td>Modifica: sono 20, due colleghi in più, e uno non mangia pesce. Va cambiato un secondo.</td><td>5</td></tr>
                  <tr><td>Giorno prima</td><td>Conferma finale: orario, gusto della torta, conto unico o diviso.</td><td>5</td></tr>
                  <tr><td>In mezzo</td><td>Mandare il menù su WhatsApp, annotare le modifiche, avvisare cucina e pasticceria.</td><td>7</td></tr>
                  <tr><td><strong>Totale</strong></td><td><strong>5 chiamate più messaggi e appunti</strong></td><td><strong>40</strong></td></tr>
                </tbody>
              </table>
            </div>
            <p>Quaranta minuti per una sola tavolata. Ora moltiplichiamo.</p>
            <div className="editorial-table-wrap" tabIndex={0} role="region" aria-label="Tempo speso per le tavolate in una settimana e in un mese">
              <table>
                <caption>Esempio con 4 tavolate a settimana nelle settimane prima di Natale.</caption>
                <thead><tr><th scope="col">Periodo</th><th scope="col">Tavolate</th><th scope="col">Interruzioni</th><th scope="col">Tempo</th></tr></thead>
                <tbody>
                  <tr><td>Una settimana</td><td>4</td><td>20</td><td>2 h 40 min</td></tr>
                  <tr><td>Quattro settimane</td><td>16</td><td>80</td><td>10 h 40 min</td></tr>
                </tbody>
              </table>
            </div>
            <p>Più di dieci ore in un mese, proprio quello in cui il locale lavora di più. E il conto non comprende le chiamate di chi chiede informazioni e poi prenota altrove.</p>
          </> },
          { id: "il-momento", title: "Il costo vero è il momento", content: <>
            <p>Dieci ore, da sole, potrebbero sembrare poche. Il punto è <strong>quando</strong> arrivano. Chi organizza una cena aziendale chiama in orario d’ufficio: a metà mattina, mentre si prepara la linea, o all’ora di pranzo, in pieno servizio. Ogni chiamata è un’interruzione:</p>
            <ul className="editorial-checklist">
              <li><strong>In preparazione:</strong> chi risponde lascia il lavoro a metà, si lava le mani, cerca il quaderno delle prenotazioni e poi deve ricordarsi dov’era rimasto.</li>
              <li><strong>In servizio:</strong> un tavolo aspetta il conto o il secondo mentre spieghi per la terza volta cosa c’è nell’antipasto.</li>
              <li><strong>A voce:</strong> “18, anzi 20”, “uno senza pesce”, “la torta al cioccolato, no, alla crema”. Ogni passaggio detto al telefono e trascritto su un foglio è un’occasione per sbagliare.</li>
            </ul>
            <p>Gli errori sono il costo più caro: la torta non ordinata, il piatto senza glutine dimenticato, il tavolo apparecchiato per 18 quando arrivano in 20. Si pagano in fretta, davanti al cliente, e il cliente di una cena aziendale è spesso un’azienda che potrebbe tornare tutti gli anni.</p>
            <div className="editorial-callout"><strong>Il tempo è denaro:</strong> se vuoi dare un prezzo a quelle ore, moltiplicale per il costo orario di chi risponde al telefono. Ma il conto più onesto è un altro: quante volte, nel mese di Natale, una chiamata è arrivata nel momento peggiore?</div>
          </> },
          { id: "senza-strumenti", title: "Cosa puoi fare già da domani", content: <>
            <p>Anche senza nessuno strumento nuovo, qualche regola riduce le chiamate:</p>
            <ol>
              <li><strong>Un menù scritto, sempre uguale:</strong> piatti, prezzo a persona, cosa è compreso, alternative possibili e allergeni. Mandalo subito dopo la prima chiamata, invece di spiegarlo ogni volta a voce.</li>
              <li><strong>Una scadenza:</strong> numero definitivo e scelte entro una data precisa, per esempio tre giorni prima.</li>
              <li><strong>Un solo referente:</strong> chiedi chi organizza e parla solo con quella persona.</li>
              <li><strong>Una scheda per tavolata:</strong> tutte le informazioni nello stesso posto, non tra agenda, WhatsApp e foglietti.</li>
              <li><strong>Una conferma scritta:</strong> alla fine, un riepilogo con numero, piatti, torta e orario. Se c’è un errore, lo trova il cliente prima della serata.</li>
            </ol>
            <p>Sono regole buone, ma restano sulle tue spalle: il menù lo mandi tu, le modifiche le trascrivi tu, la scheda la aggiorni tu. Per la gestione dei gruppi nella sala vale anche quanto abbiamo scritto su <Link href="/blog/capienza-tavoli-gestionale-ristorante">capienza dei tavoli e combinazioni per i gruppi</Link>.</p>
          </> },
          { id: "pagina-dedicata", title: "Una pagina dedicata alle tavolate", content: <>
            <p>Il passo successivo è spostare tutto questo su una pagina pensata apposta per le tavolate con menù fisso. Il locale la prepara una volta; il cliente la usa da solo, quando gli è comodo, anche alle undici di sera dal divano.</p>
            <ul className="editorial-checklist">
              <li><strong>Il menù è già spiegato:</strong> piatti, prezzo a persona, cosa è compreso, alternative e allergeni sono scritti una volta sola, accanto a ogni piatto.</li>
              <li><strong>I piatti sono già scelti:</strong> l’organizzatore indica data, numero di persone e scelte, per esempio quanti secondi di carne e quanti di pesce, più le esigenze alimentari.</li>
              <li><strong>Le richieste extra sono un campo, non una telefonata:</strong> torta, scritta, orario di arrivo, conto unico o diviso.</li>
              <li><strong>Le modifiche le fa il cliente:</strong> con il link della prenotazione aggiorna numero e scelte fino alla scadenza che decidi tu. Tu ricevi l’avviso con il riepilogo aggiornato.</li>
            </ul>
            <p>Le telefonate non spariscono del tutto: qualcuno chiamerà comunque per una domanda particolare. Ma la spiegazione del menù, il numero che cambia, la torta e la conferma non passano più da te durante il servizio. In cucina arriva un riepilogo chiaro, con quantità ed esigenze già contate.</p>
            <p>Lo stesso schema funziona tutto l’anno, non solo a Natale: Pasqua, comunioni, lauree, compleanni, cene di fine stagione delle squadre sportive. Ogni volta che un gruppo prenota con un menù concordato.</p>
          </> },
          { id: "su-misura", title: "Come la realizziamo noi", content: <>
            <p>È uno strumento che abbiamo già realizzato su misura per <Link href="/casi-studio/benvenuti-al-sud">Benvenuti al Sud</Link>, ristorante di Torino, dentro un lavoro più ampio su identità, menù e prenotazioni. Ogni locale ha menù, regole e scadenze diverse, quindi lo costruiamo sulle tue: quanti menù proporre, quali alternative ammettere, entro quando si può modificare, a chi arriva il riepilogo.</p>
            <p>Lo sviluppiamo tra le <Link href="/automazioni-ristoranti">automazioni per ristoranti</Link>: strumenti piccoli che tolgono un passaggio manuale preciso. Può vivere sul <Link href="/siti-web-ristoranti">sito del locale</Link> e affiancare il sistema di prenotazioni per i tavoli di tutti i giorni, come <Link href="/gestionale-ristoranti">Sedia</Link>. Lavoriamo di persona a Torino: se vuoi averla pronta per le prossime tavolate, scrivici e ne parliamo.</p>
            <p>Se le chiamate che ti pesano di più sono quelle di tutti i giorni, guarda anche la guida su <Link href="/blog/telefono-whatsapp-gestionale-prenotazioni">telefono, WhatsApp e gestionale di prenotazioni</Link> e quella per <Link href="/blog/ridurre-no-show-ristorante">ridurre i tavoli che non si presentano</Link>.</p>
          </> },
          { id: "domande-frequenti", title: "Domande frequenti", content: <div className="editorial-faq">{faqItems.map((item) => <details key={item.question}><summary>{item.question}<span>+</span></summary><p>{item.answer}</p></details>)}</div> },
        ]}
        sources={[
          { label: "Regolamento (UE) n. 1169/2011 — Informazioni sugli alimenti ai consumatori", url: "https://eur-lex.europa.eu/legal-content/IT/TXT/?uri=CELEX:32011R1169", note: "Obbligo di indicare le sostanze che provocano allergie o intolleranze anche per gli alimenti non preimballati, come i piatti serviti al ristorante." },
        ]}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageSchema([...faqItems])) }} />
    </>
  );
}
