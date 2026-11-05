import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { BUSINESS } from "@/lib/business";
import { caseStudies } from "@/lib/case-studies";
import { breadcrumbSchema } from "@/lib/breadcrumb";
import { faqPageSchema } from "@/lib/schema";

const canonical = "https://www.abagenziaweb.it/siti-web-ricettivita";
const title = "Siti web per case vacanza, B&B e strutture ricettive";
const description = "Creiamo siti web per case vacanza, B&B e strutture ricettive: calendario di disponibilità sempre aggiornato, richieste dirette senza commissioni OTA e, quando serve, un gestionale su misura.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical },
  openGraph: { type: "website", locale: "it_IT", title: `${title} | AB Web Agency`, description, url: canonical, images: [{ url: `${canonical}/opengraph-image`, width: 1200, height: 630, alt: title }] },
  twitter: { card: "summary_large_image", title: `${title} | AB Web Agency`, description, images: [`${canonical}/opengraph-image`] },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Sviluppo siti web per strutture ricettive",
  name: title,
  description,
  provider: { "@type": "ProfessionalService", name: BUSINESS.name, url: BUSINESS.url },
  areaServed: BUSINESS.areaServed,
  url: canonical,
};

const breadcrumb = breadcrumbSchema([
  { name: "Home", url: BUSINESS.url },
  { name: "Servizi", url: `${BUSINESS.url}/servizi` },
  { name: "Siti web per strutture ricettive", url: canonical },
]);

const corteHouse = caseStudies.find((cs) => cs.slug === "corte-house")!;

const included = [
  { num: "01", title: "Calendario pubblico", text: "Sempre aggiornato e collegato al gestionale, se presente: niente date sbagliate o doppie richieste per lo stesso periodo." },
  { num: "02", title: "Richiesta diretta", text: "Modulo o messaggio WhatsApp precompilato, senza passare da un portale e senza pagamento online obbligato." },
  { num: "03", title: "Sito bilingue", text: "Italiano e inglese, quando la struttura accoglie anche ospiti internazionali." },
  { num: "04", title: "SEO locale", text: "Struttura, contenuti e dati tecnici pensati per chi cerca una struttura nella tua zona." },
  { num: "05", title: "Gestionale su misura", text: "Quando il flusso lo richiede: calendario, pagamenti tramite bonifico, utenti e cronologia in un'unica area riservata." },
  { num: "06", title: "Velocità e accessibilità", text: "Core Web Vitals, HTML semantico e navigazione da tastiera, lo stesso standard di tutti i nostri siti." },
] as const;

const faqItems = [
  { question: "Il sito include hosting e dominio?", answer: "Dipende dal progetto: lo definiamo insieme in fase di preventivo, in base a cosa hai già attivo e cosa serve alla tua struttura." },
  { question: "Serve per forza un gestionale personalizzato?", answer: "No. Dipende dalla complessità del calendario e delle richieste che ricevi: lo valutiamo insieme, senza aggiungere strumenti che non userai davvero." },
  { question: "Posso avere un sito bilingue?", answer: "Sì: italiano e inglese fanno parte del progetto quando la struttura accoglie ospiti internazionali, come per Corte House." },
  { question: "Gestite anche strutture con un solo immobile?", answer: "Sì: il nostro caso studio, Corte House, è una casa vacanze con un solo immobile a Druento, vicino a Torino." },
  { question: "In quanto tempo posso avere il sito online?", answer: "Un progetto focalizzato richiede tipicamente 4–8 settimane. Prima definiamo sempre obiettivi, priorità e materiale disponibile." },
] as const;

const faqSchema = faqPageSchema(faqItems.map(({ question, answer }) => ({ question, answer })));

export default function SitiWebRicettivita() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <section className="page-hero shell">
          <p className="eyebrow">SITI WEB PER L&apos;ACCOGLIENZA</p>
          <h1>Siti web per case vacanza, B&amp;B e strutture ricettive</h1>
          <p>Un sito che mostra davvero la disponibilità, non un modulo di contatto scollegato dal calendario.</p>
          <div className="case-proof-copy" style={{ marginTop: 8 }}>
            <ul>
              <li>Calendario di disponibilità pubblico e sempre aggiornato</li>
              <li>Richieste dirette, senza commissioni dei portali OTA</li>
              <li>Sito bilingue per ospiti internazionali</li>
              <li>Gestionale su misura, quando serve</li>
            </ul>
          </div>
          <div className="hero-actions" style={{ marginTop: 28 }}>
            <Link className="button" href="/preventivo">Calcola il tuo investimento <span aria-hidden>→</span></Link>
            <Link className="text-link" href="/contatti">Parliamone insieme <span aria-hidden>→</span></Link>
          </div>
        </section>

        <section className="section shell">
          <div className="section-intro">
            <p className="eyebrow">IL PROBLEMA</p>
            <h2>Tra portali OTA e calendari scollegati, si perde il controllo delle prenotazioni.</h2>
          </div>
          <div className="problem-grid">
            <article><span>01</span><h3>Commissioni che si accumulano</h3><p>Ogni prenotazione tramite portale ha un costo fisso, anche quando l&apos;ospite ti avrebbe trovato comunque.</p></article>
            <article><span>02</span><h3>Calendario scollegato dal sito</h3><p>Un modulo di contatto senza disponibilità reale genera richieste per date già occupate.</p></article>
            <article><span>03</span><h3>Comunicazione dispersa</h3><p>Richieste su WhatsApp, email e portali diversi, senza una cronologia unica da controllare.</p></article>
          </div>
        </section>

        <section className="section shell">
          <div className="section-intro">
            <p className="eyebrow">COSA INCLUDE</p>
            <h2>Un sito pensato per chi prenota, non solo per chi guarda</h2>
          </div>
          <div className="problem-grid">
            {included.map((p) => <article key={p.num}><span>{p.num}</span><h3>{p.title}</h3><p>{p.text}</p></article>)}
          </div>
        </section>

        <section className="fit-section" data-reveal>
          <div className="shell fit-grid">
            <div>
              <p className="eyebrow">PER CHI È</p>
              <h2>Non cerchi solo un sito: vuoi ricevere prenotazioni dirette senza perdere il controllo del calendario.</h2>
              <p>È il momento giusto se dipendi troppo dai portali OTA, o se gestire richieste e calendario a mano ti porta via tempo che vorresti dedicare agli ospiti.</p>
            </div>
            <ul>
              <li><span>✓</span>Vuoi ridurre la dipendenza dai portali con commissione.</li>
              <li><span>✓</span>Vuoi un calendario che non sbaglia mai le date disponibili.</li>
              <li><span>✓</span>Vuoi una struttura digitale su misura per come lavori davvero.</li>
            </ul>
            <Link className="text-link fit-link" href="/contatti">Parliamone insieme <span aria-hidden>→</span></Link>
          </div>
        </section>

        <section className="section case-section">
          <div className="shell case-card">
            <div>
              <p className="eyebrow">CASO STUDIO</p>
              <h2>{corteHouse.client}: sito, calendario e gestionale su misura per una casa vacanze vicino a Torino.</h2>
              <p>{corteHouse.summary}</p>
              <Link className="button button-light" href="/casi-studio/corte-house">Guarda il caso studio <span aria-hidden>→</span></Link>
            </div>
            <div className="guide-preview">
              <span>CORTE<br />HOUSE</span>
              <small>Caso studio<br />ricettività</small>
              <b>0<br /><em>commissioni</em></b>
            </div>
          </div>
        </section>

        <section className="section shell faq">
          <div className="section-intro">
            <p className="eyebrow">DOMANDE FREQUENTI</p>
            <h2>Le risposte prima di scegliere.</h2>
          </div>
          <div>
            {faqItems.map((item) => <details key={item.question}><summary>{item.question}<span>+</span></summary><p>{item.answer}</p></details>)}
          </div>
        </section>

        <section className="final-cta">
          <div className="shell">
            <p className="eyebrow">IL PROSSIMO PASSO</p>
            <h2>Raccontaci la tua struttura.<br />Diamo forma al percorso.</h2>
            <Link className="button button-light" href="/preventivo">Calcola il tuo investimento <span aria-hidden>→</span></Link>
          </div>
        </section>
      </main>
      <SiteFooter />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </>
  );
}
