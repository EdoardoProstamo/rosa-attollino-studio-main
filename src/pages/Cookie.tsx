import { ScrollReveal } from "@/components/ScrollReveal";

export default function Cookie() {
  return (
    <>
      <title>Cookie Policy – Studio di Psicoterapia Roma | Dott.ssa Rosa Attollino</title>

      <section
        className="pt-32 pb-12"
        style={{ background: "var(--hero-gradient)" }}
        aria-labelledby="cookie-heading"
      >
        <div className="max-w-3xl mx-auto px-6">
          <ScrollReveal>
            <span className="section-label">Informativa</span>
            <h1
              id="cookie-heading"
              className="text-4xl mt-2 mb-4"
              style={{ fontFamily: "Georgia, serif" }}
            >
              Cookie Policy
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
            <h2>1. Cosa sono i cookie</h2>
            <p>
              I cookie sono piccoli file di testo che i siti web visitati dall'utente inviano al
              suo terminale (computer, tablet, smartphone), dove vengono memorizzati per essere
              ritrasmessi agli stessi siti in occasione di visite successive.
            </p>

            <h2>2. Cookie utilizzati da questo sito</h2>
            <p>
              Questo sito web utilizza esclusivamente cookie tecnici, necessari al corretto
              funzionamento delle pagine. Non vengono utilizzati cookie di profilazione, di
              tracciamento né cookie di terze parti a fini analitici o pubblicitari.
            </p>

            <h3>Cookie tecnici</h3>
            <p>
              I cookie tecnici sono indispensabili per la navigazione e per usufruire delle
              funzionalità del sito. Senza di essi, il sito non può funzionare correttamente.
              La loro installazione non richiede il consenso dell'utente (art. 122, comma 1,
              D.Lgs. 196/2003 come modificato dal D.Lgs. 101/2018).
            </p>
            <ul>
              <li>
                <strong>Cookie di sessione:</strong> memorizzano temporaneamente le informazioni
                di navigazione. Vengono eliminati alla chiusura del browser.
              </li>
              <li>
                <strong>Cookie di preferenza:</strong> memorizzano le scelte dell'utente
                (es. lingua, preferenze di visualizzazione).
              </li>
            </ul>

            <h2>3. Cookie di terze parti</h2>
            <p>
              Questo sito non installa cookie di terze parti. Non sono presenti plugin di social
              network, sistemi di analisi del traffico di terze parti né sistemi pubblicitari.
            </p>

            <h2>4. Come disabilitare i cookie</h2>
            <p>
              L'utente può gestire le preferenze relative ai cookie attraverso le impostazioni
              del proprio browser. Di seguito i link alle guide per i principali browser:
            </p>
            <ul>
              <li>
                <a
                  href="https://support.google.com/chrome/answer/95647"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Google Chrome
                </a>
              </li>
              <li>
                <a
                  href="https://support.mozilla.org/it/kb/Attivare%20e%20disattivare%20i%20cookie"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Mozilla Firefox
                </a>
              </li>
              <li>
                <a
                  href="https://support.apple.com/it-it/guide/safari/sfri11471/mac"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Apple Safari
                </a>
              </li>
              <li>
                <a
                  href="https://support.microsoft.com/it-it/windows/eliminare-e-gestire-i-cookie"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Microsoft Edge
                </a>
              </li>
            </ul>
            <p>
              Si ricorda che la disabilitazione dei cookie tecnici potrebbe compromettere il
              corretto funzionamento del sito.
            </p>

            <h2>5. Titolare del trattamento</h2>
            <p>
              Per informazioni sul trattamento dei dati personali, si rimanda alla{" "}
              <a href="/privacy">Privacy Policy</a>. Il Titolare del trattamento è la Dott.ssa
              Rosa Attollino, Via Fonteiana, 85 – 00152 Roma (RM) –{" "}
              <a href="mailto:attolino.rosa@gmail.com">attolino.rosa@gmail.com</a>.
            </p>

            <h2>6. Aggiornamenti</h2>
            <p>
              La presente Cookie Policy può essere aggiornata in qualsiasi momento, per tenere
              conto di eventuali modifiche normative o tecnologiche. La versione vigente è sempre
              disponibile su questa pagina.
            </p>
          </ScrollReveal>
        </div>
      </main>
    </>
  );
}
