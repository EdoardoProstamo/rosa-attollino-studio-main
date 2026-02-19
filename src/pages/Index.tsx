import { Link } from "react-router-dom";
import { ScrollReveal } from "@/components/ScrollReveal";
import heroImg from "@/assets/hero-studio.jpg";
import chiSonoImg from "@/assets/studio-chi-sono.jpg";
import ctaImg from "@/assets/cta-studio.jpg";

const SERVIZI_PREVIEW = [
  {
    titolo: "Psicoterapia individuale",
    descrizione:
      "Un percorso terapeutico personalizzato per esplorare le difficoltà personali, comprendere i propri schemi emotivi e sviluppare risorse interiori durature.",
    href: "/servizi#psicoterapia-individuale",
  },
  {
    titolo: "Supporto psicologico",
    descrizione:
      "Uno spazio di ascolto professionale per attraversare momenti di difficoltà, crisi o cambiamento con il supporto di una figura specializzata.",
    href: "/servizi#supporto-psicologico",
  },
  {
    titolo: "Gestione ansia e stress",
    descrizione:
      "Strumenti clinici e approcci basati sulle evidenze per riconoscere, comprendere e gestire le manifestazioni di ansia e stress cronico.",
    href: "/servizi#ansia-stress",
  },
  {
    titolo: "Benessere emotivo",
    descrizione:
      "Percorsi orientati al rafforzamento dell'equilibrio emotivo, dell'autostima e della qualità delle relazioni interpersonali.",
    href: "/servizi#benessere-emotivo",
  },
  {
    titolo: "Consulenza psicologica",
    descrizione:
      "Colloqui di valutazione e orientamento per comprendere il proprio disagio e individuare il percorso di supporto più adeguato.",
    href: "/servizi#consulenza",
  },
];

const PUNTI_FORZA = [
  {
    titolo: "Formazione specialistica",
    testo:
      "Percorso accademico e formazione post-laurea in psicoterapia con aggiornamento continuo secondo le più recenti evidenze cliniche.",
  },
  {
    titolo: "Riservatezza assoluta",
    testo:
      "Il segreto professionale e la tutela della privacy sono principi fondamentali di ogni relazione terapeutica, garantiti per legge e per etica.",
  },
  {
    titolo: "Ambiente accogliente",
    testo:
      "Lo studio è progettato per offrire un contesto riservato, confortevole e privo di distrazioni, favorendo apertura e fiducia.",
  },
  {
    titolo: "Approccio personalizzato",
    testo:
      "Ogni percorso è costruito sulle specificità della persona, evitando schemi rigidi e privilegiando l'ascolto attivo e la relazione terapeutica.",
  },
];

const FAQ = [
  {
    domanda: "Come si svolge il primo colloquio?",
    risposta:
      "Il primo colloquio è un incontro conoscitivo, della durata di circa 50 minuti, durante il quale la dottoressa ascolta la richiesta della persona, raccoglie le informazioni necessarie e fornisce un orientamento sul percorso più appropriato. Non vi è alcun impegno successivo.",
  },
  {
    domanda: "Quante sedute sono necessarie?",
    risposta:
      "La durata di un percorso varia in base alla natura e alla complessità della difficoltà presentata. Alcuni percorsi sono brevi e focalizzati su obiettivi specifici; altri richiedono un lavoro più approfondito e prolungato nel tempo. Ne verrà discusso insieme fin dall'inizio.",
  },
  {
    domanda: "È possibile svolgere le sedute online?",
    risposta:
      "Sì, è possibile effettuare sedute in modalità telematica per chi non risiede a Roma o preferisce incontrarsi a distanza. Le modalità e gli strumenti verranno concordati in fase di contatto iniziale.",
  },
  {
    domanda: "Il percorso è riservato?",
    risposta:
      "La riservatezza è un pilastro deontologico irrinunciabile. Il contenuto delle sedute è coperto dal segreto professionale e non viene condiviso con terzi, salvo specifiche eccezioni previste dalla legge.",
  },
  {
    domanda: "Come posso fissare un appuntamento?",
    risposta:
      "È possibile contattare la dottoressa telefonicamente al +39 392 400 2924 oppure via email a attolino.rosa@gmail.com per concordare un primo colloquio.",
  },
];

export default function Index() {
  return (
    <>
      {/* SEO */}
      <title>Dott.ssa Rosa Attollino – Psicoterapeuta Roma | Studio di Psicoterapia</title>

      {/* ── HERO ── */}
      <section
        aria-label="Presentazione"
        className="relative min-h-screen flex items-center"
        style={{ background: "var(--hero-gradient)" }}
      >
        {/* Background image */}
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url(${heroImg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: 0.12,
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-5xl mx-auto px-6 pt-28 pb-20 w-full">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Text */}
            <div>
              <div className="reveal visible" style={{ transitionDelay: "0ms" }}>
                <span className="section-label">Psicoterapia · Roma</span>
              </div>
              <h1
                className="reveal visible text-4xl md:text-5xl leading-snug mt-2 mb-6"
                style={{
                  fontFamily: "Georgia, serif",
                  color: "hsl(var(--foreground))",
                  transitionDelay: "80ms",
                }}
              >
                Uno spazio sicuro
                <br />
                per <em style={{ color: "hsl(var(--primary))", fontStyle: "italic" }}>ritrovarsi</em>
              </h1>
              <p
                className="reveal visible text-base md:text-lg leading-relaxed mb-8"
                style={{
                  color: "hsl(var(--muted-foreground))",
                  maxWidth: "38ch",
                  transitionDelay: "160ms",
                }}
              >
                Studio di Psicoterapia a Roma, quartiere Monteverde. Dott.ssa Rosa Attollino,
                psicoterapeuta. Un percorso di cura pensato per te, nel rispetto dei tuoi tempi.
              </p>
              <div
                className="reveal visible flex flex-wrap gap-3"
                style={{ transitionDelay: "240ms" }}
              >
                <Link to="/contatti" className="btn-primary">
                  Prenota un colloquio
                </Link>
                <Link to="/servizi" className="btn-outline">
                  Scopri i servizi
                </Link>
              </div>
            </div>

            {/* Hero card */}
            <div
              className="reveal visible hidden md:block"
              style={{ transitionDelay: "160ms" }}
            >
              <div
                className="image-card relative rounded-2xl overflow-hidden"
                style={{
                  height: "420px",
                  boxShadow: "var(--shadow-card)",
                  border: "1px solid hsl(var(--border))",
                }}
              >
                <img
                  src={heroImg}
                  alt="Studio di Psicoterapia Roma – ambiente accogliente e luminoso"
                  className="w-full h-full object-cover"
                />
                {/* Overlay card */}
                <div
                  className="absolute bottom-0 left-0 right-0 p-5"
                  style={{
                    background:
                      "linear-gradient(to top, hsl(0 0% 100% / 0.92) 60%, transparent)",
                  }}
                >
                  <p className="text-xs font-medium mb-1" style={{ color: "hsl(var(--primary))" }}>
                    Studio di Psicoterapia Roma
                  </p>
                  <p
                    className="text-sm leading-snug"
                    style={{ color: "hsl(var(--foreground))", fontFamily: "Georgia, serif" }}
                  >
                    Via Fonteiana, 85 · Monteverde · Roma
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll cue */}
        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
          aria-hidden="true"
        >
          <span className="text-xs tracking-widest uppercase" style={{ color: "hsl(var(--muted-foreground))" }}>
            Scopri
          </span>
          <div
            className="w-px h-8"
            style={{ background: "hsl(var(--primary) / 0.3)" }}
          />
        </div>
      </section>

      {/* ── SERVIZI PREVIEW ── */}
      <section aria-labelledby="servizi-heading" className="py-20 md:py-28">
        <div className="max-w-5xl mx-auto px-6">
          <ScrollReveal>
            <span className="section-label">I nostri servizi</span>
            <h2
              id="servizi-heading"
              className="text-3xl md:text-4xl mb-4"
              style={{ fontFamily: "Georgia, serif" }}
            >
              Un supporto per ogni esigenza
            </h2>
            <p className="mb-12 text-base" style={{ color: "hsl(var(--muted-foreground))", maxWidth: "52ch" }}>
              Lo studio offre percorsi di psicoterapia e consulenza psicologica calibrati sulle
              necessità individuali di ciascuna persona.
            </p>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVIZI_PREVIEW.map((s, i) => (
              <ScrollReveal key={s.titolo} delay={i * 60}>
                <Link
                  to={s.href}
                  className="service-card block h-full p-6 group"
                  style={{ textDecoration: "none" }}
                >
                  <div
                    className="w-8 h-1 rounded-full mb-4 transition-all duration-200 group-hover:w-12"
                    style={{ background: "hsl(var(--primary))" }}
                    aria-hidden="true"
                  />
                  <h3
                    className="text-base font-semibold mb-2"
                    style={{ color: "hsl(var(--foreground))" }}
                  >
                    {s.titolo}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: "hsl(var(--muted-foreground))" }}>
                    {s.descrizione}
                  </p>
                </Link>
              </ScrollReveal>
            ))}
            <ScrollReveal delay={300}>
              <Link
                to="/servizi"
                className="service-card block h-full p-6 flex items-center justify-center text-center group"
                style={{
                  textDecoration: "none",
                  border: "1.5px dashed hsl(var(--primary) / 0.25)",
                  background: "hsl(var(--accent))",
                }}
              >
                <div>
                  <p
                    className="text-sm font-medium mb-1"
                    style={{ color: "hsl(var(--primary))" }}
                  >
                    Tutti i servizi →
                  </p>
                  <p className="text-xs" style={{ color: "hsl(var(--muted-foreground))" }}>
                    Scopri ogni percorso in dettaglio
                  </p>
                </div>
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ── CHI SONO / LO STUDIO ── */}
      <section
        aria-labelledby="studio-heading"
        className="py-20 md:py-28"
        style={{ background: "hsl(var(--secondary))" }}
      >
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <div
                className="image-card relative rounded-2xl overflow-hidden"
                style={{
                  height: "400px",
                  boxShadow: "var(--shadow-card)",
                  border: "1px solid hsl(var(--border))",
                }}
              >
                <img
                  src={chiSonoImg}
                  alt="Lo studio di psicoterapia della Dott.ssa Rosa Attollino a Roma"
                  className="w-full h-full object-cover"
                />
              </div>
            </ScrollReveal>

            <ScrollReveal delay={120}>
              <span className="section-label">Lo studio</span>
              <h2
                id="studio-heading"
                className="text-3xl md:text-4xl mb-5"
                style={{ fontFamily: "Georgia, serif" }}
              >
                Un luogo di cura
                <br />e di ascolto
              </h2>
              <p className="text-base leading-relaxed mb-4" style={{ color: "hsl(var(--muted-foreground))" }}>
                Lo studio si trova nel cuore del quartiere Monteverde, a Roma. Un ambiente
                pensato per garantire riservatezza, comfort e un clima di piena accoglienza,
                indispensabili per il lavoro terapeutico.
              </p>
              <p className="text-base leading-relaxed mb-6" style={{ color: "hsl(var(--muted-foreground))" }}>
                La Dott.ssa Rosa Attollino è psicoterapeuta iscritta all'Ordine degli Psicologi.
                Lavora con un approccio integrato e aggiornato alle più recenti linee guida
                cliniche, privilegiando la relazione terapeutica come strumento di cambiamento.
              </p>
              <Link to="/contatti" className="btn-primary">
                Contattaci
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ── PUNTI DI FORZA ── */}
      <section aria-labelledby="forza-heading" className="py-20 md:py-28">
        <div className="max-w-5xl mx-auto px-6">
          <ScrollReveal>
            <span className="section-label">Perché sceglierci</span>
            <h2
              id="forza-heading"
              className="text-3xl md:text-4xl mb-12"
              style={{ fontFamily: "Georgia, serif" }}
            >
              I valori dello studio
            </h2>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 gap-8">
            {PUNTI_FORZA.map((p, i) => (
              <ScrollReveal key={p.titolo} delay={i * 80}>
                <div className="flex gap-5">
                  <div
                    className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center mt-0.5"
                    style={{ background: "hsl(var(--accent))" }}
                    aria-hidden="true"
                  >
                    <span
                      className="text-sm font-semibold"
                      style={{ color: "hsl(var(--primary))" }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-base font-semibold mb-1" style={{ color: "hsl(var(--foreground))" }}>
                      {p.titolo}
                    </h3>
                    <p className="text-sm leading-relaxed" style={{ color: "hsl(var(--muted-foreground))" }}>
                      {p.testo}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── RECENSIONI ── */}
      <section
        aria-labelledby="recensioni-heading"
        className="py-20 md:py-28"
        style={{ background: "hsl(var(--accent))" }}
      >
        <div className="max-w-5xl mx-auto px-6 text-center">
          <ScrollReveal>
            <span className="section-label" style={{ justifyContent: "center" }}>
              Valutazioni dei pazienti
            </span>
            <h2
              id="recensioni-heading"
              className="text-3xl md:text-4xl mb-6"
              style={{ fontFamily: "Georgia, serif" }}
            >
              La fiducia dei nostri pazienti
            </h2>
            <p className="text-base mb-8 mx-auto" style={{ color: "hsl(var(--muted-foreground))", maxWidth: "54ch" }}>
              Professionisti seri, ambienti accoglienti e percorsi realmente efficaci: le opinioni
              di chi ha scelto lo studio parlano da sole.
            </p>

            {/* Stars */}
            <div className="flex justify-center gap-1 mb-3" aria-label="5 stelle su 5">
              {[1, 2, 3, 4, 5].map((s) => (
                <svg
                  key={s}
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="star-filled"
                  aria-hidden="true"
                >
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              ))}
            </div>

            <p
              className="text-2xl font-semibold mb-1"
              style={{ fontFamily: "Georgia, serif", color: "hsl(var(--foreground))" }}
            >
              Valutazione media: 5 su 5
            </p>
            <p className="text-sm mb-8" style={{ color: "hsl(var(--muted-foreground))" }}>
              Basata sulle recensioni verificate su Google
            </p>

            <a
              href="https://www.google.com/search?sca_esv=f7534cda465baa9a&sxsrf=ANbL-n7xarEo3WbLiYbZz6XTiu6Z7qgiFw:1771502418143&si=AL3DRZEsmMGCryMMFSHJ3StBhOdZ2-6yYkXd_doETEE1OR-qOU98FZ_35k4kZ8iOphTLIdRiLbYzRbhkb8VtsAk0XoTDo_soibEAKoc3m21d6w3pWyuS2npYSLbLVutgWLt9efeRH9yV87YfmQG6s0Emns84-AwUwxDaOL3R0HZzjKmAxU7Dho6cNFr-ntlOVxXf_bIfXgfZ&q=Studio+di+Psicoterapia+Roma,+Dott.ssa+Rosa+Attollino+Recensioni&sa=X&ved=2ahUKEwjvrOjiwOWSAxU-3gIHHSllF_YQ0bkNegQISRAF&biw=1528&bih=732&dpr=1.25"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              Consulta le recensioni su Google
            </a>
          </ScrollReveal>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section aria-labelledby="faq-heading" className="py-20 md:py-28">
        <div className="max-w-3xl mx-auto px-6">
          <ScrollReveal>
            <span className="section-label">Domande frequenti</span>
            <h2
              id="faq-heading"
              className="text-3xl md:text-4xl mb-10"
              style={{ fontFamily: "Georgia, serif" }}
            >
              Hai qualche domanda?
            </h2>
          </ScrollReveal>

          <div>
            {FAQ.map((f, i) => (
              <ScrollReveal key={i} delay={i * 60}>
                <details className="faq-item">
                  <summary>
                    <span>{f.domanda}</span>
                    <svg
                      className="faq-icon"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      aria-hidden="true"
                    >
                      <line x1="12" y1="5" x2="12" y2="19" />
                      <line x1="5" y1="12" x2="19" y2="12" />
                    </svg>
                  </summary>
                  <div className="faq-content">{f.risposta}</div>
                </details>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA FINALE ── */}
      <section
        aria-labelledby="cta-heading"
        className="py-20 md:py-28"
        style={{ background: "hsl(var(--secondary))" }}
      >
        <div className="max-w-5xl mx-auto px-6">
          <ScrollReveal>
            <div
              className="image-card relative rounded-2xl overflow-hidden"
              style={{ height: "340px", boxShadow: "var(--shadow-card)" }}
            >
              <img
                src={ctaImg}
                alt="Lo studio di psicoterapia accogliente a Roma, Via Fonteiana"
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-0 flex flex-col items-center justify-center text-center p-8"
                style={{
                  background:
                    "linear-gradient(135deg, hsl(258 35% 18% / 0.72) 0%, hsl(220 25% 14% / 0.60) 100%)",
                }}
              >
                <h2
                  id="cta-heading"
                  className="text-2xl md:text-3xl text-white mb-4"
                  style={{ fontFamily: "Georgia, serif" }}
                >
                  Inizia il tuo percorso
                </h2>
                <p className="text-white/80 mb-6 max-w-md">
                  Il primo passo è il più importante. Contattaci per fissare un primo colloquio
                  conoscitivo, senza impegni.
                </p>
                <Link to="/contatti" className="btn-primary" style={{ background: "hsl(0 0% 100%)", color: "hsl(var(--primary))" }}>
                  Contattaci ora
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ── MINI CONTATTI HOME ── */}
      <section aria-labelledby="contatti-home-heading" className="py-16">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <ScrollReveal>
            <span className="section-label" style={{ justifyContent: "center" }}>Contatti</span>
            <h2
              id="contatti-home-heading"
              className="text-2xl md:text-3xl mb-6"
              style={{ fontFamily: "Georgia, serif" }}
            >
              Siamo a Roma, nel cuore di Monteverde
            </h2>
            <p className="mb-2 text-sm" style={{ color: "hsl(var(--muted-foreground))" }}>
              Via Fonteiana, 85 – 00152 Roma (RM)
            </p>
            <div className="flex flex-wrap justify-center gap-4 mt-6">
              <a href="tel:+393924002924" className="btn-primary">
                +39 392 400 2924
              </a>
              <a href="mailto:attolino.rosa@gmail.com" className="btn-outline">
                attolino.rosa@gmail.com
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
