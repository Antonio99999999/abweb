import Link from "next/link";
import { BlogArticle } from "@/components/blog-article";
import { articleMetadata } from "@/lib/blog-metadata";
import { faqPageSchema } from "@/lib/schema";
import "../blog.css";

const slug = "lista-clienti-pizzeria-gdpr";
const title = "Lista clienti e promozioni: cosa può fare una pizzeria";
export const metadata = articleMetadata({
  slug,
  title,
  published: "2026-12-19",
  description: "Come una pizzeria può costruire una lista clienti dagli ordini online e inviare promozioni rispettando GDPR e linee guida del Garante: consenso, soft spam, WhatsApp e revoca.",
  ogDescription: "Consenso, soft spam, WhatsApp e revoca: la lista clienti di una pizzeria nel rispetto del GDPR.",
});

const faqItems = [
  { question: "Posso usare il numero di telefono dell’ordine per mandare promozioni?", answer: "No, non senza consenso. Il numero ti è stato dato per gestire l’ordine. Per inviare promozioni via SMS o WhatsApp serve un consenso specifico, chiesto con una casella separata e facoltativa." },
  { question: "Cos’è il soft spam?", answer: "È un’eccezione prevista dall’articolo 130, comma 4, del Codice privacy: per la sola posta elettronica, puoi scrivere ai tuoi clienti per proporre prodotti o servizi tuoi analoghi a quelli già acquistati, usando l’email ricevuta durante la vendita, a patto di averli informati e che non si siano opposti. Non vale per SMS e WhatsApp." },
  { question: "Posso aggiungere i clienti a un gruppo WhatsApp?", answer: "Solo con il loro consenso. Un gruppo, inoltre, mostra a tutti i partecipanti i numeri degli altri: per le promozioni è più adatta una lista broadcast o un canale, a cui il cliente sceglie di iscriversi." },
  { question: "Le piattaforme di consegna mi danno i contatti dei clienti?", answer: "In generale la relazione con il cliente resta alla piattaforma e i dati che ricevi servono a evadere l’ordine, non a fare promozioni. Verifica cosa prevede il tuo contratto prima di usare qualsiasi dato ricevuto da un’app." },
] as const;

export default function ListaClientiGdprArticle() {
  return (
    <>
      <BlogArticle
        currentSlug={slug}
        category="Ordini online"
        title={title}
        intro="Una pizzeria può costruire una lista clienti dagli ordini online, ma i dati dell’ordine servono all’ordine: per inviare promozioni via SMS o WhatsApp serve un consenso specifico, chiesto con una casella separata e non spuntata. Per l’email esiste l’eccezione del soft spam, limitata a prodotti tuoi analoghi a quelli già acquistati. Il cliente deve poter revocare il consenso in ogni momento, facilmente."
        date="19 dicembre 2026"
        readingTime="10 minuti"
        summary={[
          "Nome, telefono e indirizzo servono a evadere l’ordine: non sono, da soli, un permesso per fare promozioni.",
          "Per SMS e WhatsApp promozionali serve un consenso libero, specifico, documentato e mai con casella già spuntata.",
          "Per l’email c’è il soft spam: solo prodotti tuoi analoghi, solo a chi ha comprato, con possibilità di opporsi.",
          "Una lista piccola ma con consenso vale più di una grande comprata o raccolta male.",
        ]}
        sections={[
          { id: "di-chi-sono", title: "Di chi sono i dati dei clienti", content: <>
            <p>Quando un cliente ordina dal tuo sito, il <strong>titolare del trattamento</strong> dei suoi dati è la tua pizzeria: sei tu a decidere perché e come usarli, e sei tu a doverne rispondere. È il vantaggio di un sistema di ordini tuo: la lista clienti si costruisce nel tuo locale, non in quello di qualcun altro.</p>
            <p>Con le app di consegna, invece, la relazione con il cliente è in genere della piattaforma. I dati che ricevi servono a preparare e consegnare l’ordine. Prima di usarli per qualsiasi altro scopo, leggi cosa prevede il contratto.</p>
            <div className="editorial-callout"><strong>Nota importante:</strong> questa guida riassume regole e linee guida pubbliche per orientarsi. Non è una consulenza legale: per l’informativa privacy e i casi particolari rivolgiti a un professionista.</div>
          </> },
          { id: "dati-ordine", title: "I dati che servono per l’ordine", content: <>
            <p>Per consegnare una pizza ti servono nome, telefono, indirizzo e magari un campanello. Il cliente te li dà per ricevere l’ordine, e puoi usarli per quello: confermare, avvisarlo di un ritardo, trovarlo se il fattorino non trova il civico. Per questo non serve un consenso aggiuntivo.</p>
            <p>Lo stesso numero, però, non diventa automaticamente un contatto per le promozioni. È l’errore più comune: “mi ha lasciato il numero, quindi posso scrivergli”. Non è così.</p>
            <p>Chiedi solo i dati che servono davvero. Una data di nascita, per esempio, non serve a consegnare una pizza: se vuoi usarla per un auguri con omaggio, chiedila come dato facoltativo, spiegando a cosa serve.</p>
          </> },
          { id: "consenso", title: "Il consenso per le promozioni", content: <>
            <p>Secondo le linee guida del Garante sul marketing, per inviare comunicazioni promozionali con strumenti automatizzati (email, SMS, messaggi sulle app come WhatsApp) serve un consenso preventivo. Deve essere:</p>
            <ul className="editorial-checklist">
              <li><strong>Libero:</strong> l’ordine deve funzionare anche se il cliente non lo dà. Non puoi renderlo obbligatorio per ordinare.</li>
              <li><strong>Specifico e informato:</strong> il cliente deve sapere cosa riceverà, su quale canale e da chi.</li>
              <li><strong>Attivo:</strong> una casella già spuntata non è un consenso valido.</li>
              <li><strong>Documentato:</strong> devi poter dimostrare quando e come è stato dato.</li>
            </ul>
            <p>In pratica, nella pagina di ordine basta una casella separata, vuota, con una frase chiara: “Voglio ricevere novità e promozioni della pizzeria via WhatsApp”. Chi la spunta entra nella lista; chi non la spunta ordina lo stesso.</p>
          </> },
          { id: "soft-spam", title: "L’eccezione per l’email: il soft spam", content: <>
            <p>Il Codice privacy prevede un’eccezione, chiamata comunemente soft spam (articolo 130, comma 4). Riguarda <strong>solo la posta elettronica</strong> e permette di scrivere senza consenso preventivo se tutte queste condizioni sono rispettate:</p>
            <ol>
              <li>l’indirizzo email ti è stato dato dal cliente nel contesto di un acquisto;</li>
              <li>proponi prodotti o servizi <strong>tuoi</strong> e <strong>analoghi</strong> a quelli già acquistati;</li>
              <li>il cliente è stato informato, al momento della raccolta e in ogni messaggio, della possibilità di opporsi;</li>
              <li>non si è opposto.</li>
            </ol>
            <p>L’eccezione va letta in modo stretto: non vale per SMS e WhatsApp, non vale per promuovere attività di altri e non vale per chi non ha mai comprato da te. Nel dubbio, chiedere il consenso è sempre la strada più semplice.</p>
          </> },
          { id: "whatsapp", title: "WhatsApp: gruppi, liste e canali", content: <>
            <p>WhatsApp è il canale che i clienti leggono di più, ed è anche quello dove si sbaglia più spesso. Alcune regole pratiche:</p>
            <ul className="editorial-checklist">
              <li><strong>Mai un gruppo con tutti i clienti:</strong> mostra a ciascuno i numeri degli altri.</li>
              <li><strong>Liste broadcast o canali:</strong> il messaggio arriva a ciascuno senza mostrare gli altri contatti. Con le liste broadcast, il messaggio arriva solo a chi ha salvato il tuo numero.</li>
              <li><strong>Solo con consenso:</strong> anche su WhatsApp le promozioni richiedono il consenso preventivo.</li>
            </ul>
          </> },
          { id: "cosa-inviare", title: "Cosa inviare (e quanto spesso)", content: <>
            <p>Una lista clienti funziona se i messaggi sono utili. Chi riceve una promozione al giorno revoca il consenso alla terza. Idee che di solito funzionano:</p>
            <ul>
              <li>la pizza del mese o un impasto nuovo;</li>
              <li>aperture straordinarie, chiusure per ferie, serate speciali;</li>
              <li>orari con meno attesa (“questa sera prima delle 20 consegniamo in 30 minuti”);</li>
              <li>un omaggio per i clienti più fedeli, senza meccanismi complicati.</li>
            </ul>
            <p>Una o due comunicazioni al mese bastano. Meglio poche e attese che tante e ignorate.</p>
          </> },
          { id: "revoca", title: "Revoca e cancellazione", content: <>
            <p>Il cliente deve poter smettere di ricevere messaggi in modo semplice, possibilmente sullo stesso canale: un link nell’email, una risposta “STOP” su WhatsApp. Quando lo chiede, toglilo dalla lista subito, non “dal prossimo mese”.</p>
            <p>Tieni la lista in un unico posto, aggiornata, con la data del consenso. Se usi più strumenti (il sistema ordini, un foglio, il telefono del locale), chi revoca da uno deve sparire da tutti.</p>
          </> },
          { id: "errori", title: "Gli errori da evitare", content: <>
            <ul className="editorial-checklist">
              <li>Usare i numeri degli ordini per mandare promozioni senza consenso.</li>
              <li>Casella del consenso già spuntata o consenso obbligatorio per ordinare.</li>
              <li>Comprare liste di contatti “del quartiere”.</li>
              <li>Gruppi WhatsApp con tutti i clienti dentro.</li>
              <li>Informativa privacy assente o copiata da un altro sito.</li>
            </ul>
          </> },
          { id: "come-lo-facciamo", title: "Come lo impostiamo noi", content: <>
            <p>Nel nostro <Link href="/ordini-online-pizzerie">sistema di ricezione ordini</Link> il consenso al marketing è una casella separata e facoltativa nella pagina dell’ordine: chi la spunta entra nella lista clienti della pizzeria, che puoi esportare quando vuoi. Dominio e hosting sono intestati al locale, quindi i dati restano tuoi. Per far crescere la lista, il primo passo è portare più clienti abituali a ordinare dal sito: ne parliamo in <Link href="/blog/clienti-abituali-ordini-sito">questa guida</Link>. Se vuoi automatizzare l’invio di avvisi e promemoria, guarda le <Link href="/automazioni-ristoranti">automazioni per ristoranti</Link>.</p>
          </> },
          { id: "domande-frequenti", title: "Domande frequenti", content: <div className="editorial-faq">{faqItems.map((item) => <details key={item.question}><summary>{item.question}<span>+</span></summary><p>{item.answer}</p></details>)}</div> },
        ]}
        sources={[
          { label: "Garante privacy — Linee guida in materia di attività promozionale e contrasto allo spam (4 luglio 2013)", url: "https://www.garanteprivacy.it/web/guest/home/docweb/-/docweb-display/docweb/2542348", note: "Consenso per marketing automatizzato (email, SMS, messaggistica come WhatsApp), divieto di caselle preselezionate, soft spam limitato alla posta elettronica." },
          { label: "Garante privacy — Regolamento UE 2016/679 (GDPR)", url: "https://www.garanteprivacy.it/regolamentoue", note: "Testo e materiali del Garante sul Regolamento generale sulla protezione dei dati." },
        ]}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageSchema([...faqItems])) }} />
    </>
  );
}
