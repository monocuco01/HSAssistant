import React, { useEffect, useRef, useState } from "react";

/* ===========================================================
   HS Assistant — Landing Page (edición "sin límites")
   ------------------------------------------------------------
   Dirección: fintech de operaciones, premium, en penumbra.
   Color:  onyx cálido (#0B0906) · oro antiguo (#C6A15B) · champán (#E8D2A0)
           papel cálido (stone-50) para las secciones claras.
   Tipo:   Space Grotesk (display) · Inter (cuerpo) · JetBrains Mono (data)
   Firma:  cinta de "estándares" en movimiento + contadores animados
           + revelado en scroll + resplandores orgánicos en el fondo.
   Motion: respeta prefers-reduced-motion en todo el sitio.
=========================================================== */

/* ------------------------- Efectos globales ------------------------- */

function useSiteEffects() {
  useEffect(() => {
    if (!document.getElementById("hs-fonts")) {
      const link = document.createElement("link");
      link.id = "hs-fonts";
      link.rel = "stylesheet";
      link.href =
        "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap";
      document.head.appendChild(link);
    }

    if (!document.getElementById("hs-style")) {
      const style = document.createElement("style");
      style.id = "hs-style";
      style.textContent = `
        html { scroll-behavior: smooth; }
        ::selection { background: #C6A15B; color: #201705; }
        body { -webkit-font-smoothing: antialiased; }
        ::-webkit-scrollbar { width: 10px; }
        ::-webkit-scrollbar-track { background: #0b0906; }
        ::-webkit-scrollbar-thumb { background: #2b2417; border-radius: 8px; }
        ::-webkit-scrollbar-thumb:hover { background: #C6A15B; }

        @keyframes hsFloatA { 0%,100% { transform: translate(0,0) scale(1);} 50% { transform: translate(-18px,-26px) scale(1.04);} }
        @keyframes hsFloatB { 0%,100% { transform: translate(0,0) scale(1);} 50% { transform: translate(20px,18px) scale(1.05);} }
        @keyframes hsMarquee { from { transform: translateX(0);} to { transform: translateX(-50%);} }
        @keyframes hsPulseRing { 0%,100% { box-shadow: 0 0 0 0 rgba(198,161,91,0.38);} 50% { box-shadow: 0 0 0 9px rgba(198,161,91,0);} }
        @keyframes hsPopIn { 0% { opacity:0; transform: scale(.86);} 100% { opacity:1; transform: scale(1);} }
        @keyframes hsUnderline { from { transform: scaleX(0);} to { transform: scaleX(1);} }
        @keyframes hsBlink { 0%,100% { opacity: 1;} 50% { opacity: .35;} }

        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: 0.001ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.001ms !important;
            scroll-behavior: auto !important;
          }
        }
      `;
      document.head.appendChild(style);
    }
  }, []);
}

/* ------------------------------ Hooks ------------------------------- */

function useReveal(threshold = 0.18) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            obs.unobserve(node);
          }
        });
      },
      { threshold, rootMargin: "0px 0px -60px 0px" }
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, [threshold]);

  return [ref, visible];
}

function useCountUp(target, active, duration = 1500) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!active) return;
    let raf;
    let start = null;
    const step = (ts) => {
      if (start === null) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [active, target, duration]);
  return value;
}

function Reveal({ children, delay = 0, className = "" }) {
  const [ref, visible] = useReveal();
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        visible ? "translate-y-0 opacity-100" : "translate-y-7 opacity-0"
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/* ------------------------------- Iconos ------------------------------- */

const IconMenu = (p) => (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth={2} stroke="currentColor" {...p}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5" />
  </svg>
);
const IconX = (p) => (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth={2} stroke="currentColor" {...p}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);
const IconCheck = (p) => (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth={2.5} stroke="currentColor" {...p}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
  </svg>
);
const IconArrow = (p) => (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth={2} stroke="currentColor" {...p}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
  </svg>
);
const IconShield = (p) => (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth={1.8} stroke="currentColor" {...p}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l7.5 3v5.4c0 4.6-3.2 8.9-7.5 10.1-4.3-1.2-7.5-5.5-7.5-10.1V6l7.5-3z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.3l2.1 2.1L15.3 10" />
  </svg>
);
const IconPlug = (p) => (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth={1.8} stroke="currentColor" {...p}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 3v4.5M15 3v4.5M6.75 7.5h10.5v3.75a5.25 5.25 0 01-5.25 5.25v0a5.25 5.25 0 01-5.25-5.25V7.5z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 16.5V21" />
  </svg>
);
const IconLayers = (p) => (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth={1.8} stroke="currentColor" {...p}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l8.5 4.5L12 12 3.5 7.5 12 3z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.5 12l8.5 4.5L20.5 12" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.5 16.5L12 21l8.5-4.5" />
  </svg>
);
const IconChart = (p) => (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth={1.8} stroke="currentColor" {...p}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
  </svg>
);
const IconTrendUp = (p) => (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth={1.8} stroke="currentColor" {...p}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5l6-6 4 4 7.5-8.25" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M14.5 6h6v6" />
  </svg>
);
const IconFileMinus = (p) => (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth={1.8} stroke="currentColor" {...p}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M7 3.75h7l4 4v11.5a1 1 0 01-1 1H7a1 1 0 01-1-1V4.75a1 1 0 011-1z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M14 3.75V8h4.25" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 14h6" />
  </svg>
);
const IconClock = (p) => (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth={1.8} stroke="currentColor" {...p}>
    <circle cx="12" cy="12" r="8.25" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 7.5V12l3 2" />
  </svg>
);
const IconMail = (p) => (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth={1.8} stroke="currentColor" {...p}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 5.25h16.5v13.5H3.75z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 6l7.5 6.5L19.5 6" />
  </svg>
);
const IconWhatsapp = (p) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.87.5 3.62 1.44 5.13L2 22l5.11-1.53a9.87 9.87 0 004.93 1.31h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2zm0 18.02h-.01a8.2 8.2 0 01-4.17-1.14l-.3-.18-3.03.91.91-2.95-.2-.31a8.2 8.2 0 01-1.26-4.38c0-4.53 3.68-8.21 8.22-8.21 2.19 0 4.25.86 5.8 2.41a8.14 8.14 0 012.4 5.8c0 4.53-3.69 8.21-8.22 8.21zm4.5-6.15c-.25-.12-1.46-.72-1.68-.8-.23-.08-.39-.12-.56.12-.16.25-.63.8-.78.96-.14.16-.29.18-.53.06-.25-.12-1.04-.38-1.99-1.22-.73-.66-1.23-1.46-1.37-1.71-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.15.16-.25.24-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.42-.14 0-.31-.02-.47-.02-.16 0-.43.06-.65.31-.23.25-.86.84-.86 2.04 0 1.2.88 2.36 1 2.52.12.16 1.73 2.64 4.19 3.7.59.25 1.04.4 1.4.52.59.19 1.12.16 1.54.1.47-.07 1.46-.6 1.66-1.18.21-.58.21-1.08.15-1.18-.06-.1-.23-.16-.48-.28z" />
  </svg>
);

/* -------------------------------- Datos -------------------------------- */

const NAV_LINKS = [
  { label: "Inicio", href: "#inicio" },
  { label: "Quiénes Somos", href: "#nosotros" },
  { label: "Cómo Funciona", href: "#proceso" },
  { label: "Planes", href: "#planes" },
  { label: "Contacto", href: "#contacto" },
];

const TICKER_ITEMS = [
  "CREDIT REPAIR CLOUD",
  "DISPUTE FOX",
  "CREDIT HERO",
  "IDENTITYIQ",
  "SMART CREDIT",
  "FREE SCORE NOW",
  "METRO 2",
  "CFPB",
  "FTC",
  "100% TUS PROPIAS CARTAS",
];

const SOFTWARE = ["Credit Repair Cloud", "Dispute Fox", "Credit Hero"];
const REPORT_TOOLS = ["IdentityIQ", "Smart Credit", "Free Score Now"];
const STANDARDS = ["Metro 2", "CFPB", "FTC"];

const STEPS = [
  {
    n: "01",
    title: "Conexión de software",
    desc: "Nos integramos directamente a tu cuenta de Credit Repair Cloud, Dispute Fox o Credit Hero. Sin migraciones, sin fricción: trabajamos dentro del ecosistema que ya usas.",
    icon: IconPlug,
  },
  {
    n: "02",
    title: "Asignación diaria",
    desc: "Cada mañana recibimos tu carga de clientes activos y distribuimos el análisis de reportes y la redacción de cartas de disputa según prioridad y fecha de ciclo.",
    icon: IconLayers,
  },
  {
    n: "03",
    title: "Seguimiento y resultados",
    desc: "Monitoreamos respuestas de los burós, actualizamos el estado de cada cliente en tu CRM y te entregamos reportes de avance claros, listos para mostrar.",
    icon: IconChart,
  },
];

const PLANS = [
  {
    name: "Starter Partner",
    price: "$14",
    unit: "USD / cliente",
    range: "1 a 29 clientes",
    popular: false,
    features: [
      "Análisis de reporte de crédito",
      "Redacción de cartas de disputa",
      "Uso de tus propias cartas y plantillas",
      "Cumplimiento Metro 2, CFPB y FTC",
      "Actualización semanal de expedientes",
      "Soporte por correo y chat",
    ],
  },
  {
    name: "Growth Partner",
    price: "$400",
    unit: "USD / mes",
    range: "30 a 49 clientes",
    popular: false,
    features: [
      "Todo lo de Starter Partner",
      "Procesamiento prioritario 48h",
      "Flexibilidad total con tus cartas",
      "Cumplimiento Metro 2, CFPB y FTC",
      "Reporte de avance quincenal",
      "Soporte por chat prioritario",
    ],
  },
  {
    name: "Professional Partner",
    price: "$700",
    unit: "USD / mes",
    range: "50 a 79 clientes",
    popular: true,
    features: [
      "Todo lo de Growth Partner",
      "Account Manager dedicado",
      "Daily Recap de tu operación",
      "Procesamiento prioritario 24h",
      "Cumplimiento Metro 2, CFPB y FTC",
      "Flexibilidad total con tus cartas",
      "Soporte prioritario por WhatsApp",
    ],
  },
  {
    name: "Unlimited Partner",
    price: "$1,000",
    unit: "USD / mes",
    range: "Clientes ilimitados",
    popular: false,
    features: [
      "Todo lo de Professional Partner",
      "Clientes ilimitados",
      "Soporte VIP 24/7",
      "Procesamiento en el mismo día",
      "Cumplimiento Metro 2, CFPB y FTC",
      "Flexibilidad total con tus cartas",
    ],
  },
];

const CLIENT_RANGES = ["1 a 29 clientes", "30 a 49 clientes", "50 a 79 clientes", "80+ clientes"];

/* -------------------------------- Header -------------------------------- */

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? "border-white/10 bg-[#0b0906]/90 backdrop-blur-md"
          : "border-transparent bg-[#0b0906]/40 backdrop-blur-sm"
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between px-5 transition-all duration-300 sm:px-8 ${
          scrolled ? "h-14" : "h-16"
        }`}
      >
        <a href="#inicio" className="group flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#C6A15B] font-[Space_Grotesk] text-sm font-bold text-[#D9BC7E] transition-transform duration-300 group-hover:scale-105">
            HS
          </span>
          <span className="font-[Space_Grotesk] text-lg font-semibold tracking-tight text-white">
            HS Assistant
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 text-sm font-medium text-stone-300 transition-colors after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-0 after:bg-[#D9BC7E] after:transition-all after:duration-300 hover:text-white hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#contacto"
          className="hidden items-center gap-1.5 rounded-lg bg-[#C6A15B] px-4 py-2.5 text-sm font-semibold text-[#201705] shadow-lg shadow-[#C6A15B]/20 transition hover:-translate-y-0.5 hover:bg-[#D9BC7E] hover:shadow-[#D9BC7E]/30 md:inline-flex"
        >
          Agenda una llamada
        </a>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Abrir menú"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-stone-200 hover:bg-white/5 md:hidden"
        >
          {open ? <IconX className="h-6 w-6" /> : <IconMenu className="h-6 w-6" />}
        </button>
      </div>

      <div
        className={`overflow-hidden border-t border-white/10 bg-[#0b0906] transition-[max-height] duration-300 md:hidden ${
          open ? "max-h-96" : "max-h-0 border-t-0"
        }`}
      >
        <nav className="flex flex-col gap-1 px-5 pb-6 pt-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-3 text-sm font-medium text-stone-200 hover:bg-white/5"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contacto"
            onClick={() => setOpen(false)}
            className="mt-2 rounded-lg bg-[#C6A15B] px-3 py-3 text-center text-sm font-semibold text-[#201705]"
          >
            Agenda una llamada
          </a>
        </nav>
      </div>
    </header>
  );
}

/* --------------------------------- Hero --------------------------------- */

function Hero() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 150);
    return () => clearTimeout(t);
  }, []);

  const agencias = useCountUp(17, mounted, 1400);
  const reduccion = useCountUp(80, mounted, 1600);
  const cuentas = useCountUp(14, mounted, 1400);
  const puntos = useCountUp(62, mounted, 1700);

  return (
    <section id="inicio" className="relative overflow-hidden bg-[#0b0906] pt-32 pb-8 sm:pt-40">
      {/* Fondo: grid + resplandores orgánicos */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
          maskImage: "radial-gradient(ellipse 80% 60% at 50% 0%, black 40%, transparent 100%)",
        }}
      />
      <div
        className="pointer-events-none absolute -top-24 left-[8%] h-[26rem] w-[26rem] rounded-full bg-[#C6A15B]/15 blur-[110px]"
        style={{ animation: "hsFloatA 13s ease-in-out infinite" }}
      />
      <div
        className="pointer-events-none absolute top-10 right-[6%] h-[22rem] w-[22rem] rounded-full bg-[#E8D2A0]/10 blur-[110px]"
        style={{ animation: "hsFloatB 16s ease-in-out infinite" }}
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-16 px-5 sm:px-8 lg:grid-cols-2 lg:items-center lg:gap-10">
        <div
          className={`transition-all duration-700 ease-out ${
            mounted ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          }`}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#C6A15B]/30 bg-[#C6A15B]/10 px-3.5 py-1.5 font-[JetBrains_Mono] text-xs font-medium tracking-wide text-[#E8D2A0]">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#D9BC7E] opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#D9BC7E]" />
            </span>
            PARA AGENCIAS DE REPARACIÓN DE CRÉDITO
          </span>

          <h1 className="mt-6 font-[Space_Grotesk] text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
            Escala tu agencia sin contratar,{" "}
            <span className="relative inline-block whitespace-nowrap">
              <span className="bg-gradient-to-r from-[#D9BC7E] to-[#E8D2A0] bg-clip-text text-transparent">
                entrenar ni supervisar
              </span>
              <svg
                viewBox="0 0 300 12"
                className="absolute -bottom-1 left-0 h-3 w-full origin-left"
                style={{
                  animation: mounted ? "hsUnderline .9s .5s cubic-bezier(.22,1,.36,1) both" : "none",
                }}
                preserveAspectRatio="none"
              >
                <path
                  d="M2 8.5C60 2.5 150 2.5 298 8.5"
                  fill="none"
                  stroke="url(#hsUnderlineGrad)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient id="hsUnderlineGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#C6A15B" />
                    <stop offset="100%" stopColor="#F0D9B5" />
                  </linearGradient>
                </defs>
              </svg>
            </span>{" "}
            a nadie.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-stone-400">
            Somos el equipo operativo detrás de agencias de reparación de crédito que
            quieren crecer. Analizamos reportes, redactamos disputas y damos
            seguimiento a tus clientes, dentro del software que ya usas y bajo el
            estándar Metro 2, CFPB y FTC.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#contacto"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#C6A15B] px-6 py-3.5 text-sm font-semibold text-[#201705] shadow-lg shadow-[#C6A15B]/25 transition hover:-translate-y-0.5 hover:bg-[#D9BC7E] hover:shadow-[#D9BC7E]/30"
            >
              Agenda una llamada
              <IconArrow className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#planes"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white/10"
            >
              Ver planes y precios
            </a>
          </div>

          <div className="mt-12 grid grid-cols-3 gap-6 border-t border-white/10 pt-8">
            <div>
              <p className="font-[Space_Grotesk] text-2xl font-bold text-white">{agencias}</p>
              <p className="mt-1 text-xs text-stone-500">Agencias apoyadas</p>
            </div>
            <div>
              <p className="font-[Space_Grotesk] text-2xl font-bold text-white">24–48h</p>
              <p className="mt-1 text-xs text-stone-500">Primer ciclo de disputas</p>
            </div>
            <div>
              <p className="font-[Space_Grotesk] text-2xl font-bold text-white">{reduccion}%</p>
              <p className="mt-1 text-xs text-stone-500">Reducción de negativos</p>
            </div>
          </div>
        </div>

        {/* Tarjeta de resultados — elemento firma */}
        <div
          className={`relative transition-all duration-700 ease-out ${
            mounted ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
          }`}
          style={{ transitionDelay: "150ms" }}
        >
          <div className="rounded-3xl border border-white/10 bg-[#17130c]/80 shadow-2xl shadow-black/50 backdrop-blur transition-transform duration-500 hover:-translate-y-1">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div>
                <p className="font-[JetBrains_Mono] text-[11px] uppercase tracking-widest text-stone-500">
                  Resultados por cliente
                </p>
                <p className="mt-0.5 font-[Space_Grotesk] text-sm font-semibold text-white">
                  Promedio en los primeros 90 días
                </p>
              </div>
              <span className="rounded-full bg-[#C6A15B]/15 px-2.5 py-1 font-[JetBrains_Mono] text-[11px] font-semibold text-[#E8D2A0]">
                Metro 2
              </span>
            </div>

            <div className="divide-y divide-white/5 px-5">
              <div className="flex items-center gap-4 py-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#C6A15B]/10 text-[#D9BC7E]">
                  <IconFileMinus className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm text-stone-400">Cuentas negativas eliminadas</p>
                  <p className="truncate text-[11px] text-stone-600">promedio por cliente activo</p>
                </div>
                <p className="shrink-0 font-[Space_Grotesk] text-2xl font-bold text-white">{cuentas}</p>
              </div>

              <div className="flex items-center gap-4 py-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E8D2A0]/10 text-[#E8D2A0]">
                  <IconTrendUp className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm text-stone-400">Puntos de score ganados</p>
                  <p className="truncate text-[11px] text-stone-600">en los primeros 3 ciclos</p>
                </div>
                <p className="shrink-0 font-[Space_Grotesk] text-2xl font-bold text-white">+{puntos}</p>
              </div>

              <div className="flex items-center gap-4 py-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#C6A15B]/10 text-[#D9BC7E]">
                  <IconClock className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm text-stone-400">Tiempo de respuesta</p>
                  <p className="truncate text-[11px] text-stone-600">hasta la primera actualización</p>
                </div>
                <p className="shrink-0 font-[Space_Grotesk] text-2xl font-bold text-white">21 días</p>
              </div>
            </div>

            <div className="border-t border-white/10 px-5 py-4">
              <div className="flex items-center justify-between font-[JetBrains_Mono] text-[11px] text-stone-500">
                <span>Score inicial</span>
                <span>Score actual</span>
              </div>
              <div className="relative mt-2 h-2 rounded-full bg-white/10">
                <div
                  className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-[#C6A15B] to-[#E8D2A0] transition-all duration-[1600ms] ease-out"
                  style={{ width: mounted ? "70%" : "0%" }}
                />
                <span
                  className="absolute -top-6 -translate-x-1/2 font-[JetBrains_Mono] text-[11px] font-semibold text-[#E8D2A0] transition-all duration-[1600ms] ease-out"
                  style={{ left: mounted ? "70%" : "0%", opacity: mounted ? 1 : 0 }}
                >
                  +{puntos} pts
                </span>
              </div>
            </div>
          </div>

          <div className="absolute -bottom-5 -right-5 hidden rounded-xl border border-white/10 bg-[#17130c] px-4 py-3 shadow-xl sm:block">
            <p className="font-[JetBrains_Mono] text-[11px] text-stone-500">Estándar activo</p>
            <p className="font-[Space_Grotesk] text-sm font-semibold text-white">Metro 2 · CFPB · FTC</p>
          </div>
        </div>
      </div>

      {/* Cinta en movimiento — firma visual */}
      <div className="relative mt-20 border-y border-white/10 bg-white/[0.02] py-3.5">
        <div className="flex w-max animate-[hsMarquee_32s_linear_infinite] hover:[animation-play-state:paused]">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center gap-x-10 pr-10">
              {TICKER_ITEMS.map((item, i) => (
                <span
                  key={`${copy}-${i}`}
                  className="flex items-center gap-x-10 font-[JetBrains_Mono] text-xs tracking-widest text-stone-500"
                >
                  <span className="text-stone-300">{item}</span>
                  <span className="text-[#C6A15B]">◆</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ Quiénes Somos ------------------------------ */

function About() {
  return (
    <section id="nosotros" className="bg-stone-50 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <span className="font-[JetBrains_Mono] text-xs font-semibold uppercase tracking-widest text-[#8A6A28]">
              Quiénes somos
            </span>
            <h2 className="mt-4 font-[Space_Grotesk] text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
              El equipo operativo que tu agencia no tiene que contratar.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-stone-600">
              HS Assistant nació para resolver el cuello de botella de toda agencia de
              reparación de crédito en crecimiento: el trabajo operativo. Nos integramos
              a tu operación como una extensión de tu equipo, dominando por completo el
              stack tecnológico que usan las agencias de crédito hoy.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-stone-600">
              Trabajamos directamente en{" "}
              <strong className="font-semibold text-stone-900">Credit Repair Cloud</strong>,{" "}
              <strong className="font-semibold text-stone-900">Dispute Fox</strong> y{" "}
              <strong className="font-semibold text-stone-900">Credit Hero</strong>, y
              analizamos reportes provenientes de{" "}
              <strong className="font-semibold text-stone-900">IdentityIQ</strong>,{" "}
              <strong className="font-semibold text-stone-900">Smart Credit</strong> y{" "}
              <strong className="font-semibold text-stone-900">Free Score Now</strong>,
              siempre bajo los estándares de Metro 2, la CFPB y la FTC. Y algo clave: somos
              100% flexibles — usamos las cartas y plantillas que tu agencia ya utiliza,
              sin imponer procesos ajenos a tu marca.
            </p>

            <div className="mt-8 flex flex-wrap gap-2">
              {STANDARDS.map((s) => (
                <span
                  key={s}
                  className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-stone-700 shadow-sm transition hover:-translate-y-0.5 hover:border-[#D9BC7E] hover:text-[#8A6A28]"
                >
                  <IconShield className="h-3.5 w-3.5 text-[#A98230]" />
                  {s}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={120} className="space-y-4">
            <div className="rounded-3xl border border-stone-200 bg-white p-7 shadow-sm">
              <p className="font-[JetBrains_Mono] text-xs font-semibold uppercase tracking-widest text-stone-400">
                Software de gestión
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {SOFTWARE.map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-stone-200 bg-stone-50 px-4 py-2 font-[Space_Grotesk] text-sm font-semibold text-stone-900 transition hover:border-[#D9BC7E] hover:bg-[#F6EFDE]"
                  >
                    {s}
                  </span>
                ))}
              </div>

              <p className="mt-6 font-[JetBrains_Mono] text-xs font-semibold uppercase tracking-widest text-stone-400">
                Análisis de reportes de crédito
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {REPORT_TOOLS.map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-stone-200 bg-stone-50 px-4 py-2 font-[Space_Grotesk] text-sm font-semibold text-stone-900 transition hover:border-[#D9BC7E] hover:bg-[#F6EFDE]"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-3xl border border-[#F0E4C4] bg-[#F6EFDE] p-5">
              <IconCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#A98230]" />
              <p className="text-sm leading-relaxed text-[#4A3A18]">
                Usamos tus propias cartas y plantillas de disputa. Cero procesos
                impuestos, cero pérdida de identidad de marca frente a tu cliente.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ Cómo Funciona ------------------------------ */

function HowItWorks() {
  const [lineRef, lineVisible] = useReveal(0.3);

  return (
    <section id="proceso" className="bg-[#0b0906] py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="font-[JetBrains_Mono] text-xs font-semibold uppercase tracking-widest text-[#D9BC7E]">
            Cómo funciona
          </span>
          <h2 className="mt-4 font-[Space_Grotesk] text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Un proceso operativo simple, pensado para no interrumpir tu agencia
          </h2>
        </Reveal>

        <div ref={lineRef} className="relative mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="pointer-events-none absolute left-0 right-0 top-[52px] hidden h-px bg-white/10 md:block">
            <div
              className="h-full bg-gradient-to-r from-[#C6A15B] to-[#E8D2A0] transition-all duration-[1400ms] ease-out"
              style={{ width: lineVisible ? "100%" : "0%" }}
            />
          </div>
          {STEPS.map((step, i) => {
            const Icon = step.icon;
            return (
              <Reveal key={step.n} delay={i * 140}>
                <div className="relative rounded-3xl border border-white/10 bg-[#17130c] p-7 transition duration-300 hover:-translate-y-1.5 hover:border-[#C6A15B]/30 hover:shadow-xl hover:shadow-[#C6A15B]/5">
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#C6A15B]/10 text-[#D9BC7E]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-[JetBrains_Mono] text-3xl font-bold text-white/10">
                      {step.n}
                    </span>
                  </div>
                  <h3 className="mt-6 font-[Space_Grotesk] text-lg font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-stone-400">{step.desc}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ Planes y Precios ------------------------------ */

function Pricing() {
  return (
    <section id="planes" className="bg-[#0b0906] py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="font-[JetBrains_Mono] text-xs font-semibold uppercase tracking-widest text-[#D9BC7E]">
            Planes y precios
          </span>
          <h2 className="mt-4 font-[Space_Grotesk] text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Un plan para cada etapa de crecimiento de tu agencia
          </h2>
          <p className="mt-4 text-stone-400">
            Todos los planes incluyen cumplimiento CFPB / FTC y flexibilidad total para
            usar tus propias cartas. La diferencia está en velocidad de procesamiento y
            nivel de soporte.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PLANS.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 100}>
              <div
                className={`relative flex h-full flex-col overflow-hidden rounded-3xl border p-7 transition duration-300 hover:-translate-y-1.5 ${
                  plan.popular
                    ? "border-[#C6A15B]/60 bg-[#17130c] shadow-xl shadow-[#C6A15B]/10 lg:-translate-y-3"
                    : "border-white/10 bg-[#17130c]/60 hover:border-white/20"
                }`}
                style={plan.popular ? { animation: "hsPulseRing 2.6s ease-in-out infinite" } : undefined}
              >
                {plan.popular && (
                  <span className="absolute right-5 top-5 rounded-full bg-[#C6A15B]/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-[#E8D2A0]">
                    Más Popular
                  </span>
                )}

                <h3 className="font-[Space_Grotesk] text-lg font-semibold text-white">{plan.name}</h3>
                <p className="mt-1 text-xs text-stone-500">{plan.range}</p>

                <div className="mt-5 flex items-baseline gap-1.5">
                  <span className="font-[Space_Grotesk] text-4xl font-bold text-white">{plan.price}</span>
                  <span className="text-sm text-stone-500">{plan.unit}</span>
                </div>

                <ul className="mt-7 space-y-3 border-t border-white/10 pt-6">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-stone-300">
                      <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#D9BC7E]" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contacto"
                  className={`mt-8 inline-flex items-center justify-center rounded-lg px-5 py-3 text-sm font-semibold transition ${
                    plan.popular
                      ? "bg-[#C6A15B] text-[#201705] hover:bg-[#D9BC7E]"
                      : "border border-white/15 text-white hover:bg-white/5"
                  }`}
                >
                  Elegir {plan.name}
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* -------------------------------- Contacto -------------------------------- */

function Contact() {
  const [form, setForm] = useState({
    nombre: "",
    agencia: "",
    email: "",
    telefono: "",
    clientes: CLIENT_RANGES[0],
    mensaje: "",
  });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="contacto" className="bg-stone-50 py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-5 lg:gap-16">
          <Reveal className="lg:col-span-2">
            <span className="font-[JetBrains_Mono] text-xs font-semibold uppercase tracking-widest text-[#8A6A28]">
              Contacto
            </span>
            <h2 className="mt-4 font-[Space_Grotesk] text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
              Hablemos de cómo escalar tu agencia
            </h2>
            <p className="mt-5 text-stone-600">
              Cuéntanos sobre tu agencia y tu volumen actual de clientes. Un especialista
              te contactará para armar el plan que mejor se ajuste a tu operación.
            </p>

            <div className="mt-8 space-y-4">
              <div className="rounded-3xl border border-teal-100 bg-teal-50 p-6 transition hover:-translate-y-0.5 hover:shadow-md">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-teal-600 text-white">
                    <IconWhatsapp className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-[Space_Grotesk] font-semibold text-stone-900">
                      Atención rápida por WhatsApp
                    </p>
                    <p className="text-sm text-stone-600">Respuesta en minutos, no en días.</p>
                  </div>
                </div>
                <a
                  href="https://wa.me/573244707930"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-teal-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-teal-700"
                >
                  <IconWhatsapp className="h-4 w-4" />
                  Escribir al +57 324 470 7930
                </a>
              </div>

              <div className="rounded-3xl border border-stone-200 bg-white p-6 transition hover:-translate-y-0.5 hover:shadow-md">
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-stone-900 text-white">
                    <IconMail className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-[Space_Grotesk] font-semibold text-stone-900">
                      Escríbenos por correo
                    </p>
                    <p className="text-sm text-stone-600">hsolano267@gmail.com</p>
                  </div>
                </div>
                <a
                  href="mailto:hsolano267@gmail.com"
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-stone-300 bg-white px-5 py-3 text-sm font-semibold text-stone-800 transition hover:bg-stone-100"
                >
                  <IconMail className="h-4 w-4" />
                  Enviar correo
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={140} className="lg:col-span-3">
            {sent ? (
              <div className="flex h-full flex-col items-center justify-center rounded-3xl border border-stone-200 bg-white p-10 text-center shadow-sm">
                <span
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-[#C6A15B] text-white"
                  style={{ animation: "hsPopIn .5s cubic-bezier(.22,1,.36,1) both" }}
                >
                  <IconCheck className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-[Space_Grotesk] text-xl font-semibold text-stone-900">
                  ¡Solicitud enviada!
                </h3>
                <p className="mt-2 max-w-sm text-sm text-stone-600">
                  Gracias, {form.nombre || "dueño de agencia"}. Nuestro equipo revisará tu
                  información y te contactará muy pronto.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="rounded-3xl border border-stone-200 bg-white p-7 shadow-sm sm:p-8"
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-stone-700">
                      Nombre completo
                    </label>
                    <input
                      required
                      type="text"
                      name="nombre"
                      value={form.nombre}
                      onChange={handleChange}
                      placeholder="Tu nombre"
                      className="w-full rounded-lg border border-stone-300 bg-stone-50 px-4 py-2.5 text-sm text-stone-900 outline-none transition focus:border-[#C6A15B] focus:bg-white focus:ring-2 focus:ring-[#F0E4C4]"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-stone-700">
                      Nombre de la agencia
                    </label>
                    <input
                      required
                      type="text"
                      name="agencia"
                      value={form.agencia}
                      onChange={handleChange}
                      placeholder="Nombre de tu agencia"
                      className="w-full rounded-lg border border-stone-300 bg-stone-50 px-4 py-2.5 text-sm text-stone-900 outline-none transition focus:border-[#C6A15B] focus:bg-white focus:ring-2 focus:ring-[#F0E4C4]"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-stone-700">
                      Correo electrónico
                    </label>
                    <input
                      required
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="tucorreo@agencia.com"
                      className="w-full rounded-lg border border-stone-300 bg-stone-50 px-4 py-2.5 text-sm text-stone-900 outline-none transition focus:border-[#C6A15B] focus:bg-white focus:ring-2 focus:ring-[#F0E4C4]"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-stone-700">
                      Teléfono / WhatsApp
                    </label>
                    <input
                      type="tel"
                      name="telefono"
                      value={form.telefono}
                      onChange={handleChange}
                      placeholder="+1 (___) ___-____"
                      className="w-full rounded-lg border border-stone-300 bg-stone-50 px-4 py-2.5 text-sm text-stone-900 outline-none transition focus:border-[#C6A15B] focus:bg-white focus:ring-2 focus:ring-[#F0E4C4]"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="mb-1.5 block text-sm font-medium text-stone-700">
                      Número actual de clientes
                    </label>
                    <select
                      name="clientes"
                      value={form.clientes}
                      onChange={handleChange}
                      className="w-full rounded-lg border border-stone-300 bg-stone-50 px-4 py-2.5 text-sm text-stone-900 outline-none transition focus:border-[#C6A15B] focus:bg-white focus:ring-2 focus:ring-[#F0E4C4]"
                    >
                      {CLIENT_RANGES.map((r) => (
                        <option key={r} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="mb-1.5 block text-sm font-medium text-stone-700">
                      Cuéntanos sobre tu agencia
                    </label>
                    <textarea
                      name="mensaje"
                      value={form.mensaje}
                      onChange={handleChange}
                      rows={4}
                      placeholder="¿Qué necesitas resolver hoy en tu operación?"
                      className="w-full resize-none rounded-lg border border-stone-300 bg-stone-50 px-4 py-2.5 text-sm text-stone-900 outline-none transition focus:border-[#C6A15B] focus:bg-white focus:ring-2 focus:ring-[#F0E4C4]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#C6A15B] px-6 py-3.5 text-sm font-semibold text-[#201705] shadow-lg shadow-[#C6A15B]/20 transition hover:-translate-y-0.5 hover:bg-[#D9BC7E] sm:w-auto"
                >
                  Enviar solicitud
                  <IconArrow className="h-4 w-4" />
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------- Footer --------------------------------- */

function Footer() {
  return (
    <footer className="relative bg-[#0b0906] pt-16">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C6A15B]/60 to-transparent" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 border-b border-white/10 pb-12 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#C6A15B] font-[Space_Grotesk] text-sm font-bold text-[#D9BC7E]">
                HS
              </span>
              <span className="font-[Space_Grotesk] text-lg font-semibold text-white">HS Assistant</span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-stone-400">
              El equipo operativo de agencias de reparación de crédito que quieren
              escalar sin contratar, entrenar ni supervisar personal.
            </p>
            <div className="mt-5 space-y-2">
              <a
                href="https://wa.me/573244707930"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-sm text-stone-400 transition hover:text-teal-400"
              >
                <IconWhatsapp className="h-4 w-4" />
                +57 324 470 7930
              </a>
              <a
                href="mailto:hsolano267@gmail.com"
                className="flex items-center gap-2 text-sm text-stone-400 transition hover:text-white"
              >
                <IconMail className="h-4 w-4" />
                hsolano267@gmail.com
              </a>
            </div>
          </div>

          <div>
            <p className="font-[Space_Grotesk] text-sm font-semibold text-white">Mapa del sitio</p>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-stone-400 transition hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-[Space_Grotesk] text-sm font-semibold text-white">Cumplimiento y estándares</p>
            <ul className="mt-4 space-y-2.5 text-sm text-stone-400">
              <li>Metodología alineada a Metro 2</li>
              <li>Prácticas conforme a la CFPB</li>
              <li>Prácticas conforme a la FTC</li>
              <li>Flexibilidad total con cartas propias</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 py-6 sm:flex-row">
          <p className="font-[JetBrains_Mono] text-xs text-stone-500">
            © {new Date().getFullYear()} HS Assistant. Todos los derechos reservados.
          </p>
          <p className="font-[JetBrains_Mono] text-xs text-stone-500">
            Aliado operativo para agencias de reparación de crédito
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ---------------------------------- App ---------------------------------- */

export default function App() {
  useSiteEffects();

  return (
    <div className="min-h-screen bg-[#0b0906] font-[Inter] antialiased">
      <Header />
      <main>
        <Hero />
        <About />
        <HowItWorks />
        <Pricing />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}