/*
 * Dirección visual: “Brújula financiera”. La portada usa una estructura editorial
 * asimétrica: tinta petróleo para confianza, marfil para lectura, esmeralda para
 * movimiento y oro para decisiones. El contenido parte de la misión, visión y
 * portafolio entregados por FLuxia. Todos los CTAs de contacto abren WhatsApp.
 */
import { useState, type ReactNode } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Facebook,
  Menu,
  MoveUpRight,
  ShieldCheck,
  X,
} from "lucide-react";

const WHATSAPP_NUMBER = "573015942866";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hola FLuxia, quiero conocer sus servicios de acompañamiento financiero.")}`;
const FACEBOOK_URL = "https://www.facebook.com/share/1DFqmb1adr/";
const ASSET_BASE = `${import.meta.env.BASE_URL}assets/`;
const LOGO_URL = `${ASSET_BASE}fluxia-logo-original-fiel.png`;
const HERO_IMAGE_URL = `${ASSET_BASE}fluxia-hero-finanzas.webp`;
const SERVICES_IMAGE_URL = `${ASSET_BASE}fluxia-servicios-asesoria.webp`;
const GROWTH_IMAGE_URL = `${ASSET_BASE}fluxia-crecimiento-empresarial.webp`;
const SYMBOL_URL = `${ASSET_BASE}fluxia-symbolo-brillante.webp`;

const navigation = [
  { label: "Qué hacemos", href: "#servicios" },
  { label: "Nuestra mirada", href: "#mirada" },
  { label: "Cómo acompañamos", href: "#proceso" },
];

const serviceFamilies = [
  {
    number: "01",
    title: "Ordena",
    eyebrow: "Punto de partida",
    body: "Entiende tus recursos, reconoce tus hábitos y construye una base financiera más clara para tomar decisiones con calma.",
    tags: ["Hábitos saludables", "Organización"],
    tone: "light",
  },
  {
    number: "02",
    title: "Impulsa",
    eyebrow: "Punto de acción",
    body: "Convierte la orientación en herramientas prácticas para fortalecer tu organización financiera personal, empresarial o de emprendimiento.",
    tags: ["Herramientas prácticas", "Seguimiento"],
    tone: "green",
  },
  {
    number: "03",
    title: "Expande",
    eyebrow: "Punto de avance",
    body: "Acompaña el crecimiento con una mirada integral, hábitos sostenibles y estrategias que conectan estabilidad con futuro.",
    tags: ["Estrategia integral", "Crecimiento sostenible"],
    tone: "dark",
  },
];

function WhatsAppLink({
  children,
  className = "",
  label,
}: {
  children: ReactNode;
  className?: string;
  label?: string;
}) {
  return (
    <a
      className={className}
      href={WHATSAPP_URL}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
    >
      {children}
    </a>
  );
}

function SectionMarker({
  number,
  label,
  light = false,
}: {
  number: string;
  label: string;
  light?: boolean;
}) {
  return (
    <div className={`flex items-center gap-3 ${light ? "text-[#d4e6d1]" : "text-[#0f5a3c]"}`}>
      <span className={`font-sans text-xs font-extrabold tracking-[0.2em] ${light ? "text-[#b6f23b]" : "text-[#0f5a3c]"}`}>
        {number}
      </span>
      <span className={`h-px w-8 ${light ? "bg-[#b6f23b]/70" : "bg-[#0f5a3c]/45"}`} />
      <span className="eyebrow">{label}</span>
    </div>
  );
}

function BrandLogo({ compact = false }: { compact?: boolean }) {
  return (
    <a href="#inicio" className="group inline-flex items-center" aria-label="FLuxia, volver al inicio">
      <span className={`relative flex items-center overflow-hidden border-l-2 border-[#62d33f] bg-transparent ${compact ? "h-11 w-[150px]" : "h-12 w-[184px]"}`}>
        <img
          src={LOGO_URL}
          alt="FLuxia S.A.S."
          className="logo-original h-full w-full object-contain object-center drop-shadow-[0_2px_5px_rgba(244,240,230,.25)] transition-transform duration-200 group-hover:scale-[1.04]"
        />
      </span>
    </a>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#f4f0e6] text-[#071c1b]">
      <header className="absolute left-0 right-0 top-0 z-30">
        <div className="container flex items-center justify-between py-5">
          <BrandLogo />
          <nav className="hidden items-center gap-8 lg:flex" aria-label="Navegación principal">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="link-underline font-sans text-[0.69rem] font-extrabold uppercase tracking-[0.15em] text-[#f4f0e6] transition-colors hover:text-[#b6f23b]"
              >
                {item.label}
              </a>
            ))}
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 border-l border-[#d4e6d1]/30 pl-7 font-sans text-[0.69rem] font-extrabold uppercase tracking-[0.15em] text-[#f4f0e6] transition-colors hover:text-[#b6f23b]"
              aria-label="Visitar Facebook de FLuxia"
            >
              <Facebook className="h-4 w-4 text-[#b6f23b] transition-transform duration-200 group-hover:scale-110" />
              Facebook
            </a>
          </nav>
          <div className="hidden lg:block">
            <WhatsAppLink
              className="group inline-flex items-center gap-3 bg-[#b6f23b] px-5 py-3 font-sans text-[0.68rem] font-extrabold uppercase tracking-[0.13em] text-[#071c1b] transition duration-200 hover:bg-[#e9b949] active:scale-[0.97]"
              label="Escribir a FLuxia por WhatsApp"
            >
              <span>Hablemos</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </WhatsAppLink>
          </div>
          <button
            type="button"
            className="flex h-11 w-11 items-center justify-center border border-[#d4e6d1]/50 text-[#f4f0e6] lg:hidden"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((current) => !current)}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
        {menuOpen && (
          <nav className="border-t border-[#d4e6d1]/20 bg-[#071c1b] px-5 py-6 lg:hidden" aria-label="Navegación móvil">
            <div className="container flex flex-col gap-5">
              {navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="font-sans text-xs font-extrabold uppercase tracking-[0.15em] text-[#f4f0e6]"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 border-t border-[#d4e6d1]/20 pt-5 font-sans text-xs font-extrabold uppercase tracking-[0.15em] text-[#f4f0e6]"
                aria-label="Visitar Facebook de FLuxia"
              >
                <Facebook className="h-4 w-4 text-[#b6f23b]" />
                Facebook de FLuxia
              </a>
              <WhatsAppLink
                className="inline-flex items-center justify-between bg-[#b6f23b] px-4 py-3 font-sans text-xs font-extrabold uppercase tracking-[0.13em] text-[#071c1b]"
                label="Escribir a FLuxia por WhatsApp"
              >
                Hablemos por WhatsApp <MoveUpRight className="h-4 w-4" />
              </WhatsAppLink>
            </div>
          </nav>
        )}
      </header>

      <main>
        <section id="inicio" className="relative min-h-[720px] overflow-hidden bg-[#071c1b] text-[#f4f0e6] lg:min-h-[780px]">
          <div className="absolute inset-0 bg-[#071c1b]" />
          <img src={HERO_IMAGE_URL} alt="Flujos abstractos en verde y dorado" className="flow-drift absolute inset-0 h-full w-full object-cover opacity-45 saturate-[0.78]" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,#071c1b_2%,rgba(7,28,27,.94)_38%,rgba(7,28,27,.34)_78%,rgba(7,28,27,.18))]" />
          <div className="flux-grid absolute inset-0 opacity-50" />
          <div className="flux-texture absolute inset-0 opacity-30" />
          <div className="container relative flex min-h-[720px] items-end pb-16 pt-36 lg:min-h-[780px] lg:pb-24">
            <div className="grid w-full items-end gap-12 lg:grid-cols-[minmax(0,0.94fr)_minmax(260px,0.46fr)]">
              <div className="max-w-3xl">
                <div className="reveal-up inline-flex items-center gap-3 border border-[#b6f23b]/45 bg-[#071c1b]/40 px-3 py-2 text-[#d9ead0] backdrop-blur-sm">
                  <span className="h-2 w-2 bg-[#b6f23b]" />
                  <span className="eyebrow">Acompañamiento financiero</span>
                </div>
                <h1 className="display-face reveal-up reveal-delay-1 mt-7 max-w-4xl text-[clamp(3.6rem,8vw,7.8rem)] leading-[0.89] text-[#f4f0e6]">
                  Tus finanzas también pueden <span className="text-[#b6f23b]">tener una ruta.</span>
                </h1>
                <div className="reveal-up reveal-delay-2 mt-9 flex flex-col gap-7 sm:flex-row sm:items-center">
                  <p className="max-w-md text-base leading-7 text-[#d4e6d1] sm:text-lg">
                    Herramientas prácticas, asesoría clara y acompañamiento personalizado para ordenar tus recursos y avanzar con criterio.
                  </p>
                  <WhatsAppLink
                    className="group inline-flex w-fit shrink-0 items-center gap-4 bg-[#e9b949] px-5 py-4 font-sans text-xs font-extrabold uppercase tracking-[0.12em] text-[#071c1b] transition duration-200 hover:bg-[#b6f23b] active:scale-[0.97]"
                    label="Hablar con FLuxia por WhatsApp"
                  >
                    <span>Conversemos</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </WhatsAppLink>
                </div>
              </div>
              <div className="hidden justify-self-end lg:block">
                <div className="border-l border-[#b6f23b]/60 pl-7">
                  <p className="eyebrow text-[#b6f23b]">FLuxia S.A.S.</p>
                  <p className="mt-4 max-w-[210px] font-sans text-sm leading-6 text-[#d4e6d1]">
                    Claridad para tus decisiones. Dirección para tu crecimiento.
                  </p>
                  <div className="mt-16 flex items-center gap-3 text-[#d4e6d1]">
                    <ArrowDownRight className="h-5 w-5 text-[#b6f23b]" />
                    <span className="font-sans text-xs font-bold uppercase tracking-[0.16em]">Desliza para explorar</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute bottom-0 right-0 hidden h-16 w-1/4 bg-[#e9b949]/90 lg:block" aria-hidden="true" />
        </section>

        <section id="servicios" className="relative border-t border-[#0f5a3c]/15 bg-[#f4f0e6] py-24 lg:py-32">
          <div className="container">
            <div className="grid gap-14 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
              <div>
                <SectionMarker number="01" label="Lo que hacemos" />
                <h2 className="display-face mt-7 max-w-sm text-5xl leading-[0.96] text-[#071c1b] sm:text-6xl">
                  Una mejor relación con tus recursos comienza con claridad.
                </h2>
                <p className="mt-7 max-w-sm text-[0.98rem] leading-7 text-[#52615a]">
                  FLuxia acompaña a personas, empresas y emprendimientos con una mirada accesible, personalizada e integral.
                </p>
                <WhatsAppLink
                  className="group mt-9 inline-flex items-center gap-3 font-sans text-xs font-extrabold uppercase tracking-[0.13em] text-[#0f5a3c]"
                  label="Consultar servicios de FLuxia por WhatsApp"
                >
                  <span className="border-b-2 border-[#62d33f] pb-1">Ver cómo podemos acompañarte</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </WhatsAppLink>
              </div>
              <div className="space-y-3">
                {serviceFamilies.map((service) => (
                  <article
                    key={service.number}
                    className={`group relative overflow-hidden p-7 transition duration-200 hover:-translate-y-1 sm:p-9 ${
                      service.tone === "dark"
                        ? "bg-[#071c1b] text-[#f4f0e6]"
                        : service.tone === "green"
                          ? "bg-[#0f5a3c] text-[#f4f0e6]"
                          : "bg-[#dce8dc] text-[#071c1b]"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <span className={`font-sans text-sm font-extrabold tracking-[0.16em] ${service.tone === "light" ? "text-[#0f5a3c]" : "text-[#b6f23b]"}`}>
                        {service.number}
                      </span>
                      <ArrowUpRight className={`h-5 w-5 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1 ${service.tone === "light" ? "text-[#0f5a3c]" : "text-[#b6f23b]"}`} />
                    </div>
                    <div className="mt-12 grid gap-7 md:grid-cols-[0.8fr_1.35fr] md:items-end">
                      <div>
                        <p className={`eyebrow ${service.tone === "light" ? "text-[#0f5a3c]" : "text-[#b6f23b]"}`}>{service.eyebrow}</p>
                        <h3 className="display-face mt-3 text-4xl">{service.title}</h3>
                      </div>
                      <div>
                        <p className={`max-w-lg text-sm leading-6 ${service.tone === "light" ? "text-[#40574d]" : "text-[#d4e6d1]"}`}>{service.body}</p>
                        <div className="mt-5 flex flex-wrap gap-2">
                          {service.tags.map((tag) => (
                            <span key={tag} className={`border px-2.5 py-1 font-sans text-[0.62rem] font-extrabold uppercase tracking-[0.12em] ${service.tone === "light" ? "border-[#0f5a3c]/25 text-[#0f5a3c]" : "border-[#b6f23b]/30 text-[#d9ead0]"}`}>
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="mirada" className="relative overflow-hidden bg-[#dce8dc] py-24 lg:py-32">
          <div className="container">
            <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-24">
              <div className="relative order-2 lg:order-1">
                <div className="absolute -left-7 -top-7 h-28 w-28 border-l border-t border-[#0f5a3c]/40 sm:-left-12 sm:-top-12 sm:h-40 sm:w-40" aria-hidden="true" />
                <div className="relative overflow-hidden bg-[#0f5a3c]">
                  <img src={SERVICES_IMAGE_URL} alt="Mesa de trabajo para ordenar decisiones financieras" className="h-[440px] w-full object-cover mix-blend-screen opacity-90 sm:h-[540px]" />
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#071c1b]/60 via-transparent to-[#b6f23b]/10" />
                  <div className="absolute bottom-5 left-5 flex items-center gap-3 bg-[#f4f0e6] px-4 py-3 text-[#071c1b]">
                    <ShieldCheck className="h-5 w-5 text-[#0f5a3c]" />
                    <span className="font-sans text-[0.65rem] font-extrabold uppercase tracking-[0.12em]">Práctico · Claro · Cercano</span>
                  </div>
                </div>
              </div>
              <div className="order-1 lg:order-2">
                <SectionMarker number="02" label="Nuestra mirada" />
                <h2 className="display-face mt-7 max-w-xl text-5xl leading-[0.95] text-[#071c1b] sm:text-6xl">
                  Acompañar también es hacer simple lo importante.
                </h2>
                <div className="mt-9 max-w-xl space-y-5 text-[0.98rem] leading-7 text-[#40574d]">
                  <p>
                    La misión de FLuxia es brindar acompañamiento financiero accesible y personalizado, con herramientas prácticas, asesoría clara y soluciones integrales.
                  </p>
                  <p>
                    Así, cada persona, empresa o emprendimiento puede construir hábitos saludables, optimizar sus recursos y acercarse a una mayor estabilidad económica.
                  </p>
                </div>
                <div className="mt-10 flex items-center gap-5 border-t border-[#0f5a3c]/25 pt-6">
                  <img src={SYMBOL_URL} alt="Símbolo FLuxia" className="h-12 w-12 object-contain" />
                  <p className="max-w-xs font-sans text-xs font-bold uppercase leading-5 tracking-[0.11em] text-[#0f5a3c]">Educación financiera con dirección humana.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="proceso" className="relative border-t border-[#b6f23b]/20 bg-[#071c1b] py-24 text-[#f4f0e6] lg:py-32">
          <div className="container">
            <div className="grid gap-14 lg:grid-cols-[0.74fr_1.26fr] lg:gap-24">
              <div>
                <SectionMarker number="03" label="Cómo acompañamos" light />
                <h2 className="display-face mt-7 max-w-sm text-5xl leading-[0.95] sm:text-6xl">
                  Un proceso que se mueve contigo.
                </h2>
                <p className="mt-7 max-w-sm text-[0.98rem] leading-7 text-[#d4e6d1]">
                  Educación y acompañamiento financiero para convertir intención en práctica, con pasos que puedas reconocer y sostener.
                </p>
                <div className="mt-10 overflow-hidden">
                  <div className="relative h-64 overflow-hidden bg-[#0f5a3c]">
                    <img src={GROWTH_IMAGE_URL} alt="Arquitectura abstracta que representa crecimiento" className="h-full w-full object-cover opacity-55 grayscale-[38%] saturate-[0.7]" />
                    <div className="absolute inset-0 bg-[#071c1b]/35" aria-hidden="true" />
                  </div>
                </div>
              </div>
              <div className="space-y-0 border-t border-[#d4e6d1]/25">
                {[
                  { number: "01", title: "Escuchamos tu punto de partida", body: "Reconocemos tu contexto, tus objetivos y los hábitos que hoy influyen en tus decisiones." },
                  { number: "02", title: "Traducimos lo complejo", body: "Llevamos la conversación financiera a herramientas y pasos claros, prácticos y aplicables." },
                  { number: "03", title: "Construimos una ruta", body: "Definimos un acompañamiento que conecte orden, estabilidad y crecimiento sostenible." },
                ].map((step) => (
                  <div key={step.number} className="grid gap-6 border-b border-[#d4e6d1]/25 py-8 sm:grid-cols-[84px_1fr] sm:gap-10 sm:py-10">
                    <span className="font-sans text-sm font-extrabold tracking-[0.16em] text-[#b6f23b]">{step.number}</span>
                    <div>
                      <h3 className="display-face text-3xl text-[#f4f0e6]">{step.title}</h3>
                      <p className="mt-3 max-w-lg text-sm leading-6 text-[#b9cdbb]">{step.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden bg-[#e9b949] py-24 lg:py-32">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border-[1px] border-[#071c1b]/20 sm:h-96 sm:w-96" aria-hidden="true" />
          <div className="container relative">
            <div className="grid items-end gap-10 lg:grid-cols-[1fr_0.55fr] lg:gap-20">
              <div>
                <p className="eyebrow text-[#0f5a3c]">El siguiente paso puede ser una conversación.</p>
                <h2 className="display-face mt-6 max-w-4xl text-[clamp(3.4rem,7vw,7.1rem)] leading-[0.86] text-[#071c1b]">
                  Ordena. Decide. Avanza.
                </h2>
              </div>
              <div className="lg:pb-2">
                <p className="max-w-sm text-base leading-7 text-[#274239]">Cuéntanos qué quieres mejorar y encontremos juntos el punto de partida.</p>
                <WhatsAppLink
                  className="group mt-8 inline-flex items-center gap-4 bg-[#071c1b] px-6 py-4 font-sans text-xs font-extrabold uppercase tracking-[0.13em] text-[#f4f0e6] transition duration-200 hover:bg-[#0f5a3c] active:scale-[0.97]"
                  label="Iniciar conversación con FLuxia por WhatsApp"
                >
                  <span>Escríbenos al WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </WhatsAppLink>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#071c1b] py-10 text-[#f4f0e6]">
        <div className="container">
          <div className="flex flex-col gap-8 border-b border-[#d4e6d1]/20 pb-8 md:flex-row md:items-end md:justify-between">
            <div>
              <BrandLogo compact />
              <p className="mt-5 max-w-xs text-sm leading-6 text-[#b9cdbb]">Acompañamiento financiero accesible, personalizado y con dirección.</p>
            </div>
            <div className="flex flex-col gap-7 md:items-end md:text-right">
              <div>
                <p className="eyebrow text-[#b6f23b]">Contacto directo</p>
                <WhatsAppLink className="mt-3 inline-flex items-center gap-2 font-sans text-sm font-bold text-[#f4f0e6] transition-colors hover:text-[#b6f23b]" label="Contactar a FLuxia por WhatsApp">
                  +57 301 594 2866 <ArrowUpRight className="h-4 w-4" />
                </WhatsAppLink>
              </div>
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 font-sans text-xs font-extrabold uppercase tracking-[0.13em] text-[#d4e6d1] transition-colors hover:text-[#b6f23b]"
                aria-label="Visitar Facebook de FLuxia"
              >
                <Facebook className="h-4 w-4 text-[#b6f23b]" />
                Síguenos en Facebook <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
          <div className="flex flex-col gap-3 pt-6 text-[0.65rem] font-bold uppercase tracking-[0.12em] text-[#78947f] sm:flex-row sm:items-center sm:justify-between">
            <span>FLuxia S.A.S. · NIT 902074053-1</span>
            <span>Educación y acompañamiento financiero</span>
          </div>
        </div>
      </footer>

      <WhatsAppLink
        className="fixed bottom-5 right-5 z-20 flex items-center gap-3 bg-[#b6f23b] px-4 py-3 font-sans text-[0.66rem] font-extrabold uppercase tracking-[0.1em] text-[#071c1b] shadow-[0_12px_32px_rgba(7,28,27,.24)] transition duration-200 hover:bg-[#e9b949] active:scale-[0.97] sm:right-8"
        label="Abrir WhatsApp de FLuxia"
      >
        <span className="h-2 w-2 rounded-full bg-[#0f5a3c]" />
        <span className="hidden sm:inline">WhatsApp directo</span>
        <MoveUpRight className="h-4 w-4" />
      </WhatsAppLink>
    </div>
  );
}
