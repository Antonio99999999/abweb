import Link from "next/link";
import { BlogArticle } from "@/components/blog-article";
import { articleMetadata } from "@/lib/blog-metadata";
import { faqPageSchema } from "@/lib/schema";
import "../blog.css";

const slug = "stampante-comande-ordini-online";
const title = "Stampante comande per ordini online: cosa serve";
export const metadata = articleMetadata({
  slug,
  title,
  published: "2026-12-19",
  description: "Stampante termica, collegamento, stampa automatica e contenuto della comanda: cosa serve a una pizzeria perché gli ordini online arrivino in cucina senza errori.",
  ogDescription: "Stampante termica, collegamento e contenuto della comanda per gli ordini online.",
});

const faqItems = [
  { question: "Posso stampare le comande dal browser del computer?", answer: "Sì, ma ogni stampa apre la finestra di dialogo e qualcuno deve confermarla. Per la stampa automatica all’accettazione serve un collegamento diretto tra il sistema degli ordini e la stampante, che non passi dalla finestra di stampa del browser." },
  { question: "La comanda stampata vale come scontrino?", answer: "No. La comanda è un promemoria per la cucina. Gli obblighi fiscali, come il documento commerciale emesso con il registratore telematico, restano gli stessi di qualsiasi vendita: verifica con il tuo commercialista come gestire gli ordini online." },
  { question: "58 o 80 millimetri?", answer: "Per le comande è più pratica la carta da 80 mm: più caratteri per riga, varianti e note leggibili senza andare a capo di continuo. La 58 mm va bene per scontrini brevi, meno per ordini con molte modifiche." },
  { question: "Cosa succede se la stampante si blocca?", answer: "L’ordine non si perde: resta nel pannello degli ordini, che deve avvisare con un suono. La stampante è una comodità per la cucina, il pannello è il registro. Tieni sempre un rotolo di scorta vicino." },
] as const;

export default function StampanteComandeArticle() {
  return (
    <>
      <BlogArticle
        currentSlug={slug}
        category="Ordini online"
        title={title}
        intro="Per gestire gli ordini online in pizzeria serve una stampante termica per comande, meglio da 80 mm, collegata in modo stabile (rete via cavo o Wi-Fi) e un sistema che stampi la comanda da solo quando l’ordine viene accettato. La stampa dal browser chiede ogni volta una conferma, quindi non basta. La comanda deve mettere in evidenza tipo di ordine, orario e varianti, e non sostituisce i documenti fiscali."
        date="19 dicembre 2026"
        readingTime="9 minuti"
        summary={[
          "In cucina si lavora sulla carta: la comanda stampata evita di ricopiare gli ordini e sbagliare le varianti.",
          "Serve una stampante termica, meglio da 80 mm, collegata via rete o Wi-Fi; niente inchiostro da cambiare.",
          "La stampa automatica non si fa dal browser: serve un collegamento diretto tra sistema ordini e stampante.",
          "La comanda non è un documento fiscale e l’ordine deve restare nel pannello anche se la stampante si blocca.",
        ]}
        sections={[
          { id: "perche-stampare", title: "Perché stampare le comande", content: <>
            <p>Il venerdì sera nessuno, al forno, ha le mani libere per guardare un tablet. In pizzeria la cucina lavora su foglietti: si leggono di colpo, si appendono, si spuntano. Un ordine online che arriva solo su uno schermo deve essere ricopiato a mano, e ogni ricopiatura è un’occasione per dimenticare una variante.</p>
            <p>La stampa automatica risolve questo passaggio: quando accetti l’ordine, la comanda esce già scritta, uguale a quella che ha compilato il cliente. È il motivo per cui la consideriamo una funzione di base di un <Link href="/ordini-online-pizzerie">sistema di ordini per pizzerie</Link>, non un accessorio.</p>
          </> },
          { id: "stampante-termica", title: "Quale stampante serve", content: <>
            <p>Per le comande si usano <strong>stampanti termiche</strong>: scrivono scaldando una carta speciale, quindi non hanno inchiostro né nastri da cambiare. Sono veloci, silenziose e reggono bene l’uso continuo.</p>
            <ul className="editorial-checklist">
              <li><strong>Larghezza della carta:</strong> 80 mm è lo standard per le comande, con spazio per varianti e note. La 58 mm è più compatta ma va a capo spesso.</li>
              <li><strong>Taglio automatico:</strong> la comanda esce già staccata, senza strappi storti.</li>
              <li><strong>Collegamento:</strong> la rete via cavo è la più stabile in cucina; il Wi-Fi è comodo se il router è vicino; USB e Bluetooth vincolano la stampante a un solo dispositivo.</li>
              <li><strong>Linguaggio di stampa:</strong> la maggior parte delle stampanti per comande usa i comandi ESC/POS, nati con le stampanti Epson e diventati uno standard di fatto. Conta perché il sistema degli ordini deve saper “parlare” con la stampante.</li>
            </ul>
            <div className="editorial-callout"><strong>Un consiglio pratico:</strong> meglio un solo modello di stampante, provato e configurato, che una lista di modelli “compatibili”. Quando qualcosa non va alle 21, sapere esattamente cosa c’è sul bancone fa risparmiare tempo.</div>
          </> },
          { id: "stampa-automatica", title: "Perché dal browser non basta", content: <>
            <p>Molti sistemi di ordini sono pagine web. Dal browser si può stampare, ma ogni volta si apre la finestra di dialogo e qualcuno deve premere “Stampa”: è una protezione dei browser, che non lasciano a un sito la possibilità di stampare da solo.</p>
            <p>Per una stampa davvero automatica serve un collegamento diretto. Le strade più comuni sono tre:</p>
            <ol>
              <li>una stampante di rete che riceve le comande direttamente dal sistema degli ordini;</li>
              <li>un piccolo programma sul computer o tablet del locale che riceve gli ordini e li invia alla stampante;</li>
              <li>una stampante con un servizio cloud del produttore, che scarica le comande da internet.</li>
            </ol>
            <p>La scelta dipende dal locale: dove sta il router, che dispositivo c’è al banco, quanto è stabile la connessione. È una delle cose che conviene vedere di persona.</p>
          </> },
          { id: "cosa-scrivere", title: "Cosa deve esserci sulla comanda", content: <>
            <p>Una comanda per ordini online deve rispondere in un colpo d’occhio a tre domande: <strong>cosa, per quando, come</strong>. In ordine di importanza:</p>
            <ul className="editorial-checklist">
              <li><strong>Tipo e orario:</strong> “CONSEGNA 20:40” o “RITIRO 21:00”, in grande, in cima. Se l’orario è stato spostato all’accettazione, deve comparire quello nuovo.</li>
              <li><strong>Numero dell’ordine:</strong> per ritrovarlo nel pannello e al telefono.</li>
              <li><strong>Prodotti e varianti:</strong> una riga per prodotto, con le modifiche ben separate (“senza mozzarella”, “+ bufala”).</li>
              <li><strong>Note e allergie:</strong> evidenziate, non in fondo in piccolo.</li>
              <li><strong>Pagamento:</strong> già pagato o da incassare alla consegna, con il totale.</li>
              <li><strong>Indirizzo e telefono:</strong> solo per le consegne, per il fattorino.</li>
            </ul>
            <p>Per le allergie, la comanda è solo l’ultimo anello: le informazioni sugli allergeni vanno date correttamente già nel menù. Ne parliamo nella guida sul <Link href="/blog/senza-glutine-menu-ristorante">senza glutine nel menù</Link>.</p>
          </> },
          { id: "carta", title: "La carta termica", content: <>
            <p>La carta termica scurisce con il calore e sbiadisce con la luce: tienila lontano dal forno e al riparo dal sole, e non usarla per documenti da conservare a lungo.</p>
            <p>Dal 2 gennaio 2020 nell’Unione europea la carta termica non può contenere bisfenolo A in concentrazione pari o superiore allo 0,02% in peso: la restrizione è stata introdotta per proteggere soprattutto chi maneggia scontrini tutto il giorno. Comprando rotoli da fornitori europei affidabili il problema non si pone, ma vale la pena controllarlo sui rotoli molto economici.</p>
          </> },
          { id: "non-e-scontrino", title: "La comanda non è uno scontrino", content: <>
            <p>La comanda serve alla cucina. Non sostituisce il documento commerciale emesso con il registratore telematico né gli altri adempimenti fiscali, che restano quelli di qualsiasi vendita del locale. Il modo di gestire gli ordini online, soprattutto con pagamento alla consegna, va concordato con il commercialista.</p>
          </> },
          { id: "imprevisti", title: "Quando qualcosa non va", content: <>
            <ul className="editorial-checklist">
              <li><strong>L’ordine resta nel pannello:</strong> la stampante è una comodità, il pannello è il registro. Se la carta finisce, nessun ordine si perde.</li>
              <li><strong>Avviso sonoro:</strong> il pannello deve avvisare con un suono quando arriva un ordine, così ci si accorge anche se la stampante è ferma.</li>
              <li><strong>Rotolo di scorta:</strong> sempre a portata di mano, non in magazzino.</li>
              <li><strong>Ristampa:</strong> deve essere possibile ristampare una comanda dal pannello con un tocco.</li>
            </ul>
          </> },
          { id: "cosa-includiamo", title: "Come lo gestiamo noi", content: <>
            <p>Nel nostro <Link href="/ordini-online-pizzerie">sistema di ricezione ordini senza commissioni</Link> la stampante termica è compresa nel prezzo: la scegliamo noi, la configuriamo in pizzeria e la comanda esce da sola quando accetti l’ordine. Lavoriamo di persona a Torino. Se vuoi collegare anche altri passaggi del lavoro quotidiano, dai messaggi ai promemoria, guarda le <Link href="/automazioni-ristoranti">automazioni per ristoranti</Link>.</p>
          </> },
          { id: "domande-frequenti", title: "Domande frequenti", content: <div className="editorial-faq">{faqItems.map((item) => <details key={item.question}><summary>{item.question}<span>+</span></summary><p>{item.answer}</p></details>)}</div> },
        ]}
        sources={[
          { label: "Regolamento (UE) 2016/2235 — Bisfenolo A nella carta termica", url: "https://eur-lex.europa.eu/legal-content/IT/TXT/?uri=CELEX:32016R2235", note: "Modifica dell’allegato XVII del regolamento REACH: dal 2 gennaio 2020 limite dello 0,02% in peso di bisfenolo A nella carta termica." },
          { label: "Agenzia delle Entrate — Fatture e corrispettivi", url: "https://www.agenziaentrate.gov.it/portale/web/guest/schede/comunicazioni/fatture-e-corrispettivi", note: "Riferimenti ufficiali su memorizzazione e invio telematico dei corrispettivi." },
        ]}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageSchema([...faqItems])) }} />
    </>
  );
}
