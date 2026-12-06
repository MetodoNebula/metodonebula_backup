import { useEffect, useRef, useState } from "react";
import { ArrowRight, Instagram, Mail, MessageCircle } from "lucide-react";

import { trackEvent, trackScroll75 } from "../lib/analytics";
import { EMAIL, INSTAGRAM_URL, WHATSAPP_NUMBER } from "../lib/contact";
import { Link } from "../lib/router";

/* -------------------------------------------------------------------------- */
/*  Shared building blocks                                                    */
/* -------------------------------------------------------------------------- */

export function SectionLabel({
  children,
  tone = "blue",
}: {
  children: React.ReactNode;
  tone?: "blue" | "gold";
}) {
  const toneClasses =
    tone === "gold"
      ? "border-spark/30 bg-spark/10 text-spark"
      : "border-action/30 bg-action/10 text-link";
  const dotClasses = tone === "gold" ? "bg-spark" : "bg-action";

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] ${toneClasses}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${dotClasses}`} />
      {children}
    </span>
  );
}

export function PrimaryCTA({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      onClick={() => {
        if (href.startsWith("/contacto/")) {
          trackEvent("click_service_cta", { path: window.location.pathname });
          trackEvent("request_diagnosis", { path: window.location.pathname });
        }
      }}
      className={`group inline-flex items-center justify-center gap-2 rounded-full bg-action px-6 py-3 text-sm font-semibold text-primary-foreground ring-1 ring-inset ring-white/20 shadow-[0_6px_18px_-10px_oklch(0.18_0.03_258/0.9)] transition-all hover:translate-y-[-1px] hover:bg-action/90 ${className}`}
    >
      {children}
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
    </a>
  );
}

export function GhostCTA({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.02] px-6 py-3 text-sm font-medium text-foreground transition-colors hover:border-white/30 hover:bg-white/[0.05] ${className}`}
    >
      {children}
    </a>
  );
}

export function NebulaLogo({ className = "" }: { className?: string }) {
  return <span className={`nebula-wordmark ${className}`}>Nebula</span>;
}

/* -------------------------------------------------------------------------- */
/*  Navbar                                                                    */
/* -------------------------------------------------------------------------- */

const NAV_LINKS = [
  { href: "/clases-particulares/", label: "Clases" },
  { href: "/preparacion-examenes/", label: "Exámenes" },
  { href: "/formacion-it/", label: "Formación IT" },
  { href: "/metodologia/", label: "Método" },
  { href: "/campus/", label: "Campus", featured: true },
  { href: "/blog/", label: "Blog" },
];

const NAV_LINKS_EN = [
  { href: "/clases-particulares/", label: "Tutoring" },
  { href: "/preparacion-examenes/", label: "Exams" },
  { href: "/metodologia/", label: "Method" },
  { href: "/campus/", label: "Campus", featured: true },
  { href: "/blog/", label: "Blog" },
];

export function PageShell({
  children,
  language = "es",
}: {
  children: React.ReactNode;
  language?: "es" | "en";
}) {
  useEffect(() => trackScroll75(), []);
  const isEnglish = language === "en";
  return (
    <div className="min-h-screen bg-background text-foreground antialiased">
      <a href="#contenido" className="skip-link">
        {isEnglish ? "Skip to content" : "Saltar al contenido"}
      </a>
      <Navbar language={language} />
      <main id="contenido" tabIndex={-1}>
        {children}
      </main>
      <Footer language={language} />
      <MobileStickyCta language={language} />
    </div>
  );
}

export function Navbar({ language = "es" }: { language?: "es" | "en" }) {
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileNavigationRef = useRef<HTMLDivElement>(null);
  const isEnglish = language === "en";
  const navLinks = isEnglish ? NAV_LINKS_EN : NAV_LINKS;

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        window.requestAnimationFrame(() => menuButtonRef.current?.focus());
      }
    };

    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = open ? "hidden" : "";

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    window.requestAnimationFrame(() => {
      mobileNavigationRef.current?.querySelector<HTMLElement>("a, button")?.focus();
    });
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link
          to="/"
          className="flex min-h-11 items-center"
          aria-label={isEnglish ? "Método Nebula, home" : "Método Nebula, inicio"}
        >
          <NebulaLogo />
        </Link>
        <nav
          className="hidden items-center gap-5 lg:flex"
          aria-label={isEnglish ? "Main navigation" : "Navegación principal"}
        >
          {navLinks.map((l) => (
            <Link
              key={l.href}
              to={l.href}
              className={
                l.featured
                  ? "rounded-full border border-spark/45 bg-spark/10 px-3 py-1.5 text-sm font-semibold text-spark transition-colors hover:border-spark/70 hover:bg-spark/15"
                  : "text-sm text-muted-foreground transition-colors hover:text-link"
              }
            >
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="hidden lg:block">
          <PrimaryCTA href="/contacto/">
            {isEnglish ? "Request an initial assessment" : "Solicitar diagnóstico inicial"}
          </PrimaryCTA>
        </div>
        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex min-h-11 min-w-11 flex-col items-center justify-center rounded-md border border-white/10 p-2 lg:hidden"
          aria-label={
            open
              ? isEnglish
                ? "Close menu"
                : "Cerrar menú"
              : isEnglish
                ? "Open menu"
                : "Abrir menú"
          }
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          <div className="h-0.5 w-5 bg-foreground" />
          <div className="mt-1 h-0.5 w-5 bg-foreground" />
          <div className="mt-1 h-0.5 w-5 bg-foreground" />
        </button>
      </div>
      {open && (
        <div
          ref={mobileNavigationRef}
          id="mobile-navigation"
          className="border-t border-white/5 bg-background/95 lg:hidden"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-4">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                to={l.href}
                onClick={() => setOpen(false)}
                className={
                  l.featured
                    ? "rounded-xl border border-spark/45 bg-spark/10 px-3 py-2 text-sm font-semibold text-spark"
                    : "text-sm text-muted-foreground transition-colors hover:text-link"
                }
              >
                {l.label}
              </Link>
            ))}
            <PrimaryCTA href="/contacto/" className="w-full">
              {isEnglish ? "Request an initial assessment" : "Solicitar diagnóstico inicial"}
            </PrimaryCTA>
          </div>
        </div>
      )}
    </header>
  );
}

/* -------------------------------------------------------------------------- */
/*  Footer                                                                    */
/* -------------------------------------------------------------------------- */

export function Footer({ language = "es" }: { language?: "es" | "en" }) {
  const isEnglish = language === "en";
  return (
    <footer className="border-t border-white/5 bg-background py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center">
              <NebulaLogo className="nebula-wordmark-footer" />
            </div>
            <p className="mt-4 max-w-sm text-sm text-muted-foreground">
              {isEnglish
                ? "Private online tutoring with assessment, planning, learning materials and progress tracking for GCSE and IB students."
                : "Enseñanza privada con diagnóstico, planificación, materiales y seguimiento desde ESO hasta Universidad."}
            </p>
            <p className="mt-6 text-xs text-muted-foreground">
              {isEnglish
                ? "Academic rigour with a technological perspective."
                : "Rigor académico con visión tecnológica."}
            </p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              {isEnglish ? "Navigation" : "Navegación"}
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              {[
                ["/metodologia/", isEnglish ? "Method" : "Método"],
                ["/campus/", isEnglish ? "Virtual campus" : "Campus virtual"],
                ...(!isEnglish
                  ? [
                      ["/campus/gcse-ib/", "Campus GCSE e IB"],
                      ["/campus/universidad/", "Campus Universidad · consultar asignaturas"],
                    ]
                  : []),
                ["/clases-particulares/", isEnglish ? "Private tutoring" : "Clases particulares"],
                [
                  "/preparacion-examenes/",
                  isEnglish ? "Exam preparation" : "Preparación de exámenes",
                ],
                ["/tfg-tfm/", isEnglish ? "Dissertation support" : "Acompañamiento TFG/TFM"],
                ["/formacion-it/", isEnglish ? "IT training" : "Formación IT"],
                ["/sobre-nebula/", isEnglish ? "About Nebula" : "Sobre Nebula"],
                ["/blog/", "Blog"],
                ["/mapa-del-sitio/", isEnglish ? "Sitemap" : "Mapa del sitio"],
                ["/contacto/", isEnglish ? "Contact" : "Contacto"],
              ].map(([h, l]) => (
                <li key={h}>
                  <Link to={h} className="text-link transition-colors hover:text-link">
                    {l}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              {isEnglish ? "Services" : "Servicios"}
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link to="/clases-particulares/matematicas-eso/" className="text-link">
                  Matemáticas de ESO
                </Link>
              </li>
              <li>
                <Link to="/clases-particulares/fisica-quimica-eso/" className="text-link">
                  Física y Química de ESO
                </Link>
              </li>
              <li>
                <Link to="/clases-particulares/matematicas-bachillerato/" className="text-link">
                  Matemáticas de Bachillerato
                </Link>
              </li>
              <li>
                <Link to="/clases-particulares/fisica-quimica-bachillerato/" className="text-link">
                  Física y Química de Bachillerato
                </Link>
              </li>
              <li>
                <Link to="/clases-particulares/ingenieria/" className="text-link">
                  Clases para Ingeniería
                </Link>
              </li>
              <li>
                <Link to="/clases-particulares/ciencias/" className="text-link">
                  Clases para Ciencias
                </Link>
              </li>
              <li>
                <Link to="/clases-particulares/economicas/" className="text-link">
                  ADE, Economía y Finanzas
                </Link>
              </li>
              <li>
                <Link to="/clases-particulares/calculo-universitario/" className="text-link">
                  Cálculo universitario
                </Link>
              </li>
              <li>
                <Link to="/clases-particulares/estadistica-psicologia-ade/" className="text-link">
                  Estadística aplicada
                </Link>
              </li>
              <li>
                <Link to="/tfg-tfm/" className="text-link">
                  TFG/TFM: elaboración y defensa
                </Link>
              </li>
              <li>
                <Link to="/clases-particulares/fisica-ingenieria/" className="text-link">
                  Física para Ingeniería
                </Link>
              </li>
              <li>
                <Link to="/preparacion-examenes/matematicas-selectividad/" className="text-link">
                  Matemáticas PAU
                </Link>
              </li>
              <li>
                <Link to="/formacion-it/python-sql-data-engineering/" className="text-link">
                  Python, SQL y datos
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              {isEnglish ? "Contact" : "Contacto"}
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-link transition-colors hover:text-link"
                >
                  <Instagram className="h-4 w-4 text-action" />
                  @metodonebula
                </a>
              </li>
              <li>
                <span className="inline-flex items-center gap-2 text-muted-foreground">
                  <MessageCircle className="h-4 w-4 text-action" />
                  {WHATSAPP_NUMBER}
                </span>
              </li>
              <li>
                <span className="inline-flex items-center gap-2 text-muted-foreground">
                  <Mail className="h-4 w-4 text-action" />
                  {EMAIL}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/5 pt-6 text-xs text-muted-foreground md:flex-row md:items-center">
          <p>© {new Date().getFullYear()} Método Nebula. Todos los derechos reservados.</p>
          <a
            href="https://metodonebula.es/"
            className="text-link transition-colors hover:text-link"
          >
            metodonebula.es
          </a>
        </div>
      </div>
    </footer>
  );
}

/* -------------------------------------------------------------------------- */
/*  Barra CTA móvil (aparece al 60 % de scroll)                               */
/* -------------------------------------------------------------------------- */

export function MobileStickyCta({ language = "es" }: { language?: "es" | "en" }) {
  const [visible, setVisible] = useState(false);
  const isEnglish = language === "en";

  useEffect(() => {
    if (window.location.pathname.startsWith("/contacto")) return;

    let frame = 0;
    const evaluate = () => {
      frame = 0;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable < 600) {
        setVisible(false);
        return;
      }
      setVisible(window.scrollY / scrollable >= 0.6);
    };
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(evaluate);
    };

    evaluate();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      aria-hidden={!visible}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-background/95 backdrop-blur-sm transition-transform duration-300 lg:hidden ${
        visible ? "translate-y-0" : "pointer-events-none translate-y-full"
      }`}
      style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}
    >
      <div className="flex items-center justify-between gap-4 px-5 py-3">
        <p className="text-xs leading-tight text-muted-foreground">
          {isEnglish ? (
            <>
              First assessment,
              <br />
              no commitment
            </>
          ) : (
            <>
              Diagnóstico inicial,
              <br />
              sin compromiso
            </>
          )}
        </p>
        <a
          href="/contacto/"
          tabIndex={visible ? 0 : -1}
          onClick={() => {
            trackEvent("click_sticky_cta", { path: window.location.pathname });
            trackEvent("request_diagnosis", { path: window.location.pathname });
          }}
          className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full bg-action px-5 py-2.5 text-sm font-semibold text-primary-foreground ring-1 ring-inset ring-white/20"
        >
          {isEnglish ? "Request it" : "Solicitarlo"}
          <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}
