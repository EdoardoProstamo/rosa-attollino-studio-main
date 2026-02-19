import { ScrollReveal } from "@/components/ScrollReveal";

export default function Privacy() {
  return (
    <>
      <title>Privacy Policy – Studio di Psicoterapia Roma | Dott.ssa Rosa Attollino</title>

      <section
        className="pt-32 pb-12"
        style={{ background: "var(--hero-gradient)" }}
        aria-labelledby="privacy-heading"
      >
        <div className="max-w-3xl mx-auto px-6">
          <ScrollReveal>
            <span className="section-label">Informativa</span>
            <h1
              id="privacy-heading"
              className="text-4xl mt-2 mb-4"
              style={{ fontFamily: "Georgia, serif" }}
            >
              Privacy Policy
            </h1>
            <p className="text-sm" style={{ color: "hsl(var(--muted-foreground))" }}>
              Ultimo aggiornamento: febbraio 2026
            </p>
          </ScrollReveal>
        </div>
      </section>

      <main className="py-12 pb-24">
        <div className="max-w-3xl mx-auto px-6 legal-content">
          <ScrollReveal>
            <h2>1. Titolare del trattamento</h2>
            <p>
              Il Titolare del trattamento è la Dott.ssa Rosa Attollino, con studio in Via
              Fonteiana, 85 – 00152 Roma (RM), Italia. Contatto:
              <a href="mailto:attolino.rosa@gmail.com"> attolino.rosa@gmail.com</a> –
              Tel. <a href="tel:+393924002924">+39 392 400 2924</a>.
            </p>

            <h2>2. Tipologie di dati trattati</h2>
            <p>
              Nell'ambito dell'attività professionale, possono essere raccolti i seguenti dati:
            </p>
            <ul>
              <li>Dati identificativi (nome, cognome, data di nascita, residenza).</li>
              <li>Dati di contatto (indirizzo email, numero di telefono).</li>
              <li>
                Dati relativi alla salute (anamnesi, informazioni cliniche e psicologiche),
                qualificati come dati particolari ai sensi dell'art. 9 GDPR.
              </li>
            </ul>

            <h2>3. Finalità e base giuridica del trattamento</h2>
            <p>I dati vengono trattati per le seguenti finalità:</p>
            <ul>
              <li>
                <strong>Erogazione del servizio terapeutico</strong> – base giuridica: necessità
                contrattuale (art. 6, par. 1, lett. b GDPR) e, per i dati sulla salute, consenso
                esplicito (art. 9, par. 2, lett. a GDPR).
              </li>
              <li>
                <strong>Adempimento di obblighi di legge</strong> – base giuridica: obbligo
                legale (art. 6, par. 1, lett. c GDPR).
              </li>
              <li>
                <strong>Gestione amministrativa</strong> (fatturazione, contabilità) – base
                giuridica: obbligo legale.
              </li>
            </ul>

            <h2>4. Riservatezza e segreto professionale</h2>
            <p>
              I dati raccolti nell'ambito del percorso terapeutico sono coperti dal segreto
              professionale ai sensi dell'art. 622 c.p. e del Codice Deontologico degli Psicologi
              Italiani. Nessuna informazione relativa alla persona verrà divulgata a terzi, salvo
              espresso consenso scritto o nei casi previsti dalla legge.
            </p>

            <h2>5. Modalità di trattamento e conservazione</h2>
            <p>
              I dati sono trattati in forma cartacea e/o informatica, con misure di sicurezza
              adeguate a garantirne la riservatezza e l'integrità. I dati clinici sono conservati
              per un periodo non inferiore a 10 anni dalla conclusione del percorso terapeutico,
              salvo diversi obblighi normativi.
            </p>

            <h2>6. Comunicazione a terzi</h2>
            <p>
              I dati non vengono comunicati a terzi, ceduti né diffusi, ad eccezione degli
              eventuali soggetti cui la comunicazione è imposta dalla legge.
            </p>

            <h2>7. Diritti dell'interessato</h2>
            <p>
              Ai sensi degli artt. 15–22 GDPR, l'interessato ha diritto di:
            </p>
            <ul>
              <li>Accedere ai propri dati personali.</li>
              <li>Richiederne la rettifica o la cancellazione nei limiti consentiti dalla legge.</li>
              <li>Opporsi al trattamento o richiederne la limitazione.</li>
              <li>Ricevere i dati in formato strutturato (portabilità).</li>
              <li>Revocare il consenso in qualsiasi momento, senza pregiudizio per i trattamenti già effettuati.</li>
              <li>Proporre reclamo all'Autorità Garante per la Protezione dei Dati Personali.</li>
            </ul>
            <p>
              Per esercitare tali diritti, è possibile contattare il Titolare ai recapiti
              indicati al punto 1.
            </p>

            <h2>8. Cookie</h2>
            <p>
              Per informazioni sull'utilizzo dei cookie, si rimanda alla{" "}
              <a href="/cookie">Cookie Policy</a>.
            </p>

            <h2>9. Aggiornamenti</h2>
            <p>
              La presente informativa può essere aggiornata in qualsiasi momento. La versione
              più recente è sempre disponibile su questo sito.
            </p>
          </ScrollReveal>
        </div>
      </main>
    </>
  );
}
