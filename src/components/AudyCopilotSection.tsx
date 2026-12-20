"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Bot, Sparkles } from "lucide-react";
import { AUDY_DEMO_QA, AUDITAFACIL_LINKS } from "@/data/auditafacil";
import { assetPath } from "@/lib/asset";

export function AudyCopilotSection() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const current = AUDY_DEMO_QA[selectedIdx];

  return (
    <section
      id="audy"
      className="relative overflow-hidden bg-[#060A1E] py-24 text-white sm:py-32"
    >
      {/* Ambient AI glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-600/20 blur-[150px]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left: Mascot + Value Props */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/35 bg-indigo-500/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-indigo-300">
              <Sparkles className="h-3.5 w-3.5 text-pink-400" />
              <span>Conheça o Audy</span>
            </div>

            <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-5xl leading-[1.08]">
              O copiloto de IA do{" "}
              <span className="text-brand-gradient">AuditaFácil.AI</span>
            </h2>

            <p className="mt-5 text-base leading-relaxed text-slate-300">
              O Audy trabalha junto com a sua equipe: tira dúvidas na hora com
              base na documentação oficial, ajuda a montar os checklists da sua
              operação e, em breve, vai ler os resultados da sua rede para
              apontar onde agir primeiro.
            </p>

            <div className="mt-8 space-y-4">
              <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
                <p className="text-sm font-bold text-white">
                  Tira as suas dúvidas a qualquer hora
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  Responde instantaneamente com base na documentação oficial da
                  plataforma.
                </p>
              </div>
              <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
                <p className="text-sm font-bold text-white">
                  Cria checklists sob medida para o seu segmento
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  A partir do ramo e do perfil do seu negócio, sem precisar
                  começar do zero.
                </p>
              </div>
              <div className="rounded-2xl border border-indigo-500/35 bg-indigo-950/35 p-4">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-bold text-white">
                    Analisa o resultado da operação
                  </p>
                  <span className="rounded-full bg-pink-500/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-pink-300">
                    Em breve
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  Mostra automaticamente o que piorou, em qual loja e o que
                  priorizar primeiro.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Interactive Audy Preview Card + Real 3D Mascot */}
          <div className="lg:col-span-6">
            <div className="relative rounded-3xl border border-indigo-400/25 bg-[#0B112B]/90 p-6 shadow-[0_28px_80px_rgba(0,0,0,0.55)] backdrop-blur-md sm:p-8">
              <div className="flex flex-col items-center gap-5 sm:flex-row">
                <div className="animate-float-slow relative h-32 w-32 shrink-0">
                  <div className="absolute inset-0 rounded-full bg-cyan-400/25 blur-2xl" />
                  <Image
                    src={assetPath("/assets/audy.webp")}
                    alt="Audy — Copiloto de IA do AuditaFácil.AI"
                    fill
                    sizes="140px"
                    className="relative object-contain drop-shadow-[0_12px_28px_rgba(56,189,248,0.35)]"
                  />
                </div>
                <div className="text-center sm:text-left">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-[11px] font-bold text-emerald-300">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    Audy online · Teste uma pergunta
                  </span>
                  <h3 className="mt-2.5 text-xl font-bold text-white">
                    Simule o atendimento do Audy
                  </h3>
                  <p className="mt-1 text-xs text-slate-300">
                    Clique em qualquer pergunta abaixo para ver como o copiloto
                    apoia sua equipe no dia a dia.
                  </p>
                </div>
              </div>

              {/* Prompt Chips */}
              <div className="mt-6 flex flex-wrap gap-2">
                {AUDY_DEMO_QA.map((item, idx) => {
                  const active = idx === selectedIdx;
                  return (
                    <button
                      key={item.prompt}
                      type="button"
                      onClick={() => setSelectedIdx(idx)}
                      className={`cursor-pointer rounded-xl border px-3.5 py-2 text-left text-xs font-semibold transition-all ${
                        active
                          ? "border-blue-400 bg-blue-600 text-white shadow-[0_0_20px_rgba(37,99,235,0.4)]"
                          : "border-slate-700/80 bg-slate-900/70 text-slate-300 hover:border-blue-400/50 hover:text-white"
                      }`}
                    >
                      {item.prompt}
                    </button>
                  );
                })}
              </div>

              {/* Answer Bubble */}
              <div className="mt-5 rounded-2xl border border-slate-700/80 bg-slate-950/90 p-5">
                <div className="mb-2 flex items-center gap-2 text-xs font-bold text-cyan-300">
                  <Bot className="h-4 w-4" />
                  <span>Audy · AuditaFácil.AI</span>
                </div>
                <p className="text-sm leading-relaxed text-slate-200">
                  {current.answer}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-5">
                <span className="text-xs text-slate-400">
                  Incluído em todas as faixas de planos
                </span>
                <a
                  href={AUDITAFACIL_LINKS.whatsappBase}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-xs font-bold text-[#0B1240] transition-all hover:bg-blue-100"
                >
                  <span>Falar com o time &amp; conhecer o Audy</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
