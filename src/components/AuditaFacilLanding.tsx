"use client";

import { useEffect, useRef, useState } from "react";
import {
  ADMIN_LOGIN_URL,
  FAQ_ITEMS,
  INSTAGRAM_URL,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
} from "@/data/auditafacil";
import { assetPath } from "@/lib/asset";
import { AudyWidget } from "./AudyWidget";
import { BentoRecursos } from "./BentoRecursos";
import { HeroPhoneDemo } from "./HeroPhoneDemo";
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
  const [activeNav, setActiveNav] = useState<string>("");
  const [roleTabIdx, setRoleTabIdx] = useState(0);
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
    const ids = NAV_SECTIONS.map((s) => s.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!elements.length || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((en) => en.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveNav(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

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
      // Melhoria CRO: CNPJ opcional para reduzir abandono no celular, mas validado se preenchido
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

  return (
    <>
      <a className="skip" href="#conteudo">
        Pular para o conteúdo
      </a>

      {/* NAVBAR ORIGINAL PRESERVADA + INDICADOR ATIVO NO SCROLL */}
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
            {NAV_SECTIONS.map((sec) => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className={activeNav === sec.id ? "is-active" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {sec.label}
              </a>
            ))}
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
        {/* ABERTURA: título de resultado + simulação do app no iPhone 14 Pro */}
        <section className="hero" id="topo">
          <div className="wrap hero__grid">
            <div className="hero__copy">
              <p className="kicker">O dono ausente. O olhar sempre presente.</p>
              <h1>Saiba como está cada loja, sem precisar estar lá.</h1>
              <p className="hero__lead">
                Checklists com foto e GPS, alertas críticos no WhatsApp e planos
                de ação para restaurantes, supermercados e redes.
              </p>
              <div className="hero__ctas">
                <a className="btn btn--blue btn--lg" href="#demo">
                  Solicite uma demonstração grátis
                </a>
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

        {/* PROVA */}
        <section className="proof" aria-label="Números do AuditaFácil">
          <div className="wrap proof__in">
            <p className="proof__client">
              Restaurantes, supermercados e redes já auditam a operação pelo
              app.
            </p>
            <dl className="proof__stats">
              <div>
                <dt>Auditorias realizadas</dt>
                <dd>+40 mil</dd>
              </div>
              <div>
                <dt>Fotos de evidência</dt>
                <dd>+230 mil</dd>
              </div>
              <div>
                <dt>Empresas atendidas</dt>
                <dd>+90</dd>
              </div>
            </dl>
          </div>
        </section>

        {/* PROBLEMA E SOLUÇÃO */}
        <section className="sec sec--tint" id="problema">
          <div className="wrap">
            <h2 className="sec__title">
              Papel, planilha e grupo de WhatsApp não mostram o que aconteceu na
              loja
            </h2>
            <p className="sec__lead">
              Cada unidade sem supervisão real é um risco operacional,
              financeiro e sanitário.
            </p>
            <div className="pain__list">
              <div className="pain__item">
                <h3>Checklist no papel ou na planilha</h3>
                <p>Folhas que somem e planilhas que ninguém consolida.</p>
                <p className="pain__fix">
                  Com o AuditaFácil: checklist no celular e relatório pronto ao
                  salvar.
                </p>
              </div>
              <div className="pain__item">
                <h3>Fotos soltas no grupo do WhatsApp</h3>
                <p>
                  Informação perdida no meio da conversa; ninguém sabe o que
                  ficou para trás.
                </p>
                <p className="pain__fix">
                  Com o AuditaFácil: cada foto fica na auditoria, e o alerta
                  crítico chega ao gerente certo.
                </p>
              </div>
              <div className="pain__item">
                <h3>A “auditoria de gaveta”</h3>
                <p>Checklist marcado sem ninguém ter passado na loja.</p>
                <p className="pain__fix">
                  Com o AuditaFácil: o GPS confere se a auditoria foi feita
                  dentro da loja.
                </p>
              </div>
              <div className="pain__item">
                <h3>Medo da fiscalização</h3>
                <p>
                  Produto vencido, temperatura fora do limite, padrão diferente
                  em cada unidade.
                </p>
                <p className="pain__fix">
                  Com o AuditaFácil: histórico imutável, com fotos, pronto para
                  a Vigilância.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* COMO FUNCIONA + IMAC SHOWCASE */}
        <section className="sec" id="como-funciona">
          <div className="wrap">
            <h2 className="sec__title">Três passos para ter controle real</h2>
            <ol className="timeline">
              <li>
                <span className="timeline__n" aria-hidden="true">
                  1
                </span>
                <h3>Configure</h3>
                <p>
                  Cadastre as unidades, defina o raio de cada loja e monte seus
                  checklists ou parta de um modelo.
                </p>
              </li>
              <li>
                <span className="timeline__n" aria-hidden="true">
                  2
                </span>
                <h3>Execute</h3>
                <p>
                  A equipe recebe as tarefas do dia no celular e faz o checklist
                  na loja, com foto e GPS.
                </p>
              </li>
              <li>
                <span className="timeline__n" aria-hidden="true">
                  3
                </span>
                <h3>Decida</h3>
                <p>
                  Alertas na hora, resumo às 8h, planos de ação andando e a saúde
                  de cada unidade no painel.
                </p>
              </li>
            </ol>

            <PortalShowcase />
          </div>
        </section>

        {/* RECURSOS BENTO GRID */}
        <BentoRecursos />

        {/* AUDY */}
        <section className="sec" id="audy">
          <div className="wrap audy">
            <div className="audy__art audy--has-img" aria-hidden="true">
              <span className="audy__glow" />
              <span className="audy__mono">Audy</span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="audy__img"
                src={assetPath("/assets/audy.webp")}
                alt=""
                width={560}
                height={560}
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="audy__copy">
              <p className="kicker kicker--blue">Conheça o Audy</p>
              <h2 className="sec__title">O copiloto de IA do AuditaFácil</h2>
              <p className="sec__lead">
                O Audy trabalha junto com a sua equipe: tira dúvidas, ajuda a
                montar a operação e, em breve, vai ler os resultados da sua rede
                para apontar onde agir primeiro.
              </p>
              <ul className="audy__list">
                <li>
                  <b>Tira as suas dúvidas</b>
                  <span>
                    Pergunte aqui mesmo, a qualquer hora. Ele responde com base
                    na documentação oficial.
                  </span>
                </li>
                <li>
                  <b>Cria checklists para a sua empresa</b>
                  <span>
                    A partir do ramo e do perfil do seu negócio, sem começar do
                    zero.
                  </span>
                </li>
                <li>
                  <b>Analisa o resultado da operação</b>{" "}
                  <em className="tag-soon">Em breve</em>
                  <span>
                    Mostra o que piorou, em qual loja e o que priorizar.
                  </span>
                </li>
              </ul>
              <button
                className="btn btn--blue"
                type="button"
                onClick={() => setAudyOpen(true)}
              >
                Fale com o Audy
              </button>
            </div>
          </div>
        </section>

        {/* PARA QUEM */}
        <section className="sec" id="para-quem">
          <div className="wrap who">
            <div className="who__intro">
              <h2 className="sec__title">Não é só para grandes empresas</h2>
              <p className="sec__lead">
                Se você tem processos e tem equipe, o AuditaFácil resolve. Do
                restaurante com uma unidade à rede com dezenas de lojas.
              </p>
              <ul className="segs" aria-label="Segmentos atendidos">
                <li>Restaurantes e bares</li>
                <li>Supermercados</li>
                <li>Franquias</li>
                <li>Varejo</li>
                <li>Indústria de alimentos</li>
                <li>Clínicas</li>
              </ul>
            </div>
            <div className="who__tabs">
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
              {ROLE_TABS.map((tab, idx) => (
                <div
                  key={tab.panelId}
                  className="tabpanel"
                  role="tabpanel"
                  id={tab.panelId}
                  aria-labelledby={tab.id}
                  tabIndex={0}
                  hidden={idx !== roleTabIdx}
                >
                  <blockquote>{tab.quote}</blockquote>
                  <ul className="ticks">
                    {tab.ticks.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SEGURANÇA */}
        <section className="sec sec--tint" id="seguranca">
          <div className="wrap rules rules--solo">
            <h3 className="rules__title">Três regras que não se negociam</h3>
            <ul className="rules__list">
              <li>
                <svg viewBox="0 0 40 40" aria-hidden="true">
                  <rect x="8" y="17" width="24" height="17" rx="4" />
                  <path d="M13 17v-4a7 7 0 0 1 14 0v4" />
                </svg>
                <div>
                  <h3>Isolamento total</h3>
                  <p>
                    Dados, fotos e relatórios de cada empresa ficam isolados e
                    nunca se misturam com os de outro cliente.
                  </p>
                </div>
              </li>
              <li>
                <svg viewBox="0 0 40 40" aria-hidden="true">
                  <path d="M20 36s11-10.5 11-19a11 11 0 0 0-22 0c0 8.5 11 19 11 19z" />
                  <circle cx="20" cy="17" r="4" />
                </svg>
                <div>
                  <h3>Veracidade geográfica</h3>
                  <p>
                    Cada auditoria registra onde foi feita. Fim do checklist
                    marcado de longe.
                  </p>
                </div>
              </li>
              <li>
                <svg viewBox="0 0 40 40" aria-hidden="true">
                  <path d="M11 5h13l7 7v23H11z" />
                  <path d="M24 5v7h7M16 21l3 3 6-6" />
                </svg>
                <div>
                  <h3>Memória imutável</h3>
                  <p>
                    Auditoria concluída vira documento somente leitura. Mudar um
                    modelo hoje não reescreve o passado.
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </section>

        {/* PLANOS + SIMULADOR DE ESCALA */}
        <RoiPlanosSection onSelectUnitsRange={handleSelectUnitsRange} />

        {/* FAQ */}
        <section className="sec sec--tint" id="faq">
          <div className="wrap faq-wrap">
            <div className="faq-wrap__head">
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
              {FAQ_ITEMS.map((item) => (
                <details key={item.q}>
                  <summary>{item.q}</summary>
                  <p>
                    {item.hasDemoLink ? (
                      <>
                        Depende do número de lojas e do período contratado.{" "}
                        <a href="#demo">Solicite uma demonstração</a> e receba
                        uma proposta para a sua operação.
                      </>
                    ) : (
                      item.a
                    )}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* FECHAMENTO: a única faixa azul, com o formulário de demonstração */}
        <section className="final" id="demo" ref={demoSectionRef}>
          <div className="wrap final__grid">
            <div className="final__copy">
              <h2>Veja o AuditaFácil funcionando na sua operação</h2>
              <p>
                Mostramos o app e o painel com checklists do seu segmento. Sem
                compromisso.
              </p>
              <ul className="final__steps">
                <li>Você preenche o formulário</li>
                <li>Respondemos em até 1 dia útil</li>
                <li>
                  Marcamos a demonstração no melhor horário para você
                </li>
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
            </div>

            <form
              className="contact"
              id="demoForm"
              noValidate
              onSubmit={handleDemoSubmit}
            >
              {!submitted ? (
                <>
                  <h3>Solicite uma demonstração grátis</h3>

                  {prefillNote && (
                    <div className="form-prefill" role="status">
                      <span>✓ {prefillNote}</span>
                      <button
                        type="button"
                        aria-label="Limpar aviso"
                        onClick={() => setPrefillNote(null)}
                      >
                        ×
                      </button>
                    </div>
                  )}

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

                  <button
                    className="btn btn--blue btn--lg"
                    type="submit"
                    id="demoSubmit"
                  >
                    Solicitar demonstração grátis
                  </button>
                  <p className="contact__note">
                    Demonstração de 20 min com checklists do seu segmento · Sem
                    compromisso.
                  </p>
                </>
              ) : (
                <div className="contact__ok" id="demoOk" tabIndex={-1} ref={okBoxRef}>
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
                </div>
              )}
            </form>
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

      {/* AUDY COPILOT WIDGET FUNCIONAL */}
      <AudyWidget open={audyOpen} onOpenChange={setAudyOpen} />
    </>
  );
}
