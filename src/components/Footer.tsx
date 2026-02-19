import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer
      aria-label="Piè di pagina"
      style={{ background: "hsl(var(--secondary))", borderTop: "1px solid hsl(var(--border))" }}
    >
      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="footer-card max-w-lg mx-auto px-8 py-8 text-center">
          <p
            className="text-base font-semibold mb-1"
            style={{ fontFamily: "Georgia, serif", color: "hsl(var(--foreground))" }}
          >
            Dott.ssa Rosa Attollino
          </p>
          <p className="text-sm mb-4" style={{ color: "hsl(var(--primary))" }}>
            Psicoterapeuta — Studio di Psicoterapia Roma
          </p>

          <div className="text-xs leading-6 space-y-1" style={{ color: "hsl(var(--muted-foreground))" }}>
            <p>Via Fonteiana, 85 – 00152 Roma (RM), Italia</p>
            <p>
              <a
                href="tel:+393924002924"
                className="hover:underline"
                style={{ color: "hsl(var(--foreground))" }}
              >
                +39 392 400 2924
              </a>
            </p>
            <p>
              <a
                href="mailto:attolino.rosa@gmail.com"
                className="hover:underline"
                style={{ color: "hsl(var(--foreground))" }}
              >
                attolino.rosa@gmail.com
              </a>
            </p>
            <p>P.IVA: DA INSERIRE</p>
          </div>

          <div
            className="mt-6 pt-5 flex justify-center gap-6 text-xs"
            style={{
              borderTop: "1px solid hsl(var(--border))",
              color: "hsl(var(--muted-foreground))",
            }}
          >
            <Link
              to="/privacy"
              className="hover:underline"
              style={{ color: "hsl(var(--primary))" }}
            >
              Privacy Policy
            </Link>
            <Link
              to="/cookie"
              className="hover:underline"
              style={{ color: "hsl(var(--primary))" }}
            >
              Cookie Policy
            </Link>
          </div>
        </div>

        <p
          className="text-center text-xs mt-6"
          style={{ color: "hsl(var(--muted-foreground) / 0.7)" }}
        >
          © {new Date().getFullYear()} Studio di Psicoterapia Roma – Dott.ssa Rosa Attollino. Tutti i diritti riservati.
        </p>
      </div>
    </footer>
  );
}
