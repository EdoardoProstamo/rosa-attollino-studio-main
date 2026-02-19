import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

const SITE_THEME = {
  palette: "Minimal Gray (con accento lavanda soft)",
  heroStyle: "Hero con card sovrapposta",
  servicesPresentation: "Layout a sezioni alternate",
  graphicElements: "Forme arrotondate morbide",
  gradients: "Solo su hero",
  homepageOrder: "Hero → Servizi → Punti di forza → Recensioni → FAQ → Contatti",
  motionStyle: "React micro-interactions premium",
  imageHoverStyle: "Soft zoom + overlay"
};

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/servizi", label: "Servizi" },
  { href: "/contatti", label: "Contatti" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "header-scrolled" : "bg-transparent"
      }`}
      aria-label="Navigazione principale"
    >
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link
          to="/"
          className="flex flex-col leading-tight"
          aria-label="Studio di Psicoterapia – Dott.ssa Rosa Attollino"
        >
          <span className="text-sm font-semibold tracking-wide" style={{ color: "hsl(var(--primary))" }}>
            Dott.ssa Rosa Attollino
          </span>
          <span className="text-xs" style={{ color: "hsl(var(--muted-foreground))" }}>
            Studio di Psicoterapia · Roma
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Menu principale">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className={`nav-link text-sm ${location.pathname === link.href ? "active" : ""}`}
            >
              {link.label}
            </Link>
          ))}
          <Link to="/contatti" className="btn-primary text-sm">
            Prenota un colloquio
          </Link>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen((o) => !o)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Chiudi menu" : "Apri menu"}
        >
          <span
            className="block w-5 h-px bg-foreground transition-all duration-200"
            style={{
              transform: menuOpen ? "translateY(5px) rotate(45deg)" : undefined,
            }}
          />
          <span
            className="block w-5 h-px bg-foreground transition-all duration-200"
            style={{ opacity: menuOpen ? 0 : 1 }}
          />
          <span
            className="block w-5 h-px bg-foreground transition-all duration-200"
            style={{
              transform: menuOpen ? "translateY(-5px) rotate(-45deg)" : undefined,
            }}
          />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className="md:hidden border-t"
          style={{
            background: "hsl(0 0% 100% / 0.97)",
            backdropFilter: "blur(12px)",
            borderColor: "hsl(var(--border))",
          }}
        >
          <nav className="max-w-5xl mx-auto px-6 py-4 flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={`nav-link text-base py-1 ${location.pathname === link.href ? "active" : ""}`}
              >
                {link.label}
              </Link>
            ))}
            <Link to="/contatti" className="btn-primary mt-2 w-full text-center">
              Prenota un colloquio
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

export { SITE_THEME };
