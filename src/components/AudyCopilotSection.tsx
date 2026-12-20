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
    <section id="audy" className="bg-white py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left: Clean Corporate Copy */}
          <div className="lg:col-span-6">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-[2px] w-7 bg-[#1530E8]" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#1530E8]">
                Conheça o Audy
              </span>
            </div>

            <h2 className="text-3xl font-extrabold tracking-[-0.025em] text-[#0B1240] sm:text-5xl leading-[1.08]">
              O copiloto de IA do AuditaFácil
            </h2>

            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              O Audy trabalha junto com a sua equipe: tira dúvidas, ajuda a
              montar a operação e, em breve, vai ler os resultados da sua rede
              para apontar onde agir primeiro.
            </p>

            <div className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
              <div className="py-4">
                <p className="text-sm font-extrabold text-[#0B1240]">
                  Tira as suas dúvidas
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  Pergunte aqui mesmo, a qualquer hora. Ele responde com base na
                  documentação oficial.
                </p>
              </div>
              <div className="py-4">
                <p className="text-sm font-extrabold text-[#0B1240]">
                  Cria checklists para a sua empresa
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  A partir do ramo e do perfil do seu negócio, sem começar do
                  zero.
                </p>
              </div>
              <div className="py-4">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-extrabold text-[#0B1240]">
                    Analisa o resultado da operação
                  </p>
                  <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#1530E8]">
                    Em breve
                  </span>
                </div>
                <p className="mt-1 text-sm text-slate-600">
                  Mostra o que piorou, em qual loja e o que priorizar primeiro.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Clean Light-First Interactive Audy Card */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-slate-200 bg-[#F6F7F9] p-6 shadow-card sm:p-8">
              <div className="flex flex-col items-center gap-5 sm:flex-row">
                <div className="relative h-28 w-28 shrink-0 rounded-2xl border border-slate-200 bg-white p-2 shadow-xs">
                  <Image
                    src={assetPath("/assets/audy.webp")}
                    alt="Audy — Copiloto de IA do AuditaFácil.AI"
                    fill
                    sizes="120px"
                    className="object-contain p-1"
                  />
                </div>
                <div className="text-center sm:text-left">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-700 border border-emerald-200/80">
                    <Sparkles className="h-3 w-3" />
                    Audy online · Documentação oficial
                  </span>
                  <h3 className="mt-2 text-lg font-extrabold text-[#0B1240]">
                    Teste uma pergunta para o Audy
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-600">
                    Clique em qualquer tópico abaixo para ver como o copiloto
                    responde.
                  </p>
                </div>
              </div>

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
                          ? "border-[#1530E8] bg-[#1530E8] text-white shadow-xs"
                          : "border-slate-200 bg-white text-slate-700 hover:border-[#1530E8]/50 hover:text-[#0B1240]"
                      }`}
                    >
                      {item.prompt}
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 rounded-2xl border border-slate-200 bg-white p-5">
                <div className="mb-2 flex items-center gap-2 text-xs font-bold text-[#1530E8]">
                  <Bot className="h-4 w-4" />
                  <span>Audy · AuditaFácil.AI</span>
                </div>
                <p className="text-sm leading-relaxed text-slate-700">
                  {current.answer}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-1">
                <span className="text-xs font-medium text-slate-500">
                  Incluído em todas as faixas de planos
                </span>
                <a
                  href={AUDITAFACIL_LINKS.whatsappBase}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#0B1240] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#1530E8]"
                >
                  <span>Falar com o time sobre o Audy</span>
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
