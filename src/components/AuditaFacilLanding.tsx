"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ADMIN_LOGIN_URL,
  FAQ_ITEMS,
  INSTAGRAM_URL,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
} from "@/data/auditafacil";
import { assetPath } from "@/lib/asset";
import { AudyGuide } from "./AudyGuide";
import { AudyShowcaseSection } from "./AudyShowcaseSection";
import { AudyWidget } from "./AudyWidget";
import { BentoRecursos } from "./BentoRecursos";
import { HeroPhoneDemo } from "./HeroPhoneDemo";
import {
  CountUpStat,
  KineticHeadline,
  ScrollProgressRibbon,
} from "./MotionPrimitives";
import { PortalShowcase } from "./PortalShowcase";
import { RoiPlanosSection } from "./RoiPlanosSection";

function digitsOnly(v: string): string {
  return v.replace(/\D/g, "");
}

function maskPhone(v: string): string {
  const d = digitsOnly(v).slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : "";
  const mid = d.length > 10 ? 7 : 6;
  return `(${d.slice(0, 2)}) ${d.slice(2, mid)}${
    d.length > mid ? `-${d.slice(mid)}` : ""
  }`;
}

function maskCnpj(v: string): string {
  const d = digitsOnly(v).slice(0, 14);
  return d
    .replace(/^(\d{2})(\d)/, "$1.$2")
    .replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3")
    .replace(/\.(\d{3})(\d)/, ".$1/$2")
    .replace(/(\d{4})(\d)/, "$1-$2");
}

function isCnpjValid(v: string): boolean {
  const d = digitsOnly(v);
  if (d.length !== 14 || /^(\d)\1+$/.test(d)) return false;
  const calcDigit = (base: string) => {
    const weights =
      base.length === 12
        ? [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]
        : [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
    const sum = base
      .split("")
      .reduce((acc, n, i) => acc + Number(n) * weights[i], 0);
    const rem = sum % 11;
    return rem < 2 ? 0 : 11 - rem;
  };
  const d1 = calcDigit(d.slice(0, 12));
  const d2 = calcDigit(d.slice(0, 12) + d1);
  return d.slice(12) === `${d1}${d2}`;
}

const ROLE_TABS = [
  {
    id: "tDono",
    panelId: "pDono",
    label: "Dono ou diretor",
    quote:
      "“Quero saber como estão todas as lojas sem ligar para cada gerente.”",
    ticks: [
      "Painel com a saúde de toda a rede",
      "Ranking entre unidades",
      "Resumo diário no WhatsApp",
      "Histórico imutável para fiscalizações",
    ],
  },
  {
    id: "tGer",
    panelId: "pGer",
    label: "Gerente",
    quote: "“Preciso saber do problema grave na hora, não no fim do mês.”",
    ticks: [
      "Alerta crítico com foto no WhatsApp",
      "Planos de ação com responsável e prazo",
      "Kanban para cobrar a equipe",
      "Prova de presença por GPS",
    ],
  },
  {
    id: "tEq",
    panelId: "pEq",
    label: "Equipe de campo",
    quote: "“Quero um app rápido, que não trave e me avise na hora certa.”",
    ticks: [
      "Tarefas do dia já no celular",
      "Funciona sem internet",
      "Câmera leve, sem travamentos",
      "Lembretes 10, 5 e 1 minuto antes",
    ],
  },
] as const;

const SEGMENT_LABELS: Record<string, string> = {
  restaurante: "Restaurante ou bar",
  supermercado: "Supermercado",
  franquia: "Franquia",
  varejo: "Comércio ou varejo",
  industria: "Indústria",
  saude: "Clínica ou hospital",
  outro: "Outro",
};

const UNITS_LABELS: Record<string, string> = {
  "1": "1 unidade",
  "2-5": "2 a 5 unidades",
  "6-10": "6 a 10 unidades",
  "11-50": "11 a 50 unidades",
  "50+": "Mais de 50 unidades",
};

const NAV_SECTIONS = [
  { id: "como-funciona", label: "Como funciona" },
  { id: "recursos", label: "Recursos" },
  { id: "audy", label: "Audy" },
  { id: "planos", label: "Planos" },
  { id: "faq", label: "Perguntas" },
] as const;

const ALL_TRACKED_SECTIONS = [
  "topo",
  "problema",
  "como-funciona",
  "recursos",
  "audy",
  "para-quem",
  "seguranca",
  "planos",
  "faq",
  "demo",
] as const;

const PAIN_ITEMS = [
  {
    title: "Checklist no papel ou na planilha",
    problem: "Folhas que somem e planilhas que ninguém consolida.",
    fix: "Com o AuditaFácil: checklist no celular e relatório pronto ao salvar.",
  },
  {
    title: "Fotos soltas no grupo do WhatsApp",
    problem:
      "Informação perdida no meio da conversa; ninguém sabe o que ficou para trás.",
    fix: "Com o AuditaFácil: cada foto fica na auditoria, e o alerta crítico chega ao gerente certo.",
  },
  {
    title: "A “auditoria de gaveta”",
    problem: "Checklist marcado sem ninguém ter passado na loja.",
    fix: "Com o AuditaFácil: o GPS confere se a auditoria foi feita dentro da loja.",
  },
  {
    title: "Medo da fiscalização",
    problem:
      "Produto vencido, temperatura fora do limite, padrão diferente em cada unidade.",
    fix: "Com o AuditaFácil: histórico imutável, com fotos, pronto para a Vigilância.",
  },
];

const TICKER_ITEMS = [
  "Checklists com foto e GPS",
  "Alertas críticos no WhatsApp",
  "App 100% offline",
  "Planos de ação 5W2H + Kanban",
  "Histórico imutável para Vigilância",
  "Usuários ilimitados em todos os planos",
  "Servidores no Brasil",
  "Resumo diário às 8h",
];

interface FormState {
  name: string;
  email: string;
  phone: string;
  cnpj: string;
  unitsRange: string;
  segment: string;
  consent: boolean;
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  cnpj?: string;
  unitsRange?: string;
  consent?: string;
}

export function AuditaFacilLanding() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("topo");
  const [roleTabIdx, setRoleTabIdx] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [audyOpen, setAudyOpen] = useState(false);

  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    phone: "",
    cnpj: "",
    unitsRange: "",
    segment: "",
    consent: false,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [prefillNote, setPrefillNote] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const demoSectionRef = useRef<HTMLElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const okBoxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && menuOpen) setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  useEffect(() => {
    const elements = ALL_TRACKED_SECTIONS.map((id) =>
      document.getElementById(id)
    ).filter((el): el is HTMLElement => Boolean(el));
    if (!elements.length || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((en) => en.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-22% 0px -50% 0px", threshold: [0.1, 0.3, 0.55] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const activeNav = NAV_SECTIONS.some((s) => s.id === activeSection)
    ? activeSection
    : "";

  const scrollToDemoAndFocus = () => {
    setSubmitted(false);
    demoSectionRef.current?.scrollIntoView({ behavior: "smooth" });
    window.setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 550);
  };

  const handleRequestDemoForSegment = (
    segmentValue: string,
    segmentLabel: string
  ) => {
    setForm((prev) => ({ ...prev, segment: segmentValue }));
    setPrefillNote(`Segmento pré-selecionado da simulação: ${segmentLabel}`);
    scrollToDemoAndFocus();
  };

  const handleSelectUnitsRange = (unitsRange: string, label: string) => {
    setForm((prev) => ({ ...prev, unitsRange }));
    setErrors((prev) => ({ ...prev, unitsRange: undefined }));
    setPrefillNote(`Porte pré-selecionado: ${label}`);
    scrollToDemoAndFocus();
  };

  const validateField = (
    field: keyof FormErrors,
    next: FormState
  ): string | undefined => {
    if (field === "name") {
      return next.name.trim().split(/\s+/).length >= 2
        ? undefined
        : "Informe nome e sobrenome.";
    }
    if (field === "email") {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(next.email.trim())
        ? undefined
        : "Confira o e-mail, como em nome@empresa.com.br.";
    }
    if (field === "phone") {
      const len = digitsOnly(next.phone).length;
      return len === 10 || len === 11
        ? undefined
        : "Informe o WhatsApp com DDD.";
    }
    if (field === "cnpj") {
      if (!next.cnpj.trim()) return undefined;
      return isCnpjValid(next.cnpj)
        ? undefined
        : "Confira o CNPJ: os dígitos não batem (ou deixe em branco).";
    }
    if (field === "unitsRange") {
      return next.unitsRange ? undefined : "Selecione o número de unidades.";
    }
    if (field === "consent") {
      return next.consent
        ? undefined
        : "Marque para podermos retornar o contato.";
    }
    return undefined;
  };

  const updateFormField = <K extends keyof FormState>(
    key: K,
    value: FormState[K]
  ) => {
    setForm((prev) => {
      const next = { ...prev, [key]: value };
      if (key in errors && errors[key as keyof FormErrors]) {
        const err = validateField(key as keyof FormErrors, next);
        setErrors((ePrev) => ({ ...ePrev, [key]: err }));
      }
      return next;
    });
  };

  const handleDemoSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fields: Array<keyof FormErrors> = [
      "name",
      "email",
      "phone",
      "cnpj",
      "unitsRange",
      "consent",
    ];
    const nextErrors: FormErrors = {};
    let firstInvalidId: string | null = null;
    const idMap: Record<keyof FormErrors, string> = {
      name: "dNome",
      email: "dEmail",
      phone: "dWhats",
      cnpj: "dCnpj",
      unitsRange: "dUnid",
      consent: "dConsent",
    };

    fields.forEach((f) => {
      const err = validateField(f, form);
      if (err) {
        nextErrors[f] = err;
        if (!firstInvalidId) firstInvalidId = idMap[f];
      }
    });

    setErrors(nextErrors);
    if (firstInvalidId) {
      document.getElementById(firstInvalidId)?.focus();
      return;
    }

    setSubmitted(true);
    window.setTimeout(() => okBoxRef.current?.focus(), 40);
  };

  const handleRoleTabKey = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    let next: number | null = null;
    if (e.key === "ArrowRight") next = (idx + 1) % ROLE_TABS.length;
    else if (e.key === "ArrowLeft")
      next = (idx - 1 + ROLE_TABS.length) % ROLE_TABS.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = ROLE_TABS.length - 1;
    if (next === null) return;
    e.preventDefault();
    setRoleTabIdx(next);
    document.getElementById(ROLE_TABS[next].id)?.focus();
  };

  const qualifiedWaMessage = `Olá! Acabei de pedir uma demonstração do AuditaFácil.AI. Meu nome é ${
    form.name || "—"
  }, tenho ${UNITS_LABELS[form.unitsRange] || form.unitsRange || "unidades"}${
    form.segment ? ` (${SEGMENT_LABELS[form.segment] || form.segment})` : ""
  }.`;

  const activeRoleTab = ROLE_TABS[roleTabIdx];

  return (
    <>
      <ScrollProgressRibbon />

      <a className="skip" href="#conteudo">
        Pular para o conteúdo
      </a>

      {/* NAVBAR ORIGINAL PRESERVADA + INDICADOR DESLIZANTE NO SCROLL */}
      <header className="nav" id="nav">
        <div className="wrap nav__in">
          <a className="logo" href="#topo" aria-label="AuditaFácil.AI, início">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={assetPath("/assets/logo-auditafacil.png")}
              alt=""
              width={36}
              height={36}
            />
            <span>
              AuditaFácil<em>.AI</em>
            </span>
          </a>
          <nav
            className={`nav__links${menuOpen ? " is-open" : ""}`}
            id="navLinks"
            aria-label="Seções"
          >
            {NAV_SECTIONS.map((sec) => {
              const isActive = activeNav === sec.id;
              return (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  className={isActive ? "is-active" : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  {sec.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-bar"
                      className="nav__active-bar"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                    />
                  )}
                </a>
              );
            })}
            <a
              className="nav__login"
              href={ADMIN_LOGIN_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Entrar
            </a>
          </nav>
          <a className="btn btn--white btn--sm nav__cta" href="#demo">
            <span className="nav__cta-long">Solicitar demonstração</span>
            <span className="nav__cta-short" aria-hidden="true">
              Demonstração
            </span>
          </a>
          <button
            className="nav__burger"
            id="burger"
            type="button"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            aria-controls="navLinks"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      <main id="conteudo">
        {/* ABERTURA: título de resultado + simulação no iPhone 14 Pro vivo */}
        <section className="hero" id="topo">
          <div className="hero__blueprint" aria-hidden="true" />
          <div className="wrap hero__grid">
            <div className="hero__copy">
              <p className="kicker">O dono ausente. O olhar sempre presente.</p>
              <KineticHeadline text="Saiba como está cada loja, sem precisar estar lá." />
              <p className="hero__lead">
                Checklists com foto e GPS, alertas críticos no WhatsApp e planos
                de ação para restaurantes, supermercados e redes.
              </p>
              <div className="hero__ctas">
                <motion.a
                  className="btn btn--blue btn--lg"
                  href="#demo"
                  whileHover={{ y: -2, scale: 1.015 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Solicite uma demonstração grátis
                </motion.a>
                <a
                  className="hero__wa"
                  href={buildWhatsAppUrl(
                    "Olá! Vi o site do AuditaFácil e quero saber mais."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  ou fale no WhatsApp
                </a>
              </div>
              <ul className="hero__note">
                <li>Usuários ilimitados em todos os planos</li>
                <li>Funciona sem internet na loja</li>
                <li>Respondemos em até 1 dia útil</li>
              </ul>
            </div>

            <HeroPhoneDemo
              onRequestDemoForSegment={handleRequestDemoForSegment}
            />
          </div>
        </section>

        {/* PROVA COM CONTADORES ANIMADOS */}
        <section className="proof" aria-label="Números do AuditaFácil">
          <div className="wrap proof__in">
            <p className="proof__client proof__live">
              <span className="proof__pulse" aria-hidden="true" />
              <span>
                Restaurantes, supermercados e redes já auditam a operação pelo
                app.
              </span>
            </p>
            <dl className="proof__stats">
              <div>
                <dt>Auditorias realizadas</dt>
                <dd>
                  <CountUpStat target={40} prefix="+" suffix=" mil" />
                </dd>
              </div>
              <div>
                <dt>Fotos de evidência</dt>
                <dd>
                  <CountUpStat target={230} prefix="+" suffix=" mil" />
                </dd>
              </div>
              <div>
                <dt>Empresas atendidas</dt>
                <dd>
                  <CountUpStat target={90} prefix="+" durationMs={950} />
                </dd>
              </div>
            </dl>
          </div>
        </section>

        {/* FAIXA EDITORIAL CINÉTICA (MARQUEE) */}
        <div className="ticker" aria-hidden="true">
          <div className="ticker__track">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
              <span className="ticker__item" key={`${item}-${i}`}>
                <span className="ticker__dot" />
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* PROBLEMA E SOLUÇÃO */}
        <section className="sec sec--tint" id="problema">
          <div className="wrap">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="sec__eyebrow">01 · Diagnóstico Operacional</span>
              <h2 className="sec__title">
                Papel, planilha e grupo de WhatsApp não mostram o que aconteceu
                na loja
              </h2>
              <p className="sec__lead">
                Cada unidade sem supervisão real é um risco operacional,
                financeiro e sanitário.
              </p>
            </motion.div>
            <div className="pain__list">
              {PAIN_ITEMS.map((item, idx) => (
                <motion.div
                  key={item.title}
                  className="pain__item"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <div className="pain__head">
                    <span className="pain__num">0{idx + 1}</span>
                    <h3>{item.title}</h3>
                  </div>
                  <p className="pain__old">{item.problem}</p>
                  <motion.p
                    className="pain__fix-bar"
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{
                      duration: 0.42,
                      delay: 0.14 + idx * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {item.fix}
                  </motion.p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* COMO FUNCIONA + LINHA DO TEMPO ANIMADA + IMAC 3D EM PALCO AZUL GELO */}
        <section className="sec" id="como-funciona">
          <div className="wrap">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.5 }}
            >
              <span className="sec__eyebrow">02 · Fluxo de Operação</span>
              <h2 className="sec__title">Três passos para ter controle real</h2>
            </motion.div>
            <ol className="timeline">
              <span className="timeline__track" aria-hidden="true">
                <motion.span
                  className="timeline__track-fill"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                />
              </span>
              {[
                {
                  n: "01",
                  meta: "Setup & Perímetro",
                  title: "Configure",
                  desc: "Cadastre as unidades, defina o raio de cada loja e monte seus checklists ou parta de um modelo.",
                },
                {
                  n: "02",
                  meta: "Campo · App Offline",
                  title: "Execute",
                  desc: "A equipe recebe as tarefas do dia no celular e faz o checklist na loja, com foto e GPS.",
                },
                {
                  n: "03",
                  meta: "Gestão & Alertas",
                  title: "Decida",
                  desc: "Alertas na hora, resumo às 8h, planos de ação andando e a saúde de cada unidade no painel.",
                },
              ].map((step, idx) => (
                <motion.li
                  key={step.n}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{
                    duration: 0.48,
                    delay: idx * 0.14,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <motion.span
                    className="timeline__n"
                    aria-hidden="true"
                    initial={{ scale: 0.78 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{
                      type: "spring",
                      stiffness: 320,
                      damping: 20,
                      delay: idx * 0.14,
                    }}
                  >
                    {step.n}
                  </motion.span>
                  <span className="timeline__meta">{step.meta}</span>
                  <h3>{step.title}</h3>
                  <p>{step.desc}</p>
                </motion.li>
              ))}
            </ol>

            <PortalShowcase />
          </div>
        </section>

        {/* RECURSOS BENTO GRID VIVO */}
        <BentoRecursos />

        {/* AUDY SHOWCASE 3D INTERATIVO */}
        <AudyShowcaseSection onOpenAudy={() => setAudyOpen(true)} />

        {/* PARA QUEM (Superfície Azul Gelo Suave) */}
        <section className="sec sec--ice" id="para-quem">
          <div className="wrap who">
            <motion.div
              className="who__intro"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5 }}
            >
              <span className="sec__eyebrow">05 · Perfis e Segmentos</span>
              <h2 className="sec__title">Não é só para grandes empresas</h2>
              <p className="sec__lead">
                Se você tem processos e tem equipe, o AuditaFácil resolve. Do
                restaurante com uma unidade à rede com dezenas de lojas.
              </p>
              <ul className="segs" aria-label="Segmentos atendidos">
                {[
                  "Restaurantes e bares",
                  "Supermercados",
                  "Franquias",
                  "Varejo",
                  "Indústria de alimentos",
                  "Clínicas",
                ].map((segName, idx) => (
                  <motion.li
                    key={segName}
                    initial={{ opacity: 0, scale: 0.92 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.32, delay: idx * 0.05 }}
                    whileHover={{ y: -2, borderColor: "#1530E8" }}
                  >
                    {segName}
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            <div className="who__panel-card">
              <div
                className="tabs"
                role="tablist"
                aria-label="Quem usa o AuditaFácil"
              >
                {ROLE_TABS.map((tab, idx) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    id={tab.id}
                    aria-controls={tab.panelId}
                    aria-selected={idx === roleTabIdx}
                    tabIndex={idx === roleTabIdx ? 0 : -1}
                    onClick={() => setRoleTabIdx(idx)}
                    onKeyDown={(e) => handleRoleTabKey(e, idx)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeRoleTab.panelId}
                  className="tabpanel"
                  role="tabpanel"
                  id={activeRoleTab.panelId}
                  aria-labelledby={activeRoleTab.id}
                  tabIndex={0}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.24, ease: "easeOut" }}
                >
                  <blockquote>{activeRoleTab.quote}</blockquote>
                  <ul className="ticks">
                    {activeRoleTab.ticks.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* SEGURANÇA — CAPÍTULO ARQUITETÔNICO EM MIDNIGHT NAVY */}
        <section className="sec sec--midnight" id="seguranca">
          <div className="wrap rules">
            <motion.div
              className="rules__intro"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.48 }}
            >
              <span className="sec__eyebrow">06 · Governança & Integridade</span>
              <h2 className="sec__title">Três regras que não se negociam</h2>
              <p>
                Arquitetura pensada para auditoria real: dados isolados por
                empresa, prova geográfica e registro inalterável.
              </p>
              <ul className="rules__badges" aria-label="Padrões técnicos">
                <li>Servidores no Brasil</li>
                <li>Registro Somente Leitura</li>
                <li>GPS Antifraude</li>
              </ul>
            </motion.div>

            <ul className="rules__list">
              {[
                {
                  title: "Isolamento total",
                  desc: "Dados, fotos e relatórios de cada empresa ficam isolados e nunca se misturam com os de outro cliente.",
                  icon: (
                    <svg viewBox="0 0 40 40" aria-hidden="true">
                      <rect x="8" y="17" width="24" height="17" rx="4" />
                      <path d="M13 17v-4a7 7 0 0 1 14 0v4" />
                    </svg>
                  ),
                },
                {
                  title: "Veracidade geográfica",
                  desc: "Cada auditoria registra onde foi feita. Fim do checklist marcado de longe.",
                  icon: (
                    <svg viewBox="0 0 40 40" aria-hidden="true">
                      <path d="M20 36s11-10.5 11-19a11 11 0 0 0-22 0c0 8.5 11 19 11 19z" />
                      <circle cx="20" cy="17" r="4" />
                    </svg>
                  ),
                },
                {
                  title: "Memória imutável",
                  desc: "Auditoria concluída vira documento somente leitura. Mudar um modelo hoje não reescreve o passado.",
                  icon: (
                    <svg viewBox="0 0 40 40" aria-hidden="true">
                      <path d="M11 5h13l7 7v23H11z" />
                      <path d="M24 5v7h7M16 21l3 3 6-6" />
                    </svg>
                  ),
                },
              ].map((rule, idx) => (
                <motion.li
                  key={rule.title}
                  initial={{ opacity: 0, x: 18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.44, delay: idx * 0.1 }}
                >
                  <span className="rules__icon-box">{rule.icon}</span>
                  <div>
                    <h3>{rule.title}</h3>
                    <p>{rule.desc}</p>
                  </div>
                </motion.li>
              ))}
            </ul>
          </div>
        </section>

        {/* PLANOS + SIMULADOR DE ESCALA */}
        <RoiPlanosSection onSelectUnitsRange={handleSelectUnitsRange} />

        {/* FAQ */}
        <section className="sec sec--tint" id="faq">
          <div className="wrap faq-wrap">
            <div className="faq-wrap__head">
              <span className="sec__eyebrow">08 · Dúvidas Comuns</span>
              <h2 className="sec__title">Perguntas frequentes</h2>
              <p className="sec__lead">
                Não achou a sua?{" "}
                <a
                  href={buildWhatsAppUrl(
                    "Olá! Tenho uma dúvida sobre o AuditaFácil."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Pergunte no WhatsApp
                </a>
                .
              </p>
            </div>
            <div className="faq">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div className="faq-item" key={item.q}>
                    <button
                      type="button"
                      className="faq-trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    >
                      <span>{item.q}</span>
                      <motion.span
                        className="faq-icon"
                        aria-hidden="true"
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={{
                          type: "spring",
                          stiffness: 340,
                          damping: 24,
                        }}
                      >
                        +
                      </motion.span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          className="faq-body"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: 0.28,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                        >
                          <p>
                            {item.hasDemoLink ? (
                              <>
                                Depende do número de lojas e do período
                                contratado.{" "}
                                <a href="#demo">Solicite uma demonstração</a> e
                                receba uma proposta para a sua operação.
                              </>
                            ) : (
                              item.a
                            )}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* FECHAMENTO: SAFIRA ARQUITETÔNICO PROFUNDO + GRID BLUEPRINT (ZERO BLOBS ROSA) */}
        <section className="final" id="demo" ref={demoSectionRef}>
          <div className="final__blueprint" aria-hidden="true" />

          <div className="wrap final__grid">
            <motion.div
              className="final__copy"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5 }}
            >
              <h2>Veja o AuditaFácil funcionando na sua operação</h2>
              <p>
                Mostramos o app e o painel com checklists do seu segmento. Sem
                compromisso.
              </p>
              <ul className="final__steps">
                <li>Você preenche o formulário</li>
                <li>Respondemos em até 1 dia útil</li>
                <li>Marcamos a demonstração no melhor horário para você</li>
              </ul>
              <dl className="final__contact">
                <div>
                  <dt>WhatsApp</dt>
                  <dd>
                    <a
                      href={buildWhatsAppUrl(
                        "Olá! Vi o site do AuditaFácil e quero saber mais."
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {WHATSAPP_DISPLAY}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>Instagram</dt>
                  <dd>
                    <a
                      href={INSTAGRAM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      @auditafacil.ai
                    </a>
                  </dd>
                </div>
              </dl>
            </motion.div>

            <motion.form
              className="contact"
              id="demoForm"
              noValidate
              onSubmit={handleDemoSubmit}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              {!submitted ? (
                <>
                  <h3>Solicite uma demonstração grátis</h3>

                  <AnimatePresence>
                    {prefillNote && (
                      <motion.div
                        className="form-prefill"
                        role="status"
                        initial={{ opacity: 0, y: -8, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -6, scale: 0.97 }}
                      >
                        <span>✓ {prefillNote}</span>
                        <button
                          type="button"
                          aria-label="Limpar aviso"
                          onClick={() => setPrefillNote(null)}
                        >
                          ×
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="f">
                    <label htmlFor="dNome">Nome e sobrenome</label>
                    <input
                      ref={nameInputRef}
                      id="dNome"
                      name="name"
                      type="text"
                      autoComplete="name"
                      maxLength={120}
                      required
                      value={form.name}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "dNomeErr" : undefined}
                      onChange={(e) => updateFormField("name", e.target.value)}
                    />
                    {errors.name && (
                      <p className="field-err" id="dNomeErr">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="f">
                    <label htmlFor="dEmail">E-mail de trabalho</label>
                    <input
                      id="dEmail"
                      name="email"
                      type="email"
                      autoComplete="email"
                      spellCheck={false}
                      maxLength={254}
                      required
                      value={form.email}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "dEmailErr" : undefined}
                      onChange={(e) => updateFormField("email", e.target.value)}
                    />
                    {errors.email && (
                      <p className="field-err" id="dEmailErr">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div className="f-row">
                    <div className="f">
                      <label htmlFor="dWhats">WhatsApp</label>
                      <input
                        id="dWhats"
                        name="phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel-national"
                        placeholder="(11) 99999-9999"
                        maxLength={16}
                        required
                        value={form.phone}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={
                          errors.phone ? "dWhatsErr" : undefined
                        }
                        onChange={(e) =>
                          updateFormField("phone", maskPhone(e.target.value))
                        }
                      />
                      {errors.phone && (
                        <p className="field-err" id="dWhatsErr">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div className="f">
                      <label htmlFor="dCnpj">
                        CNPJ <span className="opt">(opcional)</span>
                      </label>
                      <input
                        id="dCnpj"
                        name="cnpj"
                        type="text"
                        inputMode="numeric"
                        placeholder="00.000.000/0000-00"
                        maxLength={18}
                        value={form.cnpj}
                        aria-invalid={Boolean(errors.cnpj)}
                        aria-describedby={errors.cnpj ? "dCnpjErr" : undefined}
                        onChange={(e) =>
                          updateFormField("cnpj", maskCnpj(e.target.value))
                        }
                      />
                      {errors.cnpj && (
                        <p className="field-err" id="dCnpjErr">
                          {errors.cnpj}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="f-row">
                    <div className="f">
                      <label htmlFor="dUnid">Unidades</label>
                      <select
                        id="dUnid"
                        name="units_range"
                        required
                        value={form.unitsRange}
                        aria-invalid={Boolean(errors.unitsRange)}
                        aria-describedby={
                          errors.unitsRange ? "dUnidErr" : undefined
                        }
                        onChange={(e) =>
                          updateFormField("unitsRange", e.target.value)
                        }
                      >
                        <option value="">Selecione</option>
                        <option value="1">1</option>
                        <option value="2-5">2 a 5</option>
                        <option value="6-10">6 a 10</option>
                        <option value="11-50">11 a 50</option>
                        <option value="50+">Mais de 50</option>
                      </select>
                      {errors.unitsRange && (
                        <p className="field-err" id="dUnidErr">
                          {errors.unitsRange}
                        </p>
                      )}
                    </div>

                    <div className="f">
                      <label htmlFor="dSeg">
                        Segmento <span className="opt">(opcional)</span>
                      </label>
                      <select
                        id="dSeg"
                        name="segment"
                        value={form.segment}
                        onChange={(e) =>
                          updateFormField("segment", e.target.value)
                        }
                      >
                        <option value="">Selecione</option>
                        <option value="restaurante">Restaurante ou bar</option>
                        <option value="supermercado">Supermercado</option>
                        <option value="franquia">Franquia</option>
                        <option value="varejo">Comércio ou varejo</option>
                        <option value="industria">Indústria</option>
                        <option value="saude">Clínica ou hospital</option>
                        <option value="outro">Outro</option>
                      </select>
                    </div>
                  </div>

                  <label className="consent">
                    <input
                      id="dConsent"
                      type="checkbox"
                      required
                      checked={form.consent}
                      onChange={(e) =>
                        updateFormField("consent", e.target.checked)
                      }
                    />
                    <span>
                      Aceito ser contatado pela equipe do AuditaFácil.AI sobre a
                      demonstração.
                    </span>
                  </label>
                  {errors.consent && (
                    <p className="field-err" id="dConsentErr">
                      {errors.consent}
                    </p>
                  )}

                  <motion.button
                    className="btn btn--blue btn--lg"
                    type="submit"
                    id="demoSubmit"
                    whileTap={{ scale: 0.98 }}
                  >
                    Solicitar demonstração grátis
                  </motion.button>
                  <p className="contact__note">
                    Demonstração de 20 min com checklists do seu segmento · Sem
                    compromisso.
                  </p>
                </>
              ) : (
                <motion.div
                  className="contact__ok"
                  id="demoOk"
                  tabIndex={-1}
                  ref={okBoxRef}
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: "spring", stiffness: 320, damping: 24 }}
                >
                  <span className="contact__ok-badge">✓ Solicitação pronta</span>
                  <h3>Pedido recebido!</h3>
                  <p>
                    Respondemos em até 1 dia útil no WhatsApp ou no e-mail que
                    você informou.
                  </p>
                  <div className="contact__ok-summary">
                    <b>{form.name}</b> ·{" "}
                    {UNITS_LABELS[form.unitsRange] || form.unitsRange}
                    {form.segment
                      ? ` · ${SEGMENT_LABELS[form.segment] || form.segment}`
                      : ""}
                  </div>
                  <a
                    className="btn btn--blue"
                    href={buildWhatsAppUrl(qualifiedWaMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Prefiro agilizar agora no WhatsApp →
                  </a>
                  <button
                    type="button"
                    className="btn btn--line"
                    onClick={() => setSubmitted(false)}
                  >
                    Editar meus dados
                  </button>
                </motion.div>
              )}
            </motion.form>
          </div>
        </section>
      </main>

      {/* RODAPÉ ORIGINAL PRESERVADO */}
      <footer className="foot">
        <div className="wrap foot__grid">
          <div>
            <a className="logo" href="#topo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={assetPath("/assets/logo-auditafacil.png")}
                alt=""
                width={32}
                height={32}
              />
              <span>
                AuditaFácil<em>.AI</em>
              </span>
            </a>
            <p className="foot__tag">
              Auditoria digital, com a sua empresa na palma da mão.
            </p>
          </div>
          <nav aria-label="Rodapé">
            <h3>Produto</h3>
            <ul>
              <li>
                <a href="#como-funciona">Como funciona</a>
              </li>
              <li>
                <a href="#recursos">Recursos</a>
              </li>
              <li>
                <a href="#experimente">Experimente</a>
              </li>
              <li>
                <a href="#audy">Audy, o copiloto</a>
              </li>
              <li>
                <a href="#planos">Planos</a>
              </li>
              <li>
                <a href="#faq">Perguntas</a>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl(
                    "Olá! Quero saber como ser uma revenda do AuditaFácil.AI."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Seja uma revenda
                </a>
              </li>
            </ul>
          </nav>
          <div>
            <h3>Contato</h3>
            <ul>
              <li>
                <a href="#demo">Solicitar demonstração</a>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl(
                    "Olá! Vi o site do AuditaFácil e quero saber mais."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp {WHATSAPP_DISPLAY}
                </a>
              </li>
              <li>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Instagram @auditafacil.ai
                </a>
              </li>
              <li>
                <a
                  href={ADMIN_LOGIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Entrar no sistema
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="wrap foot__base">
          <p>© 2026 AuditaFácil.AI. Servidores no Brasil.</p>
          <p className="foot__wisz">
            Powered by{" "}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={assetPath("/assets/wisz-logo.png")}
              alt="WISZ Soluções Tecnológicas"
              width={64}
              height={32}
            />
          </p>
        </div>
      </footer>

      {/* MASCOTE 3D AUDY NARRADOR LATERAL (EXPLICA O SITE EM FORMA DE FALA NO SCROLL) */}
      <AudyGuide
        activeSection={activeSection}
        chatOpen={audyOpen}
        onOpenChat={() => setAudyOpen(true)}
      />

      {/* WHATSAPP FLUTUANTE ORIGINAL */}
      <a
        className="wa-float whatsapp-float"
        href={buildWhatsAppUrl(
          "Olá! Vi o site do AuditaFácil e quero saber mais."
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar com a equipe no WhatsApp"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.47-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.42.25-.69.25-1.29.18-1.41-.08-.12-.28-.2-.57-.35M12.05 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.22-3.74.99 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88a9.88 9.88 0 0 1 9.88 9.89c0 5.45-4.44 9.88-9.88 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.69 1.45c6.55 0 11.89-5.34 11.89-11.9 0-3.17-1.24-6.16-3.48-8.4z" />
        </svg>
        <span>Fale conosco</span>
      </a>

      {/* AUDY COPILOT CHAT DRAWER */}
      <AudyWidget open={audyOpen} onOpenChange={setAudyOpen} />
    </>
  );
}
