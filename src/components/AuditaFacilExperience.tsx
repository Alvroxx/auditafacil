"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  Handshake,
  Instagram,
  Lock,
  MapPin,
  Menu,
  MessageCircle,
  ShieldCheck,
  Sparkles,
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
import { FeatureBentoLight } from "./FeatureBentoLight";
import { InteractiveSimulator } from "./InteractiveSimulator";
import { PortalShowcase } from "./PortalShowcase";
import { RoiCalculator } from "./RoiCalculator";

export function AuditaFacilExperience() {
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
    { href: "#audy", label: "Audy" },
    { href: "#planos", label: "Planos" },
    { href: "#faq", label: "Perguntas" },
  ];

  const ruleIcons = [ShieldCheck, MapPin, Lock];

  return (
    <div id="topo" className="min-h-screen bg-white text-[#0B1240]">
      {/* =================================================================== */}
      {/* 1. OFFICIAL BRAND HEADER (NAVY -> ROYAL BLUE)                       */}
      {/* =================================================================== */}
      <header className="bg-af-header sticky top-0 z-50 border-b border-white/10 shadow-sm">
        <div className="mx-auto flex h-[70px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
          <a href="#topo" className="flex items-center gap-2.5">
            <div className="relative h-8 w-8 shrink-0">
              <Image
                src={assetPath("/assets/logo-auditafacil.png")}
                alt="AuditaFácil.AI"
                fill
                sizes="36px"
                className="object-contain"
              />
            </div>
            <span className="text-[17px] font-extrabold tracking-tight text-white">
              AuditaFácil<span className="text-af-ai">.AI</span>
            </span>
          </a>

          <nav className="hidden items-center gap-7 lg:flex">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[13.5px] font-medium text-white/85 transition-colors hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            <span className="h-5 w-px bg-white/20" />
            <a
              href={AUDITAFACIL_LINKS.portalLogin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[13.5px] font-semibold text-white/90 transition-colors hover:text-white"
            >
              Entrar
            </a>
            <a
              href="#demo"
              className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2.5 text-[13px] font-bold text-[#1530E8] shadow-xs transition-all hover:bg-blue-50"
            >
              <span>Solicitar demonstração</span>
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Abrir menu"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-[60] flex flex-col justify-between bg-[#0B1240] p-6 text-white lg:hidden">
          <div className="flex items-center justify-between">
            <span className="text-lg font-extrabold">
              AuditaFácil<span className="text-af-ai">.AI</span>
            </span>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Fechar menu"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 text-white"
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
                className="border-b border-white/10 pb-4 text-2xl font-bold text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="space-y-3">
            <a
              href="#demo"
              onClick={() => setMobileMenuOpen(false)}
              className="flex w-full items-center justify-center rounded-xl bg-white py-3.5 text-sm font-bold text-[#1530E8]"
            >
              Solicitar demonstração grátis
            </a>
            <a
              href={AUDITAFACIL_LINKS.portalLogin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center rounded-xl border border-white/25 py-3 text-sm font-semibold text-white"
            >
              Entrar no sistema
            </a>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* 2. LIGHT-FIRST ARCHITECTURAL HERO                                   */}
      {/* =================================================================== */}
      <section className="relative overflow-hidden bg-white pb-20 pt-14 sm:pt-20 lg:pb-24">
        {/* Ultra-subtle executive light wash — zero neon */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 h-[520px] w-[620px] bg-[radial-gradient(ellipse_at_top_right,rgba(21,48,232,0.055),transparent_68%)]"
        />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Hero Copy */}
            <div className="lg:col-span-6 xl:col-span-7">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-7 bg-[#1530E8]" />
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#1530E8]">
                  O dono ausente. O olhar sempre presente.
                </p>
              </div>

              <h1 className="mt-5 text-4xl font-extrabold leading-[1.06] tracking-[-0.032em] text-[#0B1240] sm:text-5xl lg:text-[3.85rem]">
                Saiba como está cada loja, sem precisar estar lá.
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-[18px]">
                Checklists com foto e GPS, alertas críticos no WhatsApp e planos
                de ação 5W2H para restaurantes, supermercados, clínicas e redes.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#demo"
                  className="group inline-flex items-center gap-2 rounded-xl bg-[#1530E8] px-7 py-4 text-sm font-bold text-white shadow-[0_10px_28px_rgba(21,48,232,0.28)] transition-all hover:bg-[#1025B8]"
                >
                  <span>Solicite uma demonstração grátis</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>

                <a
                  href={AUDITAFACIL_LINKS.whatsappBase}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-4 text-sm font-semibold text-[#0B1240] transition-colors hover:border-slate-300 hover:bg-[#F6F7F9]"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-600" />
                  <span>ou fale no WhatsApp</span>
                </a>
              </div>

              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2.5 border-t border-slate-200/80 pt-6 text-xs font-semibold text-slate-600">
                {[
                  "Usuários ilimitados em todos os planos",
                  "Funciona sem internet na loja",
                  "Respondemos em até 1 dia útil",
                ].map((trust) => (
                  <span key={trust} className="inline-flex items-center gap-1.5">
                    <Check className="h-4 w-4 text-emerald-600" />
                    {trust}
                  </span>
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
      {/* 3. CLEAN PROOF METRICS BAR                                          */}
      {/* =================================================================== */}
      <section className="border-y border-slate-200/80 bg-white py-10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <p className="max-w-xs text-sm font-semibold leading-snug text-slate-600">
              Restaurantes, supermercados e redes já auditam a operação pelo
              app.
            </p>

            <div className="grid w-full grid-cols-2 gap-6 sm:grid-cols-4 lg:w-auto lg:gap-10">
              {METRICS.map((m, idx) => (
                <div
                  key={m.label}
                  className={
                    idx > 0 ? "sm:border-l sm:border-slate-200 sm:pl-6" : ""
                  }
                >
                  <p className="tabular-nums text-2xl font-extrabold tracking-tight text-[#0B1240] sm:text-3xl">
                    {m.value}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-slate-500">
                    {m.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 4. PROBLEM VS SOLUTION (#F6F7F9)                                    */}
      {/* =================================================================== */}
      <section id="problema" className="bg-[#F6F7F9] py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[2px] w-7 bg-rose-600" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-rose-700">
                O custo do improviso
              </span>
            </div>
            <h2 className="text-3xl font-extrabold tracking-[-0.025em] text-[#0B1240] sm:text-5xl leading-[1.08]">
              Papel, planilha e grupo de WhatsApp não mostram o que aconteceu na
              loja
            </h2>
            <p className="mt-4 text-base text-slate-600 sm:text-lg">
              Cada unidade sem supervisão real é um risco operacional,
              financeiro e sanitário.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {PAIN_COMPARISONS.map((item) => (
              <div
                key={item.problemTitle}
                className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-7 shadow-card"
              >
                <div>
                  <h3 className="text-xl font-extrabold tracking-tight text-[#0B1240]">
                    {item.problemTitle}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.problemDesc}
                  </p>
                </div>

                <div className="mt-6 rounded-xl border border-blue-100 bg-[#F4F7FF] p-4">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#1530E8]" />
                    <p className="text-sm leading-snug text-[#0B1240]">
                      <strong className="font-extrabold text-[#1530E8]">
                        Com o AuditaFácil:{" "}
                      </strong>
                      {item.solutionDesc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 5. THREE STEPS + INTERACTIVE REAL PORTAL SHOWCASE                   */}
      {/* =================================================================== */}
      <section id="como-funciona" className="bg-white py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[2px] w-7 bg-[#1530E8]" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#1530E8]">
                Como funciona
              </span>
            </div>
            <h2 className="text-3xl font-extrabold tracking-[-0.025em] text-[#0B1240] sm:text-5xl">
              Três passos para ter controle real
            </h2>
          </div>

          <div className="relative mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {/* Subtle connecting rule on desktop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-10 right-10 top-6 hidden h-px bg-slate-200 md:block"
            />
            {THREE_STEPS.map((st, idx) => (
              <div key={st.num} className="relative">
                <span className="relative z-10 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#1530E8] text-base font-extrabold text-white shadow-sm ring-8 ring-white">
                  {idx + 1}
                </span>
                <h3 className="mt-5 text-xl font-extrabold text-[#0B1240]">
                  {st.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {st.description}
                </p>
              </div>
            ))}
          </div>

          {/* Real Official Portal Screenshots */}
          <PortalShowcase />
        </div>
      </section>

      {/* =================================================================== */}
      {/* 6. COMPLETE FEATURE BENTO (LIGHT ENTERPRISE WITH INTERACTIVE UI)    */}
      {/* =================================================================== */}
      <FeatureBentoLight />

      {/* =================================================================== */}
      {/* 7. AUDY AI COPILOT (CLEAN LIGHT ENTERPRISE)                         */}
      {/* =================================================================== */}
      <AudyCopilotSection />

      {/* =================================================================== */}
      {/* 8. SEGMENTS, ROLE VIEWS & 3 NON-NEGOTIABLE RULES                    */}
      {/* =================================================================== */}
      <section className="border-t border-slate-200/80 bg-[#F6F7F9] py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="mb-3 flex items-center gap-3">
                <span className="h-[2px] w-7 bg-[#1530E8]" />
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#1530E8]">
                  Para quem é
                </span>
              </div>
              <h2 className="text-3xl font-extrabold tracking-[-0.025em] text-[#0B1240] sm:text-4xl leading-[1.1]">
                Não é só para grandes empresas
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Se você tem processos e tem equipe, o AuditaFácil resolve. Do
                restaurante com uma unidade à rede com dezenas de lojas.
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {SEGMENTS_LIST.map((seg) => (
                  <span
                    key={seg}
                    className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-[#0B1240]"
                  >
                    <Building2 className="h-3.5 w-3.5 text-[#1530E8]" />
                    {seg}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-card sm:p-9">
                <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-5">
                  {ROLE_PROFILES.map((role) => {
                    const active = role.id === currentRole.id;
                    return (
                      <button
                        key={role.id}
                        type="button"
                        onClick={() => setActiveRole(role.id)}
                        className={`cursor-pointer rounded-full px-4 py-2 text-xs font-bold transition-colors ${
                          active
                            ? "bg-[#0B1240] text-white"
                            : "bg-[#F6F7F9] text-slate-600 hover:bg-slate-200/70 hover:text-[#0B1240]"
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
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1530E8]" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Three Non-Negotiable Rules */}
          <div id="seguranca" className="mt-20 border-t border-slate-200 pt-16">
            <h3 className="text-2xl font-extrabold tracking-tight text-[#0B1240] sm:text-3xl">
              Três regras que não se negociam
            </h3>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {NON_NEGOTIABLE_RULES.map((rule, idx) => {
                const Icon = ruleIcons[idx] ?? ShieldCheck;
                return (
                  <div
                    key={rule.title}
                    className="rounded-2xl border border-slate-200 bg-white p-7 shadow-card"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-[#1530E8]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h4 className="mt-4 text-lg font-extrabold text-[#0B1240]">
                      {rule.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {rule.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 9. OPERATIONAL SCALE CALCULATOR (VALUE-ADD DIFFERENTIATOR)          */}
      {/* =================================================================== */}
      <RoiCalculator onSelectUnits={(opt) => setFormUnits(opt)} />

      {/* =================================================================== */}
      {/* 10. PLANS (LIGHT CLEAN) + INCLUDED MATRIX + RESELLER BANNER         */}
      {/* =================================================================== */}
      <section
        id="planos"
        className="border-t border-slate-200/80 bg-white py-24 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[2px] w-7 bg-[#1530E8]" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#1530E8]">
                Planos
              </span>
            </div>
            <h2 className="text-3xl font-extrabold tracking-[-0.025em] text-[#0B1240] sm:text-5xl leading-[1.08]">
              Todos os recursos, em qualquer tamanho de rede
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              Você contrata pelo número de lojas. Recursos e usuários são os
              mesmos em todas as faixas, sem módulo cobrado à parte. Planos
              mensal, semestral ou anual.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {PLAN_TIERS.map((tier) => (
              <div
                key={tier.name}
                className={`flex flex-col justify-between rounded-2xl p-7 transition-all ${
                  tier.featured
                    ? "border-2 border-[#1530E8] bg-white shadow-card-lg"
                    : "border border-slate-200 bg-white shadow-card"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-xl font-extrabold text-[#0B1240]">
                      {tier.name}
                    </h3>
                    {tier.featured && (
                      <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#1530E8]">
                        Mais procurado
                      </span>
                    )}
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {tier.description}
                  </p>
                </div>

                <div className="mt-7 border-t border-slate-200 pt-5 flex items-center justify-between">
                  <span className="text-base font-extrabold text-[#0B1240]">
                    {tier.priceLabel}
                  </span>
                  <a
                    href="#demo"
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#1530E8] hover:underline"
                  >
                    <span>Solicitar proposta</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Included in all tiers */}
          <div className="mt-8 rounded-2xl border border-slate-200 bg-[#F6F7F9] p-7 sm:p-10">
            <h3 className="text-base font-extrabold text-[#0B1240]">
              Incluído em todas as faixas
            </h3>

            <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-3">
              {INCLUDED_FEATURES.map((col) => (
                <div key={col.group}>
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500">
                    {col.group}
                  </p>
                  <ul className="mt-4 space-y-2.5">
                    {col.items.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-sm text-[#0B1240]"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-slate-200 pt-6 sm:flex-row sm:items-center">
              <p className="text-sm font-medium text-slate-600">
                Diga quantas lojas você tem e receba a proposta para a sua
                operação.
              </p>
              <a
                href="#demo"
                className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#1530E8] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#1025B8]"
              >
                <span>Solicitar demonstração</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Reseller Banner */}
          <div className="mt-8 flex flex-col items-start justify-between gap-6 rounded-2xl border border-slate-200 bg-white p-7 shadow-card sm:flex-row sm:items-center">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#1530E8]">
                <Handshake className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-lg font-extrabold text-[#0B1240]">
                  Quer ser uma revenda do AuditaFácil?
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Se você atende varejo, restaurantes ou franquias, leve o
                  AuditaFácil para a sua carteira de clientes.
                </p>
              </div>
            </div>
            <a
              href={AUDITAFACIL_LINKS.revenda}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-[#0B1240] transition-colors hover:border-[#1530E8] hover:text-[#1530E8]"
            >
              <span>Quero revender</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 11. COMPLETE OFFICIAL FAQ (#F6F7F9)                                 */}
      {/* =================================================================== */}
      <section id="faq" className="border-t border-slate-200/80 bg-[#F6F7F9] py-24 sm:py-28">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-extrabold tracking-[-0.025em] text-[#0B1240] sm:text-4xl">
              Perguntas frequentes
            </h2>
            <p className="mt-3 text-sm text-slate-600">
              Não achou a sua?{" "}
              <a
                href={AUDITAFACIL_LINKS.whatsappFaq}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[#1530E8] underline decoration-[#1530E8]/40 underline-offset-4 hover:decoration-[#1530E8]"
              >
                Pergunte no WhatsApp.
              </a>
            </p>
          </div>

          <div className="mt-10 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white shadow-card">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="px-6 py-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
                  >
                    <span className="text-sm font-bold text-[#0B1240] sm:text-[15px]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#1530E8]" : ""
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
      {/* 12. OFFICIAL ROYAL BLUE DEMO CTA SECTION (#1530E8)                  */}
      {/* =================================================================== */}
      <section id="demo" className="bg-[#1530E8] py-24 text-white sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="text-3xl font-extrabold leading-tight tracking-[-0.025em] text-white sm:text-5xl">
                Veja o AuditaFácil funcionando na sua operação
              </h2>
              <p className="mt-4 text-base text-blue-100">
                Mostramos o app e o painel com checklists do seu segmento. Sem
                compromisso.
              </p>

              <ol className="mt-8 space-y-4">
                {[
                  "Você preenche o formulário",
                  "Respondemos em até 1 dia útil",
                  "Marcamos a demonstração no melhor horário para você",
                ].map((step, i) => (
                  <li
                    key={step}
                    className="flex items-center gap-3.5 text-sm font-medium text-white"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/15 text-xs font-extrabold text-white">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>

              <div className="mt-10 space-y-3 border-t border-white/20 pt-7 text-sm">
                <a
                  href={AUDITAFACIL_LINKS.whatsappBase}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-blue-100 transition-colors hover:text-white"
                >
                  <MessageCircle className="h-5 w-5 text-emerald-300" />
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
                  className="flex items-center gap-3 text-blue-100 transition-colors hover:text-white"
                >
                  <Instagram className="h-5 w-5 text-white" />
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
                className="rounded-3xl bg-white p-7 text-[#0B1240] shadow-card-lg sm:p-10"
              >
                <h3 className="text-xl font-extrabold text-[#0B1240]">
                  Solicite uma demonstração grátis
                </h3>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-[#0B1240]">
                      Nome e sobrenome *
                    </label>
                    <input
                      type="text"
                      required
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      placeholder="Seu nome completo"
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0B1240] placeholder-slate-400 outline-none focus:border-[#1530E8] focus:ring-2 focus:ring-[#1530E8]/15"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-[#0B1240]">
                      E-mail de trabalho
                    </label>
                    <input
                      type="email"
                      value={formEmail}
                      onChange={(e) => setFormEmail(e.target.value)}
                      placeholder="voce@empresa.com.br"
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0B1240] placeholder-slate-400 outline-none focus:border-[#1530E8] focus:ring-2 focus:ring-[#1530E8]/15"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-[#0B1240]">
                      WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formWhats}
                      onChange={(e) => setFormWhats(e.target.value)}
                      placeholder="(00) 99999-9999"
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0B1240] placeholder-slate-400 outline-none focus:border-[#1530E8] focus:ring-2 focus:ring-[#1530E8]/15"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-[#0B1240]">
                      CNPJ
                    </label>
                    <input
                      type="text"
                      value={formCnpj}
                      onChange={(e) => setFormCnpj(e.target.value)}
                      placeholder="00.000.000/0001-00"
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0B1240] placeholder-slate-400 outline-none focus:border-[#1530E8] focus:ring-2 focus:ring-[#1530E8]/15"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-[#0B1240]">
                      Unidades
                    </label>
                    <select
                      value={formUnits}
                      onChange={(e) => setFormUnits(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0B1240] outline-none focus:border-[#1530E8]"
                    >
                      <option value="1">1</option>
                      <option value="2 a 5">2 a 5</option>
                      <option value="6 a 10">6 a 10</option>
                      <option value="11 a 50">11 a 50</option>
                      <option value="Mais de 50">Mais de 50</option>
                    </select>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-[#0B1240]">
                      Segmento (opcional)
                    </label>
                    <select
                      value={formSegment}
                      onChange={(e) => setFormSegment(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0B1240] outline-none focus:border-[#1530E8]"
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

                <label className="mt-5 flex cursor-pointer items-start gap-2.5 text-xs text-slate-600">
                  <input
                    type="checkbox"
                    checked={formAccepted}
                    onChange={(e) => setFormAccepted(e.target.checked)}
                    required
                    className="mt-0.5 h-4 w-4 rounded border-slate-300 accent-[#1530E8]"
                  />
                  <span>
                    Aceito ser contatado pela equipe do AuditaFácil.AI sobre a
                    demonstração.
                  </span>
                </label>

                <button
                  type="submit"
                  className="mt-6 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#1530E8] py-4 text-sm font-bold text-white transition-colors hover:bg-[#1025B8]"
                >
                  <span>Solicitar demonstração grátis</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                {formSubmitted && (
                  <p className="mt-3 text-center text-xs font-bold text-emerald-700">
                    ✓ Solicitação pronta e encaminhada para o WhatsApp oficial do
                    AuditaFácil.AI!
                  </p>
                )}

                <p className="mt-3 text-center text-[11px] text-slate-500">
                  Usamos estes dados só para retornar o seu contato.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 13. OFFICIAL DEEP NAVY FOOTER (#06103F) + POWERED BY WISZ           */}
      {/* =================================================================== */}
      <footer className="bg-[#06103F] py-16 text-[#AEB7E3]">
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
                  AuditaFácil<span className="text-af-ai">.AI</span>
                </span>
              </div>
              <p className="mt-4 max-w-sm text-sm text-[#AEB7E3]">
                Auditoria digital, com a sua empresa na palma da mão.
              </p>

              <div className="mt-6 flex items-center gap-3">
                <span className="text-xs text-[#AEB7E3]/70">Powered by</span>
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
              <ul className="mt-4 space-y-2 text-sm">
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
                Contato
              </p>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li><a href="#demo" className="hover:text-white">Solicitar demonstração</a></li>
                <li>
                  <a
                    href={AUDITAFACIL_LINKS.whatsappBase}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white"
                  >
                    WhatsApp {AUDITAFACIL_LINKS.whatsappDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={AUDITAFACIL_LINKS.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white"
                  >
                    Instagram @auditafacil.ai
                  </a>
                </li>
                <li>
                  <a
                    href={AUDITAFACIL_LINKS.portalLogin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-white hover:text-blue-200"
                  >
                    <span>Entrar no sistema</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 border-t border-white/10 pt-6 text-xs text-[#AEB7E3]/70">
            © 2026 AuditaFácil.AI. Servidores no Brasil.
          </div>
        </div>
      </footer>

      {/* Floating Official Action Pills: Audy + WhatsApp */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5">
        <a
          href="#audy"
          className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-[#0B1240] shadow-card transition-all hover:border-[#1530E8] hover:text-[#1530E8]"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#1530E8]" />
          <span>Fale com o Audy</span>
        </a>
        <a
          href={AUDITAFACIL_LINKS.whatsappBase}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-[#22C55E] px-5 py-3 text-xs font-extrabold text-[#052E16] shadow-lg transition-transform hover:scale-105 hover:bg-[#16A34A] hover:text-white"
        >
          <MessageCircle className="h-4 w-4" />
          <span>Fale conosco</span>
        </a>
      </div>
    </div>
  );
}
