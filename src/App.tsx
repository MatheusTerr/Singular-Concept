import React, { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  BrainCircuit,
  ChevronDown,
  Code2,
  Cpu,
  Edit3,
  Menu,
  Network,
  Save,
  ShieldCheck,
  Terminal,
  X,
  Zap,
} from "lucide-react";

type ContentState = {
  hero: {
    badge: string;
    titlePart1: string;
    titleHighlight: string;
    description: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  services: {
    headingPre: string;
    headingTitle: string;
    card1Title: string;
    card1Desc: string;
  };
};

const INITIAL_CONTENT: ContentState = {
  hero: {
    badge: "Sistema Operacional: Online",
    titlePart1: "Do Zero Absoluto \u00e0",
    titleHighlight: "Singularidade.",
    description:
      "Infraestrutura de T.I. inabal\u00e1vel encontra a Intelig\u00eancia Artificial soberana. Transformamos c\u00f3digo em vantagem injusta.",
    ctaPrimary: "Fale com um Arquiteto",
    ctaSecondary: "Explorar Ecossistema",
  },
  services: {
    headingPre: "Engenharia de T.I.",
    headingTitle: "Arquitetura para o Caos",
    card1Title: "Ciberseguran\u00e7a Ofensiva",
    card1Desc:
      "N\u00e3o apenas protegemos; antecipamos. Pentests cont\u00ednuos, Zero Trust Architecture e monitoramento 24/7.",
  },
};

const NAV_LINKS = [
  { href: "#services", label: "SERVI\u00c7OS" },
  { href: "#mas", label: "SOLU\u00c7\u00d5ES IA" },
  { href: "#about", label: "SOBRE" },
];

const STATS = [
  { label: "Uptime Garantido", value: "99.99%", color: "text-[#00E4FF]" },
  { label: "Amea\u00e7as Bloqueadas", value: "10M+", color: "text-white" },
  { label: "ROI M\u00e9dio em IA", value: "320%", color: "text-[#FF00E4]" },
  { label: "Projetos Entregues", value: "150+", color: "text-white" },
];

const MAS_STEPS = [
  { title: "Delibera\u00e7\u00e3o Cruzada", desc: "Agentes debatem e criticam respostas." },
  { title: "Alucina\u00e7\u00e3o Zero", desc: "Consenso remove erros factuais." },
];

const TAGS = ["// CLOUD_NATIVE", "// LLM_AGENTS", "// CYBER_SEC"];

const useOnScreen = (options?: IntersectionObserverInit) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const { root = null, rootMargin = "0px", threshold = 0 } = options || {};
  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        obs.unobserve(entry.target);
      }
    }, { root, rootMargin, threshold });
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [root, rootMargin, threshold]);
  return { ref, isVisible };
};

const EditableText = ({
  isAdmin,
  value,
  onChange,
  variant = "text",
  className = "",
  ariaLabel,
}: {
  isAdmin: boolean;
  value: string;
  onChange: (next: string) => void;
  variant?: "text" | "textarea";
  className?: string;
  ariaLabel?: string;
}) => {
  if (!isAdmin) return <span className={className}>{value}</span>;
  const base =
    "bg-white/10 border border-[#00E4FF] rounded px-2 py-1 text-white outline-none focus:ring-2 focus:ring-[#FF00E4] w-full transition-all";
  return variant === "textarea" ? (
    <textarea
      aria-label={ariaLabel}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className={`${base} min-h-[120px] resize-vertical ${className}`}
    />
  ) : (
    <input
      aria-label={ariaLabel}
      type="text"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className={`${base} ${className}`}
    />
  );
};

const Button = ({
  children,
  variant = "primary",
  className = "",
  onClick,
  type = "button",
}: {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "glow";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
}) => {
  const base =
    "px-8 py-4 rounded-lg font-bold transition-all duration-300 flex items-center gap-2 group relative overflow-hidden focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#00E4FF] focus-visible:ring-offset-[#0A0D15]";
  const variants = {
    primary:
      "bg-[#00E4FF] text-[#0A0D15] hover:shadow-[0_0_20px_rgba(0,228,255,0.4)]",
    secondary:
      "bg-transparent border border-[#00E4FF] text-[#00E4FF] hover:bg-[#00E4FF]/10",
    glow: "bg-[#FF00E4] text-white hover:shadow-[0_0_20px_rgba(255,0,228,0.4)]",
  } as const;
  return (
    <button type={type} onClick={onClick} className={`${base} ${variants[variant]} ${className}`}>
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </button>
  );
};

const Card = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => {
  const { ref, isVisible } = useOnScreen({ threshold: 0.2 });
  return (
    <div
      ref={ref}
      className={`relative rounded-xl border border-white/10 bg-[#11141D] p-8 overflow-hidden transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      } ${className}`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-[#00E4FF]/10 pointer-events-none" />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
};

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [content, setContent] = useState<ContentState>(INITIAL_CONTENT);

  const updateContent = <T extends keyof ContentState>(section: T, key: keyof ContentState[T], next: string) => {
    setContent((prev) => ({ ...prev, [section]: { ...prev[section], [key]: next } }));
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleBetaSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const email = new FormData(event.currentTarget).get("email")?.toString().trim();
    if (email) console.info(`Beta interest captured for ${email}`);
    event.currentTarget.reset();
  };

  return (
    <div className="min-h-screen bg-[#0A0D15] text-white font-sans selection:bg-[#FF00E4] selection:text-white overflow-x-hidden">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:bg-[#00E4FF] focus:text-[#0A0D15] focus:px-4 focus:py-2 focus:rounded"
      >
        Pular para o conte\u00fado
      </a>

      <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-2">
        {isAdmin && (
          <button
            type="button"
            onClick={() => {
              console.info("Persist admin changes hook here.");
              setIsAdmin(false);
            }}
            className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
            title="Salvar Altera\u00e7\u00f5es"
          >
            <Save size={20} className="text-black" />
          </button>
        )}
        <button
          type="button"
          onClick={() => setIsAdmin((prev) => !prev)}
          className={`w-12 h-12 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform ${
            isAdmin ? "bg-[#FF00E4] animate-pulse" : "bg-[#11141D] border border-white/20"
          }`}
          title="Alternar Modo Edi\u00e7\u00e3o"
          aria-pressed={isAdmin}
        >
          {isAdmin ? <X size={20} /> : <Edit3 size={20} className="text-[#00E4FF]" />}
        </button>
      </div>

      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-500 border-b border-white/5 ${
          scrolled ? "bg-[#0A0D15]/80 backdrop-blur-md py-4 shadow-lg" : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <button
            type="button"
            onClick={() => handleNavClick("#hero")}
            className="flex items-center gap-2 group"
            aria-label="Voltar ao topo"
          >
            <div className="w-8 h-8 bg-gradient-to-br from-[#00E4FF] to-[#FF00E4] rounded-lg flex items-center justify-center transform group-hover:rotate-45 transition-transform duration-500">
              <span className="font-bold text-[#0A0D15]">S</span>
            </div>
            <span className="text-xl font-bold tracking-widest text-white group-hover:text-[#00E4FF] transition-colors">
              SINGULAR
            </span>
          </button>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
            {isAdmin && <span className="text-[#FF00E4] font-mono text-xs animate-pulse">[ADMIN MODE]</span>}
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                type="button"
                className="hover:text-[#00E4FF] transition-colors"
                onClick={() => handleNavClick(link.href)}
              >
                {link.label}
              </button>
            ))}
            <Button variant="secondary" className="!px-6 !py-2 !text-xs">
              FALE COM ARQUITETO
            </Button>
          </div>

          <div className="md:hidden">
            <button
              type="button"
              aria-label="Menu"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="text-white p-2 rounded-md focus-visible:ring-2 focus-visible:ring-[#00E4FF]"
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-[#0A0D15]/95 border-t border-white/10">
            <div className="px-6 py-4 space-y-4">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.href}
                  type="button"
                  className="block w-full text-left text-white hover:text-[#00E4FF] transition-colors"
                  onClick={() => handleNavClick(link.href)}
                >
                  {link.label}
                </button>
              ))}
              <Button variant="secondary" className="w-full !justify-center">
                FALE COM ARQUITETO
              </Button>
            </div>
          </div>
        )}
      </nav>

      <main id="main">
        <section id="hero" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
            <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[280px] w-[280px] rounded-full bg-[#00E4FF] opacity-20 blur-[90px]" />
            <div className="absolute right-0 bottom-0 -z-10 h-[320px] w-[320px] rounded-full bg-[#FF00E4] opacity-10 blur-[110px]" />
          </div>

          <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#00E4FF]/30 bg-[#00E4FF]/5 backdrop-blur-sm">
                  <span className="w-2 h-2 rounded-full bg-[#00E4FF] animate-pulse" />
                  <span className="text-[#00E4FF] text-xs font-mono uppercase tracking-wider">
                    <EditableText
                      isAdmin={isAdmin}
                      value={content.hero.badge}
                      ariaLabel="Badge do hero"
                      onChange={(value) => updateContent("hero", "badge", value)}
                    />
                  </span>
                </div>

                <h1 className="text-5xl md:text-7xl font-bold leading-tight">
                  <EditableText
                    isAdmin={isAdmin}
                    value={content.hero.titlePart1}
                    ariaLabel="T\u00edtulo principal"
                    onChange={(value) => updateContent("hero", "titlePart1", value)}
                  />{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00E4FF] to-[#FF00E4]">
                    <EditableText
                      isAdmin={isAdmin}
                      value={content.hero.titleHighlight}
                      ariaLabel="Destaque do t\u00edtulo"
                      onChange={(value) => updateContent("hero", "titleHighlight", value)}
                    />
                  </span>
                </h1>

                <div className="text-lg md:text-xl text-gray-400 max-w-lg leading-relaxed border-l-2 border-[#FF00E4] pl-6">
                  <EditableText
                    isAdmin={isAdmin}
                    value={content.hero.description}
                    ariaLabel="Descri\u00e7\u00e3o do hero"
                    onChange={(value) => updateContent("hero", "description", value)}
                    variant="textarea"
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-4 pt-2">
                  <Button variant="primary">
                    <EditableText
                      isAdmin={isAdmin}
                      value={content.hero.ctaPrimary}
                      ariaLabel="CTA principal"
                      onChange={(value) => updateContent("hero", "ctaPrimary", value)}
                    />
                    {!isAdmin && (
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    )}
                  </Button>
                  <Button variant="secondary">
                    <EditableText
                      isAdmin={isAdmin}
                      value={content.hero.ctaSecondary}
                      ariaLabel="CTA secund\u00e1ria"
                      onChange={(value) => updateContent("hero", "ctaSecondary", value)}
                    />
                  </Button>
                </div>

                <div className="pt-4 flex flex-wrap gap-6 text-gray-500 text-sm font-mono opacity-60">
                  {TAGS.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>

              <div className="hidden md:flex justify-center relative animate-in fade-in zoom-in duration-1000 delay-300">
                <div className="relative w-80 h-80">
                  <div className="absolute inset-0 border border-[#00E4FF]/20 rounded-full animate-[spin_12s_linear_infinite]" />
                  <div className="absolute inset-8 border border-[#FF00E4]/20 rounded-full animate-[spin_16s_linear_infinite_reverse]" />
                  <div className="absolute inset-0 m-auto w-28 h-28 bg-gradient-to-br from-[#00E4FF]/20 to-[#FF00E4]/20 rounded-full blur-md backdrop-blur-xl flex items-center justify-center border border-white/10">
                    <BrainCircuit className="w-10 h-10 text-white animate-pulse" />
                  </div>
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-4 bg-[#11141D] p-3 rounded-xl border border-[#00E4FF]/30 shadow-[0_0_15px_rgba(0,228,255,0.2)] animate-bounce">
                    <Terminal className="w-5 h-5 text-[#00E4FF]" />
                  </div>
                  <div className="absolute bottom-6 right-0 bg-[#11141D] p-3 rounded-xl border border-[#FF00E4]/30 shadow-[0_0_15px_rgba(255,0,228,0.2)] animate-pulse">
                    <Network className="w-5 h-5 text-[#FF00E4]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce text-gray-500">
            <ChevronDown />
          </div>
        </section>

        <section className="py-12 border-y border-white/5 bg-[#0A0D15]/50 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <h3 className={`text-4xl font-bold ${stat.color} mb-2`}>{stat.value}</h3>
                <p className="text-sm text-gray-400 font-mono uppercase tracking-widest">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="services" className="py-28">
          <div className="max-w-7xl mx-auto px-6">
            <div className="mb-14 text-center">
              <span className="text-[#00E4FF] font-mono text-sm tracking-widest uppercase block mb-2">
                {content.services.headingPre}
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight leading-tight">
                {content.services.headingTitle}
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <Card className="md:col-span-2">
                <div className="flex flex-col gap-4">
                  <div className="w-12 h-12 bg-[#00E4FF]/10 rounded-lg flex items-center justify-center text-[#00E4FF]">
                    <ShieldCheck size={26} />
                  </div>
                  <h3 className="text-2xl font-bold text-white">
                    <EditableText
                      isAdmin={isAdmin}
                      value={content.services.card1Title}
                      ariaLabel="T\u00edtulo do servi\u00e7o 1"
                      onChange={(value) => updateContent("services", "card1Title", value)}
                    />
                  </h3>
                  <EditableText
                    isAdmin={isAdmin}
                    variant="textarea"
                    value={content.services.card1Desc}
                    ariaLabel="Descri\u00e7\u00e3o do servi\u00e7o 1"
                    onChange={(value) => updateContent("services", "card1Desc", value)}
                    className="text-gray-400 leading-relaxed"
                  />
                  {!isAdmin && (
                    <ArrowRight className="text-gray-600 group-hover:text-[#00E4FF] transition-colors self-end" />
                  )}
                </div>
              </Card>

              <Card>
                <div className="flex flex-col gap-4">
                  <div className="w-12 h-12 bg-white/5 rounded-lg flex items-center justify-center text-white">
                    <Cpu size={26} />
                  </div>
                  <h3 className="text-2xl font-bold">Cloud DevOps</h3>
                  <p className="text-gray-400 leading-relaxed">
                    IaC, escalabilidade autom\u00e1tica e otimiza\u00e7\u00e3o cont\u00ednua em multi-cloud.
                  </p>
                </div>
              </Card>

              <Card>
                <div className="flex flex-col gap-4">
                  <div className="w-12 h-12 bg-white/5 rounded-lg flex items-center justify-center text-white">
                    <Code2 size={26} />
                  </div>
                  <h3 className="text-2xl font-bold">High-Perf Software</h3>
                  <p className="text-gray-400 leading-relaxed">
                    Sistemas cr\u00edticos em Rust e Go. Quando milissegundos significam milh\u00f5es.
                  </p>
                </div>
              </Card>

              <Card className="md:col-span-2 bg-gradient-to-br from-[#11141D] to-[#0A0D15]">
                <div className="flex flex-col gap-6 md:flex-row md:items-center">
                  <div className="flex-1 space-y-4">
                    <div className="w-12 h-12 bg-[#FF00E4]/10 rounded-lg flex items-center justify-center text-[#FF00E4]">
                      <Zap size={26} />
                    </div>
                    <h3 className="text-2xl font-bold text-white">Migra\u00e7\u00e3o Legacy -&gt; Modern</h3>
                    <p className="text-gray-400 leading-relaxed">
                      Mon\u00f3litos viram microsservi\u00e7os sem downtime. Refatora\u00e7\u00e3o cir\u00fargica.
                    </p>
                  </div>
                  <ul className="flex-1 space-y-2 text-sm text-gray-400 font-mono">
                    <li className="flex items-center gap-2"><span className="text-[#FF00E4]">&gt;</span> D\u00e9bito T\u00e9cnico Radar</li>
                    <li className="flex items-center gap-2"><span className="text-[#FF00E4]">&gt;</span> Docker &amp; Kubernetes</li>
                    <li className="flex items-center gap-2"><span className="text-[#FF00E4]">&gt;</span> CI/CD Imut\u00e1vel</li>
                  </ul>
                </div>
              </Card>
            </div>
          </div>
        </section>

        <section id="mas" className="py-28 relative overflow-hidden bg-[#050608]">
          <div className="absolute inset-0 opacity-20" aria-hidden>
            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#FF00E4" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
          </div>

          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="mb-14 text-center">
              <span className="text-[#00E4FF] font-mono text-sm tracking-widest uppercase block mb-2">
                Projeto Singular Hive
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight leading-tight">
                O Consenso das M\u00e1quinas
              </h2>
            </div>

            <div className="flex flex-col lg:flex-row gap-16 items-center">
              <div className="flex-1 space-y-8">
                <h3 className="text-3xl font-bold text-white">
                  Onde uma IA falha, <span className="text-[#FF00E4]">o coletivo resolve.</span>
                </h3>
                <p className="text-lg text-gray-400 leading-relaxed">
                  MAS conecta modelos distintos em delibera\u00e7\u00e3o supervisionada. Respostas audit\u00e1veis e com menos ru\u00eddo.
                </p>
                <div className="space-y-4">
                  {MAS_STEPS.map((step, index) => (
                    <div key={step.title} className="flex items-start gap-4">
                      <div className="mt-1 w-6 h-6 rounded-full bg-[#FF00E4]/20 flex items-center justify-center text-[#FF00E4] font-bold text-xs">
                        {index + 1}
                      </div>
                      <div>
                        <h4 className="font-bold text-white">{step.title}</h4>
                        <p className="text-sm text-gray-500">{step.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <form
                  className="bg-[#11141D] border border-white/10 p-1 rounded-lg inline-flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-0"
                  onSubmit={handleBetaSubmit}
                  noValidate
                >
                  <input
                    type="email"
                    name="email"
                    placeholder="seu@email.com"
                    required
                    autoComplete="email"
                    className="bg-transparent border-none outline-none text-white px-4 py-2 w-64 placeholder:text-gray-600"
                  />
                  <Button type="submit" variant="glow" className="sm:py-2 sm:px-6 px-4 py-2 sm:rounded-md sm:rounded-none sm:rounded-r-md">
                    Entrar na Beta
                  </Button>
                </form>
                <p className="text-xs text-gray-600 ml-1">Vagas limitadas para o Q4 2025.</p>
              </div>

              <div className="flex-1 w-full flex justify-center">
                <div className="relative w-[320px] h-[320px] md:w-[380px] md:h-[380px]">
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-r from-[#FF00E4] to-[#7000FF] flex items-center justify-center shadow-[0_0_50px_rgba(255,0,228,0.5)]">
                      <BrainCircuit className="text-white w-9 h-9 animate-pulse" />
                    </div>
                    <div className="absolute -bottom-7 left-1/2 -translate-x-1/2 text-white font-mono text-xs whitespace-nowrap">
                      CONSENSUS_CORE
                    </div>
                  </div>
                  {[0, 120, 240].map((deg, index) => (
                    <div
                      key={deg}
                      className="absolute top-1/2 left-1/2 w-4 h-4 rounded-full bg-[#00E4FF] shadow-[0_0_20px_rgba(0,228,255,0.6)] z-10 animate-bounce"
                      style={{
                        transform: `translate(-50%, -50%) rotate(${deg}deg) translate(130px) rotate(-${deg}deg)`,
                        animationDelay: `${index * 0.4}s`,
                      }}
                    >
                      <div
                        className="absolute top-1/2 left-1/2 w-[130px] h-[1px] bg-gradient-to-r from-[#00E4FF] to-transparent origin-left opacity-30"
                        style={{ transform: `translate(-50%, -50%) rotate(${deg + 180}deg)` }}
                      />
                    </div>
                  ))}
                  <div className="absolute inset-0 border border-white/5 rounded-full animate-[spin_28s_linear_infinite]" />
                  <div className="absolute inset-16 border border-dashed border-[#FF00E4]/30 rounded-full animate-[spin_18s_linear_infinite_reverse]" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="py-24 bg-[#0A0D15]">
          <div className="max-w-4xl mx-auto px-6 text-center">
            <h2 className="text-4xl font-bold mb-8">Sobre a Singular</h2>
            <p className="text-xl text-gray-400 leading-relaxed mb-12">
              Nascemos da frustra\u00e7\u00e3o com consultorias que entregam slides, mas n\u00e3o entregam c\u00f3digo. Dominamos fundamentos e infraestrutura para liderar a era da IA.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-6 border border-white/5 rounded-xl">
                <h4 className="text-white font-bold mb-2">Vis\u00e3o</h4>
                <p className="text-sm text-gray-500">Tecnologia invis\u00edvel, resultado soberano.</p>
              </div>
              <div className="p-6 border border-white/5 rounded-xl bg-white/5">
                <h4 className="text-[#00E4FF] font-bold mb-2">Miss\u00e3o</h4>
                <p className="text-sm text-gray-500">Capacitar mentes humanas com velocidade de m\u00e1quina.</p>
              </div>
              <div className="p-6 border border-white/5 rounded-xl">
                <h4 className="text-white font-bold mb-2">Valores</h4>
                <p className="text-sm text-gray-500">Rigor t\u00e9cnico, transpar\u00eancia radical e velocidade.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-12 border-t border-white/10 bg-[#050608] text-sm">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-white rounded-md flex items-center justify-center">
              <span className="font-bold text-black text-xs">S</span>
            </div>
            <span className="font-bold tracking-widest text-white">SINGULAR</span>
          </div>
          <div className="flex gap-8 text-gray-500">
            <a href="#" className="hover:text-white transition-colors">Legal</a>
            <a href="#" className="hover:text-white transition-colors">Privacidade</a>
            <a href="#" className="hover:text-white transition-colors">Status</a>
          </div>
          <div className="text-right">
            <p className="text-gray-600 mb-1">\u00a9 2025 Singular Technology.</p>
            <p className="font-mono text-xs text-[#00E4FF]">System.init(Singular_Core);</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
