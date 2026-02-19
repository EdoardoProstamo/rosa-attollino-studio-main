import { Link } from "react-router-dom";
import { ScrollReveal } from "@/components/ScrollReveal";
import s1Img from "@/assets/servizio-psicoterapia-individuale.jpg";
import s2Img from "@/assets/servizio-supporto-psicologico.jpg";
import s3Img from "@/assets/servizio-ansia-stress.jpg";
import s4Img from "@/assets/servizio-benessere-emotivo.jpg";
import s5Img from "@/assets/servizio-consulenza.jpg";

const SERVIZI = [
  {
    id: "psicoterapia-individuale",
    titolo: "Psicoterapia individuale",
    sottotitolo: "Il percorso terapeutico per eccellenza",
    immagine: s1Img,
    altImg: "Ambiente di seduta per psicoterapia individuale a Roma",
    descrizione: [
      "La psicoterapia individuale è un percorso di cura strutturato che si svolge attraverso incontri regolari tra terapeuta e paziente. L'obiettivo è esplorare le difficoltà personali, comprendere i propri schemi di pensiero ed emotivi, e sviluppare risorse e strategie per migliorare la qualità della vita.",
      "Ogni percorso è unico: la frequenza delle sedute, gli obiettivi e la durata vengono concordati insieme, sulla base delle esigenze specifiche della persona. La seduta ha una durata standard di 50 minuti.",
    ],
  },
  {
    id: "supporto-psicologico",
    titolo: "Supporto psicologico",
    sottotitolo: "Uno spazio di ascolto professionale",
    immagine: s2Img,
    altImg: "Taccuino e penna in studio di psicologia a Roma",
    descrizione: [
      "Il supporto psicologico è indicato per chi attraversa momenti di difficoltà, crisi o cambiamento e necessita di un contesto professionale di ascolto e orientamento, senza necessariamente avviare un percorso psicoterapeutico strutturato.",
      "Si tratta di colloqui a cadenza variabile, mirati ad aiutare la persona a elaborare situazioni specifiche e ritrovare un equilibrio emotivo nel minor tempo possibile.",
    ],
  },
  {
    id: "ansia-stress",
    titolo: "Gestione ansia e stress",
    sottotitolo: "Strumenti clinici basati sulle evidenze",
    immagine: s3Img,
    altImg: "Angolo relax in studio di psicoterapia Roma – poltrona e luce naturale",
    descrizione: [
      "Ansia cronica, attacchi di panico, stress lavorativo o relazionale: queste condizioni, pur diffuse, possono compromettere significativamente il benessere quotidiano. Lo studio offre percorsi specifici per il riconoscimento, la comprensione e la gestione di tali manifestazioni.",
      "L'approccio si avvale di tecniche validate dalla letteratura clinica internazionale, integrate in un quadro di cura personalizzato e rispettoso dei tempi di ciascuno.",
    ],
  },
  {
    id: "benessere-emotivo",
    titolo: "Percorsi di benessere emotivo",
    sottotitolo: "Equilibrio, autostima e relazioni",
    immagine: s4Img,
    altImg: "Spazio sereno e accogliente per il benessere psicologico",
    descrizione: [
      "Non è necessario attraversare una crisi acuta per beneficiare di un percorso psicologico. I percorsi di benessere emotivo sono rivolti a chi desidera migliorare la propria qualità di vita interiore, rafforzare l'autostima, migliorare le relazioni interpersonali o sviluppare una maggiore consapevolezza di sé.",
      "Questi percorsi favoriscono la crescita personale e l'acquisizione di strumenti concreti per affrontare le sfide quotidiane con maggiore serenità.",
    ],
  },
  {
    id: "consulenza",
    titolo: "Consulenza psicologica",
    sottotitolo: "Valutazione e orientamento iniziale",
    immagine: s5Img,
    altImg: "Studio professionale per consulenza psicologica a Roma",
    descrizione: [
      "La consulenza psicologica è un servizio di valutazione e orientamento, indicato per chi desidera comprendere meglio la propria situazione emotiva o relazionale e individuare il tipo di supporto più adeguato alle proprie esigenze.",
      "Attraverso uno o più colloqui dedicati, la dottoressa fornisce una lettura professionale della situazione presentata e indica, ove necessario, il percorso di cura più appropriato.",
    ],
  },
];

export default function Servizi() {
  return (
    <>
      <title>Servizi – Psicoterapia Roma | Studio Dott.ssa Rosa Attollino</title>

      {/* Page header */}
      <section
        className="pt-32 pb-16"
        style={{ background: "var(--hero-gradient)" }}
        aria-labelledby="servizi-page-heading"
      >
        <div className="max-w-5xl mx-auto px-6">
          <ScrollReveal>
            <span className="section-label">Studio di Psicoterapia Roma</span>
            <h1
              id="servizi-page-heading"
              className="text-4xl md:text-5xl mt-2 mb-4"
              style={{ fontFamily: "Georgia, serif" }}
            >
              I nostri servizi
            </h1>
            <p
              className="text-base md:text-lg"
              style={{ color: "hsl(var(--muted-foreground))", maxWidth: "52ch" }}
            >
              Ogni percorso è costruito sulla persona: i suoi tempi, i suoi obiettivi, le sue
              risorse. Di seguito i servizi offerti dallo studio.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Services alternating */}
      <main>
        {SERVIZI.map((s, i) => (
          <section
            key={s.id}
            id={s.id}
            aria-labelledby={`servizio-${s.id}`}
            className="py-16 md:py-24"
            style={{
              background:
                i % 2 === 0
                  ? "hsl(var(--background))"
                  : "hsl(var(--secondary))",
            }}
          >
            <div className="max-w-5xl mx-auto px-6">
              <div
                className={`grid md:grid-cols-2 gap-12 items-center ${
                  i % 2 !== 0 ? "md:flex-row-reverse" : ""
                }`}
                style={{ direction: i % 2 !== 0 ? undefined : undefined }}
              >
                {/* Image */}
                <ScrollReveal className={i % 2 !== 0 ? "md:order-2" : ""}>
                  <div
                    className="image-card relative rounded-2xl overflow-hidden"
                    style={{
                      height: "360px",
                      boxShadow: "var(--shadow-card)",
                      border: "1px solid hsl(var(--border))",
                    }}
                  >
                    <img
                      src={s.immagine}
                      alt={s.altImg}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                </ScrollReveal>

                {/* Text */}
                <ScrollReveal delay={120} className={i % 2 !== 0 ? "md:order-1" : ""}>
                  <span className="section-label">{s.sottotitolo}</span>
                  <h2
                    id={`servizio-${s.id}`}
                    className="text-2xl md:text-3xl mt-1 mb-5"
                    style={{ fontFamily: "Georgia, serif" }}
                  >
                    {s.titolo}
                  </h2>
                  {s.descrizione.map((para, pi) => (
                    <p
                      key={pi}
                      className="text-base leading-relaxed mb-4"
                      style={{ color: "hsl(var(--muted-foreground))" }}
                    >
                      {para}
                    </p>
                  ))}
                  <Link to="/contatti" className="btn-primary mt-2 inline-flex">
                    Richiedi informazioni
                  </Link>
                </ScrollReveal>
              </div>
            </div>
          </section>
        ))}
      </main>

      {/* CTA bottom */}
      <section
        className="py-16"
        style={{ background: "hsl(var(--accent))" }}
        aria-label="Prenota un colloquio"
      >
        <div className="max-w-xl mx-auto px-6 text-center">
          <ScrollReveal>
            <h2
              className="text-2xl md:text-3xl mb-4"
              style={{ fontFamily: "Georgia, serif" }}
            >
              Pronta/o a iniziare?
            </h2>
            <p className="text-sm mb-6" style={{ color: "hsl(var(--muted-foreground))" }}>
              Contattaci per fissare un primo colloquio conoscitivo, senza impegni. Saremo lieti
              di rispondere a qualsiasi domanda.
            </p>
            <Link to="/contatti" className="btn-primary">
              Contattaci
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
