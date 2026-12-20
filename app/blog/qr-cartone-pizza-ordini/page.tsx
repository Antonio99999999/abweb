import Link from "next/link";
import { BlogArticle } from "@/components/blog-article";
import { articleMetadata } from "@/lib/blog-metadata";
import { faqPageSchema } from "@/lib/schema";
import "../blog.css";

const slug = "qr-cartone-pizza-ordini";
const title = "QR sul cartone della pizza: come usarlo per gli ordini";
export const metadata = articleMetadata({
  slug,
  title,
  published: "2026-12-19",
  description: "Come usare un QR code sul cartone della pizza per ricevere ordini diretti: dove farlo puntare, come stamparlo perché si legga, cosa scriverci accanto e come misurarlo.",
  ogDescription: "Dove deve portare il QR sul cartone, come stamparlo e come capire quanti ordini porta.",
});

const faqItems = [
  { question: "Meglio un QR “dinamico” di un generatore online?", answer: "Il vantaggio dei QR dinamici è poter cambiare la destinazione dopo la stampa. Lo stesso risultato si ottiene facendo puntare il QR a un indirizzo del tuo sito, come tuosito.it/ordina, che controlli tu. Così non dipendi da un servizio esterno che potrebbe chiudere o chiedere un abbonamento per tenere attivi i codici già stampati." },
  { question: "Quanto deve essere grande il QR?", answer: "Dipende da quanti dati contiene, dalla distanza di lettura e dalla qualità di stampa: un indirizzo corto produce un codice più semplice e leggibile anche piccolo. Il modo più affidabile è stampare una prova sul supporto reale e leggerla con telefoni diversi, anche in luce scarsa." },
  { question: "Posso mettere il QR anche sui cartoni consegnati dalle app?", answer: "Se usi gli stessi cartoni per tutti i canali, verifica prima cosa prevede il contratto con la piattaforma sul materiale promozionale negli ordini che consegna. Un’alternativa è un adesivo da applicare solo sugli ordini di asporto e su quelli consegnati da te." },
  { question: "Il QR deve aprire il menù in PDF?", answer: "No. Deve aprire la pagina da cui si ordina, leggibile sul telefono. Un PDF costringe a ingrandire e non permette di ordinare: il cliente chiude e apre l’app." },
] as const;

export default function QrCartonePizzaArticle() {
  return (
    <>
      <BlogArticle
        currentSlug={slug}
        category="Ordini online"
        title={title}
        intro="Il QR sul cartone della pizza funziona perché arriva al cliente nel momento giusto: a casa, mentre mangia, quando pensa già al prossimo ordine. Per portare ordini deve aprire direttamente la pagina da cui si ordina, puntare a un indirizzo del tuo sito che puoi cambiare, essere stampato con margine bianco e contrasto sufficienti e avere accanto una frase che spiega perché conviene. Un indirizzo diverso per ogni supporto permette di misurare quanti ordini porta."
        date="19 dicembre 2026"
        readingTime="8 minuti"
        summary={[
          "Il cartone resta sul tavolo proprio quando il cliente pensa al prossimo ordine: è il supporto più efficace che una pizzeria ha.",
          "Il QR deve aprire la pagina da cui si ordina, non la home e non un PDF, e puntare a un indirizzo del tuo sito.",
          "Serve un margine bianco intorno al codice (lo standard indica quattro moduli), contrasto alto e una prova di stampa reale.",
          "Con un link diverso per cartone, banco e volantino si capisce quale porta davvero ordini.",
        ]}
        sections={[
          { id: "perche-il-cartone", title: "Perché proprio il cartone", content: <>
            <p>Volantini e biglietti da visita finiscono in un cassetto. Il cartone della pizza, invece, sta sul tavolo per tutta la cena, nelle mani del cliente, nel momento in cui è soddisfatto del tuo prodotto. È la situazione migliore per dirgli: “la prossima volta ordina da qui”.</p>
            <p>C’è un secondo vantaggio: il cartone arriva solo a chi ti ha già scelto. Non stai cercando clienti nuovi, stai trasformando un cliente in un cliente diretto. È il lavoro descritto nella guida su <Link href="/blog/clienti-abituali-ordini-sito">come portare i clienti abituali a ordinare dal sito</Link>, e il QR ne è uno strumento.</p>
          </> },
          { id: "dove-porta", title: "Dove deve portare il QR", content: <>
            <p>Il QR è solo un indirizzo stampato. Quello che conta è la pagina che apre. Tre regole:</p>
            <ol>
              <li><strong>La pagina degli ordini, non la home.</strong> Ogni passaggio in più fa perdere qualcuno. Chi inquadra il codice deve trovarsi davanti il menù da cui ordinare.</li>
              <li><strong>Mai un PDF.</strong> Sul telefono si legge male e non si può ordinare. Ne abbiamo parlato nella guida al <Link href="/blog/menu-digitale-ristorante">menù digitale</Link>.</li>
              <li><strong>Un indirizzo che controlli tu.</strong> Fai puntare il QR a un indirizzo del tuo sito, per esempio tuosito.it/ordina, che poi apre la pagina degli ordini. Se un giorno cambi sistema, aggiorni la destinazione e i cartoni già stampati continuano a funzionare.</li>
            </ol>
            <div className="editorial-callout"><strong>Attenzione ai generatori “gratuiti”.</strong> Alcuni servizi creano QR che passano dai loro server e smettono di funzionare se non paghi un abbonamento. Con migliaia di cartoni stampati, è un rischio che non vale la pena correre.</div>
          </> },
          { id: "stampa", title: "Come stamparlo perché si legga", content: <>
            <p>Un QR che non si legge al primo colpo non viene inquadrato una seconda volta. Gli accorgimenti che contano:</p>
            <ul className="editorial-checklist">
              <li><strong>Margine bianco:</strong> intorno al codice serve una zona libera da scritte e decorazioni. Lo standard del QR code indica quattro moduli (i quadratini che compongono il codice) su ogni lato.</li>
              <li><strong>Contrasto:</strong> codice scuro su fondo chiaro. Il cartone avana va bene se il codice è nero pieno; evita colori tenui e codici chiari su fondo scuro.</li>
              <li><strong>Indirizzo corto:</strong> meno caratteri significano un codice con meno moduli, più grandi e più facili da leggere anche piccoli.</li>
              <li><strong>Posizione:</strong> sul coperchio, lontano da pieghe e bordi, dove non si macchia aprendo la scatola.</li>
              <li><strong>Prova sul supporto vero:</strong> il cartone ondulato stampa meno preciso della carta. Fai una prova e leggila con telefoni diversi, anche con poca luce. Se la stampa diretta non regge, usa un adesivo.</li>
            </ul>
          </> },
          { id: "testo", title: "Cosa scrivere accanto al codice", content: <>
            <p>Un QR da solo non dice niente. Accanto serve una frase che spieghi cosa succede e perché conviene. Esempi:</p>
            <ul>
              <li>“Ordina la prossima pizza dal nostro sito: stessi prezzi del locale, senza app.”</li>
              <li>“Inquadra e ordina: ti diciamo noi a che ora arriva.”</li>
              <li>“Ritiro senza coda: ordina da qui e passa all’ora che scegli.”</li>
            </ul>
            <p>Scrivi anche l’indirizzo in chiaro sotto il codice. Qualcuno preferisce digitarlo, e serve se la stampa del QR si rovina.</p>
          </> },
          { id: "misurare", title: "Come capire quanti ordini porta", content: <>
            <p>Il modo più semplice è usare un <strong>indirizzo diverso per ogni supporto</strong>: uno per il cartone, uno per il banco, uno per il volantino. Tutti portano alla stessa pagina degli ordini, ma sai da dove arriva ogni visita.</p>
            <p>Se il sito usa Google Analytics, si ottiene aggiungendo all’indirizzo i parametri di campagna: per esempio <code>utm_source=cartone</code>, <code>utm_medium=qr</code> e <code>utm_campaign=ordini-diretti</code>. Google mette a disposizione uno strumento per generarli.</p>
            <p>Dopo qualche settimana confronta le visite da QR con la crescita degli ordini diretti. Il calcolo del valore economico è lo stesso delle commissioni risparmiate: lo trovi nel <Link href="/ordini-online-pizzerie#calcolatore">calcolatore</Link>.</p>
          </> },
          { id: "piattaforme", title: "Cartoni e ordini delle piattaforme", content: <>
            <p>Molte pizzerie usano gli stessi cartoni per tutti gli ordini, compresi quelli consegnati dalle app. Prima di stampare un invito a ordinare dal tuo sito su ogni scatola, verifica cosa prevede il contratto con la piattaforma sul materiale promozionale negli ordini che consegna.</p>
            <p>Se ci sono limiti, la soluzione è un adesivo da applicare solo su asporto e consegne tue, oppure un biglietto da inserire solo in quegli ordini.</p>
          </> },
          { id: "altri-supporti", title: "Gli altri posti dove metterlo", content: <>
            <ul className="editorial-checklist">
              <li><strong>Banco e vetrina:</strong> per chi aspetta l’asporto e per chi passa davanti a locale chiuso.</li>
              <li><strong>Tavoli:</strong> se hai sala, chi mangia da te è un potenziale cliente per l’asporto.</li>
              <li><strong>Volantini:</strong> utili nel quartiere, ma con un indirizzo diverso da quello del cartone, per misurarli separatamente.</li>
            </ul>
            <p>Il QR funziona solo se dall’altra parte c’è un sistema che riceve l’ordine bene. Noi realizziamo il <Link href="/ordini-online-pizzerie">sistema di ordini senza commissioni</Link> per pizzerie e prepariamo anche le grafiche con QR per cartoni e volantini. Se il sito non c’è ancora, si parte da un <Link href="/siti-web-ristoranti">sito per il ristorante</Link>.</p>
          </> },
          { id: "domande-frequenti", title: "Domande frequenti", content: <div className="editorial-faq">{faqItems.map((item) => <details key={item.question}><summary>{item.question}<span>+</span></summary><p>{item.answer}</p></details>)}</div> },
        ]}
        sources={[
          { label: "DENSO WAVE — Struttura del QR code", url: "https://www.qrcode.com/en/howto/code.html", note: "Sito dell’azienda che ha inventato il QR code: indica una zona di rispetto (quiet zone) di quattro moduli intorno al simbolo." },
          { label: "Google Analytics — Raccogliere i dati delle campagne con URL personalizzati", url: "https://support.google.com/analytics/answer/10917952?hl=it", note: "Parametri di campagna per distinguere le visite che arrivano da cartone, banco e volantini." },
        ]}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageSchema([...faqItems])) }} />
    </>
  );
}
