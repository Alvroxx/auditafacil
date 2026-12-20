"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  BellRing,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  FileCheck2,
  Handshake,
  Instagram,
  Kanban,
  Lock,
  MapPin,
  Menu,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  WifiOff,
  X,
} from "lucide-react";
import {
  AUDITAFACIL_LINKS,
  FAQ_ITEMS,
  INCLUDED_FEATURES,
  METRICS,
  NON_NEGOTIABLE_RULES,
  PAIN_COMPARISONS,
  PLAN_TIERS,
  ROLE_PROFILES,
  SEGMENTS_LIST,
  THREE_STEPS,
} from "@/data/auditafacil";
import { assetPath } from "@/lib/asset";
import { AudyCopilotSection } from "./AudyCopilotSection";
import { InteractiveSimulator } from "./InteractiveSimulator";
import { PortalShowcase } from "./PortalShowcase";

export function AuditaFacilExperience() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeRole, setActiveRole] = useState(ROLE_PROFILES[0].id);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Demo form state
  const [formName, setFormName] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formWhats, setFormWhats] = useState("");
  const [formCnpj, setFormCnpj] = useState("");
  const [formUnits, setFormUnits] = useState("2 a 5");
  const [formSegment, setFormSegment] = useState("Restaurante ou bar");
  const [formAccepted, setFormAccepted] = useState(true);
  const [formSubmitted, setFormSubmitted] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const currentRole =
    ROLE_PROFILES.find((r) => r.id === activeRole) ?? ROLE_PROFILES[0];

  function handleDemoSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!formName.trim() || !formWhats.trim() || !formAccepted) return;

    const msg = [
      "Olá! Gostaria de solicitar uma demonstração grátis do AuditaFácil.AI.",
      `Nome: ${formName.trim()}`,
      formEmail.trim() ? `E-mail: ${formEmail.trim()}` : null,
      `WhatsApp: ${formWhats.trim()}`,
      formCnpj.trim() ? `CNPJ: ${formCnpj.trim()}` : null,
      `Unidades: ${formUnits}`,
      `Segmento: ${formSegment}`,
    ]
      .filter(Boolean)
      .join("\n");

    const waUrl = `https://wa.me/${AUDITAFACIL_LINKS.whatsappNumber}?text=${encodeURIComponent(msg)}`;
    setFormSubmitted(true);
    window.open(waUrl, "_blank", "noopener,noreferrer");
  }

  const navLinks = [
    { href: "#como-funciona", label: "Como funciona" },
    { href: "#recursos", label: "Recursos" },
    { href: "#audy", label: "Audy IA" },
    { href: "#planos", label: "Planos" },
    { href: "#faq", label: "Perguntas" },
  ];

  return (
    <div id="topo" className="min-h-screen bg-[#060A1E] text-slate-50">
      {/* =================================================================== */}
      {/* 1. ENTERPRISE GLASS NAVBAR                                          */}
      {/* =================================================================== */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "border-b border-slate-800/90 bg-[#060A1E]/90 py-3 backdrop-blur-lg shadow-[0_12px_36px_rgba(0,0,0,0.45)]"
            : "bg-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
          <a href="#topo" className="flex items-center gap-2.5">
            <div className="relative h-9 w-9 shrink-0">
              <Image
                src={assetPath("/assets/logo-auditafacil.png")}
                alt="AuditaFácil.AI"
                fill
                sizes="40px"
                className="object-contain"
              />
            </div>
            <span className="text-lg font-extrabold tracking-tight text-white">
              AuditaFácil<span className="text-brand-gradient">.AI</span>
            </span>
          </a>

          <nav className="hidden items-center gap-7 lg:flex">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-slate-300 transition-colors hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={AUDITAFACIL_LINKS.portalLogin}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full px-4 py-2 text-sm font-semibold text-slate-200 transition-colors hover:text-white"
            >
              Entrar
            </a>
            <a
              href="#demo"
              className="inline-flex items-center gap-1.5 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-bold text-white shadow-[0_0_28px_rgba(37,99,235,0.45)] transition-all hover:bg-blue-500"
            >
              <span>Solicitar demonstração</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Abrir menu"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700 bg-slate-900/80 text-white lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[60] flex flex-col justify-between bg-[#060A1E] p-6 lg:hidden">
          <div className="flex items-center justify-between">
            <span className="text-lg font-extrabold text-white">
              AuditaFácil<span className="text-brand-gradient">.AI</span>
            </span>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Fechar menu"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700 text-white"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="my-auto flex flex-col gap-5">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="border-b border-slate-800 pb-4 text-2xl font-bold text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="space-y-3">
            <a
              href="#demo"
              onClick={() => setMobileMenuOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-blue-600 py-3.5 text-sm font-bold text-white"
            >
              Solicitar demonstração grátis
            </a>
            <a
              href={AUDITAFACIL_LINKS.portalLogin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-full border border-slate-700 py-3 text-sm font-semibold text-slate-200"
            >
              Entrar no sistema
            </a>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* 2. ENTERPRISE HERO + INTERACTIVE 3-STEP MOBILE SIMULATOR            */}
      {/* =================================================================== */}
      <section className="relative overflow-hidden bg-[#060A1E] bg-saas-grid pb-20 pt-28 sm:pt-36 lg:pb-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 top-0 h-[520px] w-[520px] rounded-full bg-blue-600/22 blur-[150px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-20 h-[480px] w-[480px] rounded-full bg-indigo-600/18 blur-[150px]"
        />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Hero Copy */}
            <div className="lg:col-span-6 xl:col-span-7">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-blue-200">
                <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
                <span>O dono ausente. O olhar sempre presente.</span>
              </div>

              <h1 className="mt-6 text-4xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-[3.75rem]">
                Saiba como está{" "}
                <span className="text-brand-gradient">cada loja</span>, sem
                precisar estar lá.
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
                Checklists com foto e GPS (geofencing), alertas críticos em
                tempo real no WhatsApp e planos de ação 5W2H para restaurantes,
                supermercados, clínicas e redes.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <a
                  href="#demo"
                  className="group inline-flex items-center gap-2 rounded-full bg-blue-600 px-7 py-4 text-sm font-bold text-white shadow-[0_14px_40px_rgba(37,99,235,0.45)] transition-all hover:bg-blue-500"
                >
                  <span>Solicite uma demonstração grátis</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>

                <a
                  href={AUDITAFACIL_LINKS.whatsappBase}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/70 px-6 py-4 text-sm font-semibold text-slate-100 backdrop-blur-sm transition-all hover:border-emerald-400/60 hover:text-emerald-300"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-400" />
                  <span>Falar no WhatsApp</span>
                </a>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-3 border-t border-slate-800/90 pt-7 sm:grid-cols-3">
                {[
                  "Usuários ilimitados em todos os planos",
                  "Funciona sem internet na loja",
                  "Respondemos em até 1 dia útil",
                ].map((trust) => (
                  <div
                    key={trust}
                    className="flex items-start gap-2 text-xs font-medium text-slate-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{trust}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive 3-Step Simulator */}
            <div id="experimente" className="lg:col-span-6 xl:col-span-5">
              <InteractiveSimulator />
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 3. REAL METRICS RIBBON                                              */}
      {/* =================================================================== */}
      <section className="border-y border-slate-800/90 bg-[#0B112B] py-12">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <p className="mb-8 text-center text-xs font-semibold uppercase tracking-[0.24em] text-blue-300/80">
            Restaurantes, supermercados e redes já auditam a operação pelo app
          </p>
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {METRICS.map((m) => (
              <div
                key={m.label}
                className="rounded-2xl border border-slate-800/80 bg-[#060A1E]/75 p-5 text-center"
              >
                <p className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  <span className="text-brand-gradient">{m.value}</span>
                </p>
                <p className="mt-1.5 text-sm font-bold text-slate-100">
                  {m.label}
                </p>
                <p className="mt-1 text-xs text-slate-400">{m.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 4. PAIN VS. SOLUTION (CLEAN LIGHT EXECUTIVE CONTRAST)               */}
      {/* =================================================================== */}
      <section className="bg-[#F8FAFC] py-24 text-slate-900 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-100 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-rose-700">
              <AlertTriangle className="h-3.5 w-3.5" />
              <span>Risco Operacional Invisível</span>
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0B1240] sm:text-5xl leading-[1.1]">
              Papel, planilha e grupo de WhatsApp não mostram o que aconteceu na
              loja.
            </h2>
            <p className="mt-4 text-base text-slate-600 sm:text-lg">
              Cada unidade sem supervisão real é um risco operacional,
              financeiro e sanitário.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
            {PAIN_COMPARISONS.map((item) => (
              <div
                key={item.problemTitle}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 shadow-[0_12px_36px_rgba(11,18,64,0.05)] transition-all hover:border-blue-300"
              >
                <div>
                  <span className="inline-block rounded-full bg-rose-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-rose-600">
                    Sem controle real
                  </span>
                  <h3 className="mt-3 text-xl font-extrabold text-[#0B1240]">
                    {item.problemTitle}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.problemDesc}
                  </p>
                </div>

                <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50/75 p-4">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                        Com o AuditaFácil.AI
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-slate-800">
                        {item.solutionDesc}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 5. HOW IT WORKS (3 STEPS) + REAL PORTAL SHOWCASE                    */}
      {/* =================================================================== */}
      <section
        id="como-funciona"
        className="border-t border-slate-200 bg-white py-24 text-slate-900 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.26em] text-blue-600">
              Do campo à decisão, sem planilha no meio
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0B1240] sm:text-5xl">
              Três passos para ter controle real.
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            {THREE_STEPS.map((st) => (
              <div
                key={st.num}
                className="relative rounded-2xl border border-slate-200 bg-slate-50/80 p-7"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B1240] text-sm font-extrabold text-white">
                  {st.num}
                </span>
                <h3 className="mt-5 text-2xl font-extrabold text-[#0B1240]">
                  {st.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {st.description}
                </p>
              </div>
            ))}
          </div>

          {/* Real Portal Screenshots Interactive Showcase */}
          <PortalShowcase />
        </div>
      </section>

      {/* =================================================================== */}
      {/* 6. ENTERPRISE FEATURES BENTO GRID (DARK NAVY)                       */}
      {/* =================================================================== */}
      <section
        id="recursos"
        className="relative bg-[#0B112B] py-24 text-white sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.26em] text-blue-400">
              Recursos Operacionais
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Tudo que a sua rede precisa para sair do papel com prova real.
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Bento 1: WhatsApp Critical Alerts */}
            <div className="rounded-3xl border border-slate-800 bg-[#060A1E] p-7 lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                <BellRing className="h-3.5 w-3.5" />
                <span>Alerta crítico no WhatsApp</span>
              </div>
              <h3 className="mt-4 text-2xl font-extrabold text-white">
                O gerente sabe no instante em que acontece.
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Item crítico reprovado vira mensagem no WhatsApp do gerente com
                relato e foto — sem precisar conectar o seu número. Às 8h chega
                o resumo diário com o placar de cada loja, respeitando quem
                opera de madrugada.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-rose-500/30 bg-rose-950/25 p-4">
                  <p className="text-xs font-bold text-rose-300">
                    ⚠ Item crítico reprovado · 07:42
                  </p>
                  <p className="mt-1 text-xs text-slate-200">
                    Unidade Centro · Câmara fria abaixo de 5 °C?
                  </p>
                  <p className="mt-2 inline-block rounded bg-rose-500/20 px-2 py-0.5 text-xs font-extrabold text-rose-200">
                    8,4 °C · Foto anexada
                  </p>
                </div>
                <div className="rounded-2xl border border-emerald-500/30 bg-emerald-950/25 p-4">
                  <p className="text-xs font-bold text-emerald-300">
                    Resumo de ontem · 08:00
                  </p>
                  <div className="mt-2 space-y-1 text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-300">Centro</span>
                      <span className="font-bold text-emerald-300">93%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-300">Shopping</span>
                      <span className="font-bold text-amber-300">71%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-300">Bairro</span>
                      <span className="font-bold text-rose-300">54%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bento 2: Offline Field App */}
            <div className="rounded-3xl border border-slate-800 bg-[#060A1E] p-7 lg:col-span-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-blue-500/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-blue-300">
                <WifiOff className="h-3.5 w-3.5" />
                <span>App de campo 100% Offline</span>
              </div>
              <h3 className="mt-4 text-2xl font-extrabold text-white">
                Funciona mesmo no subsolo sem sinal.
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Câmera própria leve que comprime fotos na hora sem travar
                celulares simples. Sincroniza sozinho quando o Wi-Fi ou 4G
                volta.
              </p>

              <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-900/80 p-4 text-xs">
                <div className="flex items-center justify-between text-slate-400">
                  <span className="font-bold text-white">Abertura de loja</span>
                  <span>3 de 5</span>
                </div>
                <div className="mt-3 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-slate-300">Piso limpo e seco</span>
                    <span className="font-bold text-emerald-400">Sim</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-300">Temperatura do balcão</span>
                    <span className="font-bold text-blue-300">3,8 °C</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-300">Foto da vitrine</span>
                    <span className="font-bold text-slate-200">📷 1 anexada</span>
                  </div>
                </div>
                <p className="mt-3 border-t border-slate-800 pt-2.5 text-[11px] font-semibold text-amber-300">
                  ● Sem internet · 3 respostas na fila de sincronização
                </p>
              </div>
            </div>

            {/* Bento 3: Geofencing GPS */}
            <div className="rounded-3xl border border-slate-800 bg-[#060A1E] p-7 lg:col-span-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-indigo-500/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-indigo-300">
                <MapPin className="h-3.5 w-3.5" />
                <span>Geofencing GPS</span>
              </div>
              <h3 className="mt-4 text-xl font-extrabold text-white">
                Fim da auditoria de gaveta.
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Cruzamento automático do GPS com o raio de cada unidade. Feito
                fora da loja, o relatório sinaliza “fora do perímetro”.
              </p>
              <div className="mt-5 space-y-2 text-xs font-bold">
                <div className="flex items-center justify-between rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2.5 text-emerald-300">
                  <span>✓ Dentro do raio</span>
                  <span>12 m</span>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-rose-500/30 bg-rose-500/10 px-3.5 py-2.5 text-rose-300">
                  <span>✕ Fora do perímetro</span>
                  <span>210 m</span>
                </div>
              </div>
            </div>

            {/* Bento 4: 5W2H Kanban */}
            <div className="rounded-3xl border border-slate-800 bg-[#060A1E] p-7 lg:col-span-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-amber-500/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-300">
                <Kanban className="h-3.5 w-3.5" />
                <span>5W2H &amp; Kanban SLA</span>
              </div>
              <h3 className="mt-4 text-xl font-extrabold text-white">
                Não conformidade vira ação.
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Responsável, prazo e SLA num Kanban que esquenta de cor perto do
                vencimento para nada ficar esquecido.
              </p>
              <div className="mt-5 space-y-2 text-xs">
                <div className="flex items-center justify-between rounded-xl border-l-4 border-rose-500 bg-slate-900 px-3.5 py-2">
                  <span className="font-semibold text-white">Trocar borracha da câmara</span>
                  <span className="text-[10px] font-bold text-rose-400">vence hoje</span>
                </div>
                <div className="flex items-center justify-between rounded-xl border-l-4 border-amber-500 bg-slate-900 px-3.5 py-2">
                  <span className="font-semibold text-white">Calibrar balança</span>
                  <span className="text-[10px] font-bold text-amber-300">em 2 dias</span>
                </div>
                <div className="flex items-center justify-between rounded-xl border-l-4 border-emerald-500 bg-slate-900 px-3.5 py-2">
                  <span className="font-semibold text-white">Limpar coifa</span>
                  <span className="text-[10px] font-bold text-emerald-400">concluído</span>
                </div>
              </div>
            </div>

            {/* Bento 5: Immutable PDF & 8 Answer Types */}
            <div className="rounded-3xl border border-slate-800 bg-[#060A1E] p-7 lg:col-span-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-pink-500/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-pink-300">
                <FileCheck2 className="h-3.5 w-3.5" />
                <span>Relatório Imutável</span>
              </div>
              <h3 className="mt-4 text-xl font-extrabold text-white">
                PDF com sua marca, pronto para a Vigilância.
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Auditoria concluída vira documento somente leitura. Exportação
                em PDF, Excel e CSV, 8 tipos de resposta e “Não se aplica” só
                com justificativa.
              </p>
              <div className="mt-5 flex flex-wrap gap-2 text-[11px] font-semibold text-slate-200">
                <span className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-2.5 py-1.5 border border-slate-800">
                  <Lock className="h-3 w-3 text-blue-400" /> Somente leitura
                </span>
                <span className="rounded-lg bg-slate-900 px-2.5 py-1.5 border border-slate-800">
                  8 tipos de resposta
                </span>
                <span className="rounded-lg bg-slate-900 px-2.5 py-1.5 border border-slate-800">
                  PDF · Excel · CSV
                </span>
                <span className="rounded-lg bg-slate-900 px-2.5 py-1.5 border border-slate-800">
                  CEP &amp; CNPJ automático
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 7. AUDY AI COPILOT INTERACTIVE SECTION                              */}
      {/* =================================================================== */}
      <AudyCopilotSection />

      {/* =================================================================== */}
      {/* 8. SEGMENTS, ROLE VIEWS & 3 NON-NEGOTIABLE RULES                    */}
      {/* =================================================================== */}
      <section className="bg-[#F8FAFC] py-24 text-slate-900 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left: Segments */}
            <div className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-[0.26em] text-blue-600">
                Não é só para grandes empresas
              </p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0B1240] sm:text-4xl">
                Do restaurante com uma unidade à rede com dezenas de lojas.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                Se você tem processos e tem equipe, o AuditaFácil resolve.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {SEGMENTS_LIST.map((seg) => (
                  <span
                    key={seg}
                    className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-[#0B1240] shadow-xs"
                  >
                    <Building2 className="h-3.5 w-3.5 text-blue-600" />
                    {seg}
                  </span>
                ))}
              </div>
            </div>

            {/* Right: Interactive Role Tabs */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-[0_18px_50px_rgba(11,18,64,0.06)] sm:p-9">
                <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-5">
                  {ROLE_PROFILES.map((role) => {
                    const active = role.id === currentRole.id;
                    return (
                      <button
                        key={role.id}
                        type="button"
                        onClick={() => setActiveRole(role.id)}
                        className={`cursor-pointer rounded-full px-4 py-2 text-xs font-bold transition-all ${
                          active
                            ? "bg-[#0B1240] text-white"
                            : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                        }`}
                      >
                        {role.label}
                      </button>
                    );
                  })}
                </div>

                <blockquote className="mt-6 text-xl font-extrabold leading-snug text-[#0B1240] sm:text-2xl">
                  {currentRole.quote}
                </blockquote>

                <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {currentRole.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2.5 text-sm text-slate-700"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* 3 Non-Negotiable Rules */}
          <div className="mt-20">
            <div className="mb-8 flex items-center gap-3">
              <ShieldCheck className="h-5 w-5 text-blue-600" />
              <h3 className="text-xs font-bold uppercase tracking-[0.26em] text-[#0B1240]">
                Três regras que não se negociam
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {NON_NEGOTIABLE_RULES.map((rule) => (
                <div
                  key={rule.title}
                  className="rounded-2xl border border-slate-200 bg-white p-7"
                >
                  <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-blue-700">
                    {rule.badge}
                  </span>
                  <h4 className="mt-3 text-xl font-extrabold text-[#0B1240]">
                    {rule.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {rule.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 9. PLANS (BY STORE COUNT) + RESELLER BANNER                         */}
      {/* =================================================================== */}
      <section
        id="planos"
        className="bg-[#060A1E] py-24 text-white sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.26em] text-blue-400">
              Planos Transparentes
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Todos os recursos, em qualquer tamanho de rede.
            </h2>
            <p className="mt-4 text-base text-slate-300">
              Você contrata pelo número de lojas. Recursos e usuários ilimitados
              são os mesmos em todas as faixas, sem módulo cobrado à parte.
              Planos mensal, semestral ou anual.
            </p>
          </div>

          {/* 3 Store Tiers */}
          <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {PLAN_TIERS.map((tier) => (
              <div
                key={tier.name}
                className={`flex flex-col justify-between rounded-3xl p-8 transition-all ${
                  tier.featured
                    ? "border-2 border-blue-500 bg-gradient-to-b from-[#111C4A] to-[#0B112B] shadow-[0_24px_70px_rgba(37,99,235,0.28)]"
                    : "border border-slate-800 bg-[#0B112B]"
                }`}
              >
                <div>
                  <span
                    className={`inline-block rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-widest ${
                      tier.featured
                        ? "bg-blue-500 text-white"
                        : "bg-slate-800 text-blue-300"
                    }`}
                  >
                    {tier.badge}
                  </span>
                  <h3 className="mt-4 text-2xl font-extrabold text-white">
                    {tier.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {tier.description}
                  </p>
                  <p className="mt-6 text-2xl font-extrabold text-brand-gradient">
                    {tier.priceLabel}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Usuários ilimitados · Todos os recursos incluídos
                  </p>
                </div>

                <a
                  href="#demo"
                  className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-sm font-bold transition-all ${
                    tier.featured
                      ? "bg-blue-600 text-white hover:bg-blue-500"
                      : "border border-slate-700 bg-slate-900/70 text-white hover:border-blue-400"
                  }`}
                >
                  <span>Receber proposta</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            ))}
          </div>

          {/* Included in All Plans */}
          <div className="mt-12 rounded-3xl border border-slate-800 bg-[#0B112B]/80 p-8 sm:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-emerald-400">
              Incluído em todas as faixas — sem módulo cobrado à parte
            </p>
            <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-3">
              {INCLUDED_FEATURES.map((col) => (
                <div key={col.group}>
                  <h4 className="text-sm font-extrabold uppercase tracking-wider text-white">
                    {col.group}
                  </h4>
                  <ul className="mt-4 space-y-2.5">
                    {col.items.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-300"
                      >
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Reseller Partner Banner */}
          <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-3xl border border-indigo-500/30 bg-gradient-to-r from-indigo-950/70 via-[#0B112B] to-blue-950/60 p-8 sm:flex-row sm:items-center">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-indigo-500/20 text-indigo-300">
                <Handshake className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-white">
                  Quer ser uma revenda do AuditaFácil?
                </h3>
                <p className="mt-1 text-sm text-slate-300">
                  Se você atende varejo, restaurantes ou franquias, leve o
                  AuditaFácil para a sua carteira de clientes.
                </p>
              </div>
            </div>
            <a
              href={AUDITAFACIL_LINKS.revenda}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-[#0B1240] transition-colors hover:bg-blue-100"
            >
              <span>Quero revender</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 10. COMPLETE OFFICIAL FAQ (12 ITEMS)                                */}
      {/* =================================================================== */}
      <section id="faq" className="bg-white py-24 text-slate-900 sm:py-28">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.26em] text-blue-600">
              Perguntas Frequentes
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0B1240] sm:text-4xl">
              Tudo esclarecido, sem letras miúdas.
            </h2>
            <p className="mt-3 text-sm text-slate-600">
              Não achou a sua?{" "}
              <a
                href={AUDITAFACIL_LINKS.whatsappFaq}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-blue-600 underline-offset-4 hover:underline"
              >
                Pergunte no WhatsApp.
              </a>
            </p>
          </div>

          <div className="mt-12 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-slate-50/50">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="px-6 py-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                  >
                    <span className="text-sm font-bold text-[#0B1240] sm:text-base">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-blue-600 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 pr-8 text-sm leading-relaxed text-slate-600">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 11. DEMO REQUEST SECTION (HIGH-CONVERSION)                          */}
      {/* =================================================================== */}
      <section
        id="demo"
        className="relative overflow-hidden bg-[#0B112B] py-24 text-white sm:py-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-0 h-[440px] w-[440px] rounded-full bg-blue-600/20 blur-[140px]"
        />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-emerald-300">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Demonstração Personalizada</span>
              </span>
              <h2 className="mt-5 text-3xl font-extrabold leading-tight text-white sm:text-4xl">
                Veja o AuditaFácil funcionando na sua operação.
              </h2>
              <p className="mt-4 text-base text-slate-300">
                Mostramos o app e o painel com checklists reais do seu segmento.
                Sem compromisso.
              </p>

              <ol className="mt-8 space-y-4">
                {[
                  "Você preenche o formulário ao lado",
                  "Respondemos em até 1 dia útil",
                  "Marcamos a demonstração no melhor horário para você",
                ].map((step, i) => (
                  <li key={step} className="flex items-center gap-3.5 text-sm text-slate-200">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-600 text-xs font-extrabold text-white">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>

              <div className="mt-10 space-y-3 border-t border-slate-800 pt-7 text-sm">
                <a
                  href={AUDITAFACIL_LINKS.whatsappBase}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-slate-200 transition-colors hover:text-emerald-300"
                >
                  <MessageCircle className="h-5 w-5 text-emerald-400" />
                  <span>
                    WhatsApp:{" "}
                    <strong className="text-white">
                      {AUDITAFACIL_LINKS.whatsappDisplay}
                    </strong>
                  </span>
                </a>
                <a
                  href={AUDITAFACIL_LINKS.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-slate-200 transition-colors hover:text-pink-300"
                >
                  <Instagram className="h-5 w-5 text-pink-400" />
                  <span>
                    Instagram:{" "}
                    <strong className="text-white">@auditafacil.ai</strong>
                  </span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <form
                onSubmit={handleDemoSubmit}
                className="rounded-3xl border border-slate-700/80 bg-[#060A1E] p-7 shadow-2xl sm:p-10"
              >
                <h3 className="text-xl font-extrabold text-white">
                  Solicite uma demonstração grátis
                </h3>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                      Nome e sobrenome *
                    </label>
                    <input
                      type="text"
                      required
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      placeholder="Seu nome completo"
                      className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                      E-mail de trabalho
                    </label>
                    <input
                      type="email"
                      value={formEmail}
                      onChange={(e) => setFormEmail(e.target.value)}
                      placeholder="voce@empresa.com.br"
                      className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                      WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formWhats}
                      onChange={(e) => setFormWhats(e.target.value)}
                      placeholder="(00) 99999-9999"
                      className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                      CNPJ
                    </label>
                    <input
                      type="text"
                      value={formCnpj}
                      onChange={(e) => setFormCnpj(e.target.value)}
                      placeholder="00.000.000/0001-00"
                      className="w-full rounded-xl border border-slate-700 bg-slate-900/80 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                      Unidades
                    </label>
                    <select
                      value={formUnits}
                      onChange={(e) => setFormUnits(e.target.value)}
                      className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-white outline-none focus:border-blue-500"
                    >
                      <option value="1">1</option>
                      <option value="2 a 5">2 a 5</option>
                      <option value="6 a 10">6 a 10</option>
                      <option value="11 a 50">11 a 50</option>
                      <option value="Mais de 50">Mais de 50</option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                      Segmento (opcional)
                    </label>
                    <select
                      value={formSegment}
                      onChange={(e) => setFormSegment(e.target.value)}
                      className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-white outline-none focus:border-blue-500"
                    >
                      <option value="Restaurante ou bar">Restaurante ou bar</option>
                      <option value="Supermercado">Supermercado</option>
                      <option value="Franquia">Franquia</option>
                      <option value="Comércio ou varejo">Comércio ou varejo</option>
                      <option value="Indústria">Indústria</option>
                      <option value="Clínica ou hospital">Clínica ou hospital</option>
                      <option value="Outro">Outro</option>
                    </select>
                  </div>
                </div>

                <label className="mt-5 flex cursor-pointer items-start gap-2.5 text-xs text-slate-300">
                  <input
                    type="checkbox"
                    checked={formAccepted}
                    onChange={(e) => setFormAccepted(e.target.checked)}
                    required
                    className="mt-0.5 h-4 w-4 rounded border-slate-600 accent-blue-600"
                  />
                  <span>
                    Aceito ser contatado pela equipe do AuditaFácil.AI sobre a
                    demonstração.
                  </span>
                </label>

                <button
                  type="submit"
                  className="mt-6 flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-blue-600 py-4 text-sm font-bold text-white shadow-[0_12px_36px_rgba(37,99,235,0.4)] transition-all hover:bg-blue-500"
                >
                  <span>Solicitar demonstração grátis</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                {formSubmitted && (
                  <p className="mt-3 text-center text-xs font-semibold text-emerald-400">
                    ✓ Solicitação preparada e encaminhada para o WhatsApp oficial
                    do AuditaFácil.AI!
                  </p>
                )}

                <p className="mt-3 text-center text-[11px] text-slate-400">
                  Usamos estes dados só para retornar o seu contato.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 12. OFFICIAL FOOTER + POWERED BY WISZ                               */}
      {/* =================================================================== */}
      <footer className="border-t border-slate-800/90 bg-[#050816] py-14 text-slate-300">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-2.5">
                <div className="relative h-9 w-9">
                  <Image
                    src={assetPath("/assets/logo-auditafacil.png")}
                    alt="AuditaFácil.AI"
                    fill
                    sizes="40px"
                    className="object-contain"
                  />
                </div>
                <span className="text-lg font-extrabold text-white">
                  AuditaFácil<span className="text-brand-gradient">.AI</span>
                </span>
              </div>
              <p className="mt-4 max-w-sm text-sm text-slate-400">
                Auditoria digital, com a sua empresa na palma da mão.
              </p>

              <div className="mt-6 flex items-center gap-3">
                <span className="text-[11px] uppercase tracking-wider text-slate-500">
                  Powered by
                </span>
                <div className="relative h-7 w-20">
                  <Image
                    src={assetPath("/assets/wisz-logo.png")}
                    alt="WISZ Soluções Tecnológicas"
                    fill
                    sizes="90px"
                    className="object-contain object-left"
                  />
                </div>
              </div>
            </div>

            <div className="md:col-span-3">
              <p className="text-xs font-bold uppercase tracking-widest text-white">
                Produto
              </p>
              <ul className="mt-4 space-y-2 text-sm text-slate-400">
                <li><a href="#como-funciona" className="hover:text-white">Como funciona</a></li>
                <li><a href="#recursos" className="hover:text-white">Recursos</a></li>
                <li><a href="#experimente" className="hover:text-white">Experimente</a></li>
                <li><a href="#audy" className="hover:text-white">Audy, o copiloto</a></li>
                <li><a href="#planos" className="hover:text-white">Planos</a></li>
                <li><a href="#faq" className="hover:text-white">Perguntas</a></li>
                <li>
                  <a
                    href={AUDITAFACIL_LINKS.revenda}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white"
                  >
                    Seja uma revenda
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <p className="text-xs font-bold uppercase tracking-widest text-white">
                Contato &amp; Acesso
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
                <li><a href="#demo" className="hover:text-white">Solicitar demonstração</a></li>
                <li>
                  <a
                    href={AUDITAFACIL_LINKS.whatsappBase}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-emerald-300"
                  >
                    WhatsApp {AUDITAFACIL_LINKS.whatsappDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={AUDITAFACIL_LINKS.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-pink-300"
                  >
                    Instagram @auditafacil.ai
                  </a>
                </li>
                <li>
                  <a
                    href={AUDITAFACIL_LINKS.portalLogin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-blue-400 hover:text-blue-300"
                  >
                    <span>Entrar no sistema</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col justify-between gap-2 border-t border-slate-800/80 pt-6 text-xs text-slate-500 sm:flex-row">
            <p>© 2026 AuditaFácil.AI. Servidores no Brasil.</p>
            <p>100% dos dados, prints e canais oficiais de auditafacil.ai</p>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp CTA */}
      <a
        href={AUDITAFACIL_LINKS.whatsappBase}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Fale conosco no WhatsApp"
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-emerald-500 px-5 py-3 text-xs font-extrabold text-emerald-950 shadow-[0_12px_34px_rgba(16,185,129,0.45)] transition-transform hover:scale-105 hover:bg-emerald-400"
      >
        <MessageCircle className="h-4 w-4" />
        <span className="hidden sm:inline">Fale conosco</span>
      </a>
    </div>
  );
}
