import { ScrollReveal } from "@/components/ScrollReveal";
import infoImg from "@/assets/informativa-libri.jpg";

export default function Contatti() {
  return (
    <>
      <title>Contatti – Studio di Psicoterapia Roma | Dott.ssa Rosa Attollino</title>

      {/* Page header */}
      <section
        className="pt-32 pb-16"
        style={{ background: "var(--hero-gradient)" }}
        aria-labelledby="contatti-heading"
      >
        <div className="max-w-5xl mx-auto px-6">
          <ScrollReveal>
            <span className="section-label">Studio di Psicoterapia Roma</span>
            <h1
              id="contatti-heading"
              className="text-4xl md:text-5xl mt-2 mb-4"
              style={{ fontFamily: "Georgia, serif" }}
            >
              Contattaci
            </h1>
            <p className="text-base" style={{ color: "hsl(var(--muted-foreground))", maxWidth: "50ch" }}>
              Per fissare un primo colloquio o richiedere informazioni, è possibile contattare lo
              studio tramite i recapiti sottostanti.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <main className="py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-14 items-start">
            {/* Contact info */}
            <ScrollReveal>
              <div className="space-y-8">
                {/* Address */}
                <div>
                  <p
                    className="text-xs font-semibold uppercase tracking-widest mb-2"
                    style={{ color: "hsl(var(--primary))" }}
                  >
                    Indirizzo
                  </p>
                  <p className="text-base" style={{ color: "hsl(var(--foreground))" }}>
                    Via Fonteiana, 85
                    <br />
                    00152 Roma (RM), Italia
                    <br />
                    <span style={{ color: "hsl(var(--muted-foreground))", fontSize: "0.875rem" }}>
                      Quartiere Monteverde
                    </span>
                  </p>
                  <a
                    href="https://www.google.com/maps/place/Studio+di+Psicoterapia+Roma,+Dott.ssa+Rosa+Attollino/@41.8808862,12.4497045,17z/data=!3m1!4b1!4m6!3m5!1s0x132f602fd6c6c82f:0x442485d332c7fad6!8m2!3d41.8808863!4d12.4545754!16s%2Fg%2F11gbfc5ydx?entry=ttu&g_ep=EgoyMDI2MDIxNi4wIKXMDSoASAFQAw%3D%3D"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline mt-4 inline-flex text-sm"
                  >
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    Apri su Google Maps
                  </a>
                </div>

                {/* Phone */}
                <div>
                  <p
                    className="text-xs font-semibold uppercase tracking-widest mb-2"
                    style={{ color: "hsl(var(--primary))" }}
                  >
                    Telefono
                  </p>
                  <a
                    href="tel:+393924002924"
                    className="text-base font-medium nav-link"
                    style={{ color: "hsl(var(--foreground))" }}
                  >
                    +39 392 400 2924
                  </a>
                </div>

                {/* Email */}
                <div>
                  <p
                    className="text-xs font-semibold uppercase tracking-widest mb-2"
                    style={{ color: "hsl(var(--primary))" }}
                  >
                    Email
                  </p>
                  <a
                    href="mailto:attolino.rosa@gmail.com"
                    className="text-base font-medium nav-link"
                    style={{ color: "hsl(var(--foreground))" }}
                  >
                    attolino.rosa@gmail.com
                  </a>
                </div>

                {/* Hours */}
                <div>
                  <p
                    className="text-xs font-semibold uppercase tracking-widest mb-2"
                    style={{ color: "hsl(var(--primary))" }}
                  >
                    Orari di ricevimento
                  </p>
                  <p className="text-base" style={{ color: "hsl(var(--muted-foreground))" }}>
                    DA INSERIRE
                  </p>
                </div>

                {/* Note */}
                <div
                  className="rounded-xl p-5 text-sm leading-relaxed"
                  style={{
                    background: "hsl(var(--accent))",
                    color: "hsl(var(--muted-foreground))",
                    border: "1px solid hsl(var(--border))",
                  }}
                >
                  <strong style={{ color: "hsl(var(--accent-foreground))" }}>Nota:</strong>{" "}
                  Non è disponibile un servizio di prenotazione online. Si prega di contattare
                  lo studio telefonicamente o via email per concordare un appuntamento.
                </div>
              </div>
            </ScrollReveal>

            {/* Image */}
            <ScrollReveal delay={120}>
              <div
                className="image-card relative rounded-2xl overflow-hidden"
                style={{
                  height: "420px",
                  boxShadow: "var(--shadow-card)",
                  border: "1px solid hsl(var(--border))",
                }}
              >
                <img
                  src={infoImg}
                  alt="Studio di psicoterapia Roma – libreria con volumi di psicologia"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </main>
    </>
  );
}
