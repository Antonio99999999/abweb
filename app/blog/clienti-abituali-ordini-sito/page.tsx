import Link from "next/link";
import { BlogArticle } from "@/components/blog-article";
import { articleMetadata } from "@/lib/blog-metadata";
import { faqPageSchema } from "@/lib/schema";
import "../blog.css";

const slug = "clienti-abituali-ordini-sito";
const title = "Clienti abituali: come farli ordinare dal tuo sito";
export const metadata = articleMetadata({
  slug,
  title,
  published: "2026-12-19",
  description: "Come portare i clienti abituali della pizzeria a ordinare dal sito invece che dalle app: punti di contatto, cosa offrire, errori da evitare e come misurare i risultati.",
  ogDescription: "Telefono, banco, cartone, Google e Instagram: dove intercettare chi ti ordina già.",
});

const faqItems = [
  { question: "Devo fare uno sconto per chi ordina dal sito?", answer: "Non è obbligatorio e spesso non serve. Funzionano meglio vantaggi pratici: stessi prezzi del locale, orario di consegna confermato, ritiro senza attesa. Se vuoi offrire uno sconto, controlla prima cosa prevede il contratto con le piattaforme sui prezzi praticati negli altri canali." },
  { question: "Quanto tempo serve per spostare i clienti sul sito?", answer: "È un processo graduale: settimane o mesi, a seconda di quanti clienti abituali hai e di quanto è comodo il tuo sistema. Conviene misurare la quota di ordini diretti ogni settimana e guardare la tendenza, non il singolo giorno." },
  { question: "Posso chiedere ai clienti delle app di ordinare da me?", answer: "Puoi farti trovare facilmente da chi ti cerca e parlare con chi passa in pizzeria o ti telefona. Per i messaggi inseriti negli ordini consegnati dalle piattaforme, invece, verifica prima le condizioni del tuo contratto." },
  { question: "Serve un’app da scaricare?", answer: "No. Per un cliente abituale è più comodo un link che si apre nel browser, senza installare nulla e senza registrazione obbligatoria. Un’app propria ha senso solo per catene con molti locali." },
] as const;

export default function ClientiAbitualiArticle() {
  return (
    <>
      <BlogArticle
        currentSlug={slug}
        category="Ordini online"
        title={title}
        intro="Per portare i clienti abituali a ordinare dal sito servono due cose: intercettarli nei momenti in cui sono già in contatto con la pizzeria (telefono, banco, cartone, Google, Instagram) e rendere l’ordine diretto almeno comodo quanto l’app. Non serve uno sconto aggressivo: servono un link facile, un menù chiaro e un ordine che arriva giusto. I risultati si misurano con la quota settimanale di ordini diretti."
        date="19 dicembre 2026"
        readingTime="10 minuti"
        summary={[
          "I clienti abituali sono quelli su cui la commissione delle app non porta più nulla: sono i primi da spostare.",
          "Si intercettano dove sono già in contatto con te: telefono, banco, cartone, profilo Google, Instagram e sito.",
          "L’ordine dal sito deve essere comodo quanto l’app: menù chiaro, pochi passaggi, nessuna registrazione obbligatoria.",
          "Si misura con la quota di ordini diretti sul totale, settimana per settimana.",
        ]}
        sections={[
          { id: "chi-sono", title: "Chi sono i clienti da spostare", content: <>
            <p>Non tutti i clienti delle app sono uguali. C’è chi ti ha trovato per caso scorrendo l’elenco dei locali, e chi ti ordina ogni venerdì da due anni. Per il primo, la piattaforma ha fatto un lavoro: te l’ha portato. Per il secondo no: ti cerca già per nome, e la commissione la paghi su un cliente che è tuo.</p>
            <p>Sono questi i clienti da cui partire. Di solito li riconosci facilmente: stesso indirizzo, stessi orari, spesso stesse pizze. Se usi più app, guarda gli storici ordini: chi compare più volte al mese è un cliente abituale.</p>
            <p>Il motivo per cui conviene partire da loro è semplice: <strong>non devi convincerli a sceglierti, devi solo convincerli a cambiare strada</strong>. È molto più facile.</p>
          </> },
          { id: "perche-usano-app", title: "Perché oggi usano l’app", content: <>
            <p>Un cliente abituale ordina dall’app per abitudine e per comodità, non perché preferisce pagare di più o dare i suoi dati a una piattaforma. Le ragioni tipiche sono:</p>
            <ul className="editorial-checklist">
              <li>l’app è già sul telefono e ricorda l’indirizzo;</li>
              <li>il menù è leggibile e si ordina in pochi tocchi;</li>
              <li>si vede quando arriva l’ordine;</li>
              <li>al telefono, il venerdì sera, la linea è spesso occupata.</li>
            </ul>
            <p>Ognuno di questi punti è un requisito per il tuo sistema. Se il sito ha un menù in PDF, chiede di registrarsi o non dice a che ora arriva la pizza, il cliente torna all’app al secondo ordine. Sul menù vale lo stesso discorso fatto nella guida al <Link href="/blog/menu-digitale-ristorante">menù digitale</Link>: una pagina web leggibile batte sempre il PDF.</p>
          </> },
          { id: "punti-di-contatto", title: "Dove intercettarli", content: <>
            <p>Il cliente abituale è già in contatto con la pizzeria in molti momenti. Ognuno è un’occasione per dargli il link giusto.</p>
            <h3>Al telefono</h3>
            <p>Chi telefona per ordinare è il cliente perfetto: sta già scegliendo te senza app. Prendi l’ordine come sempre e, alla fine, proponi di mandargli il link per la prossima volta, via SMS o WhatsApp. Una frase basta: “La prossima volta può ordinare da qui, senza aspettare che si liberi la linea”.</p>
            <h3>Al banco</h3>
            <p>Chi ritira in pizzeria aspetta qualche minuto davanti al banco. Un cartello con un QR e una frase chiara funziona meglio di qualsiasi volantino lasciato sul tavolo.</p>
            <h3>Sul cartone della pizza</h3>
            <p>Il cartone resta sul tavolo di casa proprio quando si mangia, cioè quando si pensa al prossimo ordine. Abbiamo dedicato una guida a parte al <Link href="/blog/qr-cartone-pizza-ordini">QR sul cartone</Link>: dove deve portare, come stamparlo e come misurarlo.</p>
            <h3>Sul profilo Google</h3>
            <p>Molti clienti cercano il locale su Google anche quando sanno già cosa ordinare. Il Profilo dell’attività prevede link specifici per gli ordini online: se il pulsante porta solo alle app, stai mandando lì anche chi cercava te. Le linee guida di Google chiedono che il link porti a una pagina dedicata dove l’ordine si possa davvero completare. La <Link href="/blog/profilo-google-ristorante-checklist">checklist del profilo Google</Link> aiuta a tenerlo in ordine, e il lavoro sulla <Link href="/seo-locale-ristoranti">SEO locale</Link> parte proprio da qui.</p>
            <h3>Su Instagram e sul sito</h3>
            <p>Il link per ordinare va nella bio di Instagram e come primo pulsante della home del sito, non in fondo alla pagina. Se il cliente deve cercarlo, ha già perso tempo.</p>
          </> },
          { id: "cosa-offrire", title: "Cosa offrire per farli cambiare", content: <>
            <p>La tentazione è fare uno sconto. A volte funziona, ma non è l’unica leva e non sempre la migliore:</p>
            <ul className="editorial-checklist">
              <li><strong>Prezzi del locale:</strong> sul tuo sito puoi mantenere i prezzi della pizzeria. Detto chiaramente, è già un vantaggio per chi è abituato a quelli dell’app.</li>
              <li><strong>Orario confermato:</strong> il cliente riceve l’ora di consegna o di ritiro e la vede aggiornata se cambia. È ciò che apprezza di più delle app.</li>
              <li><strong>Ritiro senza coda:</strong> per l’asporto, poter arrivare all’ora giusta e trovare la pizza pronta.</li>
              <li><strong>Novità per primi:</strong> la pizza del mese o le serate speciali annunciate a chi ha scelto di ricevere le tue comunicazioni.</li>
            </ul>
            <div className="editorial-callout"><strong>Prima di cambiare i prezzi tra i canali</strong>, rileggi il contratto con le piattaforme: alcune condizioni riguardano i prezzi praticati altrove o il materiale promozionale negli ordini che consegnano loro.</div>
          </> },
          { id: "primo-ordine", title: "Il primo ordine deve andare liscio", content: <>
            <p>Il cliente abituale ti concede una prova. Se il primo ordine dal sito arriva in ritardo o sbagliato, torna all’app e non ci riprova. Per questo contano i dettagli operativi:</p>
            <ol>
              <li>l’ordine deve arrivare in cucina senza essere ricopiato a mano: la <Link href="/blog/stampante-comande-ordini-online">stampa automatica della comanda</Link> evita errori nelle varianti;</li>
              <li>se c’è da spostare l’orario, il cliente deve saperlo subito, non scoprirlo aspettando;</li>
              <li>il riepilogo deve essere chiaro: cosa ha ordinato, quanto paga, come paga.</li>
            </ol>
          </> },
          { id: "misurare", title: "Come misurare se funziona", content: <>
            <p>Basta un numero: la <strong>quota di ordini diretti</strong>, cioè gli ordini dal tuo sito divisi per il totale degli ordini (sito più app), settimana per settimana. Non aspettarti salti: guarda la tendenza su un paio di mesi.</p>
            <p>Se vuoi capire quale punto di contatto funziona meglio, usa un link diverso per ciascuno (cartone, banco, Instagram, Google). Con Google Analytics si fa aggiungendo ai link i parametri di campagna; la guida su come <Link href="/blog/misurare-prenotazioni-sito-ristorante">misurare le prenotazioni dal sito</Link> spiega lo stesso metodo applicato alle prenotazioni.</p>
            <p>Per stimare quanto vale ogni punto di quota guadagnato, usa il <Link href="/ordini-online-pizzerie#calcolatore">calcolatore delle commissioni</Link>.</p>
          </> },
          { id: "errori", title: "Gli errori più comuni", content: <>
            <ul className="editorial-checklist">
              <li><strong>Menù in PDF:</strong> illeggibile sul telefono e impossibile da ordinare.</li>
              <li><strong>Registrazione obbligatoria:</strong> chi deve creare un account per ordinare una margherita torna all’app.</li>
              <li><strong>Link nascosto:</strong> il pulsante “Ordina” deve essere il primo che si vede.</li>
              <li><strong>Orari e zone poco chiari:</strong> se il cliente non sa se consegni nella sua via, non prova.</li>
              <li><strong>Usare i numeri degli ordini per le promozioni:</strong> il numero serve per l’ordine; per le promozioni serve il consenso. Ne parliamo nella guida sulla <Link href="/blog/lista-clienti-pizzeria-gdpr">lista clienti e il GDPR</Link>.</li>
            </ul>
          </> },
          { id: "come-possiamo-aiutare", title: "Come possiamo aiutarti", content: <>
            <p>Realizziamo per le pizzerie un <Link href="/ordini-online-pizzerie">sistema di ricezione ordini senza commissioni</Link>, collegato al sito: menù online con varianti, comanda stampata all’accettazione, orario aggiornato per il cliente e lista clienti con consenso. Se il sito non è ancora pronto a fare da punto di partenza, lo costruiamo insieme: vedi i <Link href="/siti-web-ristoranti">siti web per ristoranti</Link>, e a Torino lavoriamo <Link href="/siti-web-ristoranti-torino">anche di persona</Link>.</p>
          </> },
          { id: "domande-frequenti", title: "Domande frequenti", content: <div className="editorial-faq">{faqItems.map((item) => <details key={item.question}><summary>{item.question}<span>+</span></summary><p>{item.answer}</p></details>)}</div> },
        ]}
        sources={[
          { label: "Google — Linee guida e norme relative ai link dell’attività", url: "https://support.google.com/business/answer/13769188?hl=it", note: "Come funzionano i link per ordinare dal Profilo dell’attività e quali requisiti deve avere la pagina di destinazione." },
          { label: "Google Analytics — Raccogliere i dati delle campagne con URL personalizzati", url: "https://support.google.com/analytics/answer/10917952?hl=it", note: "I parametri utm_source, utm_medium e utm_campaign per distinguere da dove arrivano le visite." },
          { label: "Glovo — Prezzi per i partner in Italia", url: "https://sell.glovoapp.com/it/it/services/pricing/", note: "Commissioni pubblicate per consegna e asporto, utili per stimare quanto vale spostare un ordine." },
        ]}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageSchema([...faqItems])) }} />
    </>
  );
}
