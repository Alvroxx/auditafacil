"use client";

import React, { useState } from "react";
import { ArrowRight, Calculator } from "lucide-react";

interface RoiCalculatorProps {
  onSelectUnits: (unitsOption: string) => void;
}

export function RoiCalculator({ onSelectUnits }: RoiCalculatorProps) {
  const [stores, setStores] = useState(5);
  const [checksPerDay, setChecksPerDay] = useState(2);

  const monthlyAudits = stores * checksPerDay * 26;
  // ~14 minutes saved per checklist in paper consolidation, WhatsApp hunting & reporting
  const monthlyHoursSaved = Math.round((monthlyAudits * 14) / 60);
  const tierLabel =
    stores <= 5
      ? "Até 5 lojas"
      : stores <= 10
        ? "De 6 a 10 lojas"
        : "Mais de 10 lojas";

  const unitsFormValue =
    stores === 1
      ? "1"
      : stores <= 5
        ? "2 a 5"
        : stores <= 10
          ? "6 a 10"
          : stores <= 50
            ? "11 a 50"
            : "Mais de 50";

  function handleRequestProposal() {
    onSelectUnits(unitsFormValue);
    const el = document.getElementById("demo");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-[#F6F7F9] shadow-card">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Sliders */}
            <div className="p-8 sm:p-10 lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#1530E8] border border-slate-200">
                <Calculator className="h-3.5 w-3.5" />
                <span>Simulador de escala operacional</span>
              </div>
              <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-[#0B1240] sm:text-3xl">
                Quanto tempo de gestão a sua rede recupera saindo do papel?
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Ajuste o número de unidades e a rotina diária para estimar o
                volume de auditorias padronizadas com foto e GPS.
              </p>

              <div className="mt-8 space-y-6">
                <div>
                  <div className="flex items-center justify-between text-sm">
                    <label
                      htmlFor="stores-range"
                      className="font-bold text-[#0B1240]"
                    >
                      Número de lojas / unidades
                    </label>
                    <span className="tabular-nums rounded-lg bg-white px-3 py-1 text-sm font-extrabold text-[#1530E8] border border-slate-200">
                      {stores} {stores === 1 ? "loja" : "lojas"}
                    </span>
                  </div>
                  <input
                    id="stores-range"
                    type="range"
                    min={1}
                    max={40}
                    value={stores}
                    onChange={(e) => setStores(Number(e.target.value))}
                    className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-[#1530E8]"
                  />
                  <div className="mt-1.5 flex justify-between text-[11px] text-slate-400">
                    <span>1 loja</span>
                    <span>10 lojas</span>
                    <span>20 lojas</span>
                    <span>40 lojas</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-sm">
                    <label
                      htmlFor="checks-range"
                      className="font-bold text-[#0B1240]"
                    >
                      Checklists por dia em cada loja
                    </label>
                    <span className="tabular-nums rounded-lg bg-white px-3 py-1 text-sm font-extrabold text-[#0B1240] border border-slate-200">
                      {checksPerDay} / dia
                    </span>
                  </div>
                  <input
                    id="checks-range"
                    type="range"
                    min={1}
                    max={6}
                    value={checksPerDay}
                    onChange={(e) => setChecksPerDay(Number(e.target.value))}
                    className="mt-3 h-2 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-[#1530E8]"
                  />
                  <div className="mt-1.5 flex justify-between text-[11px] text-slate-400">
                    <span>1 (abertura)</span>
                    <span>2 (abertura + fechamento)</span>
                    <span>6 (setores)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Executive Summary */}
            <div className="flex flex-col justify-between bg-[#0B1240] p-8 text-white sm:p-10 lg:col-span-5">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-blue-200/80">
                  Estimativa mensal da sua rede
                </p>

                <div className="mt-6 space-y-5 tabular-nums">
                  <div className="border-b border-white/10 pb-4">
                    <p className="text-xs text-slate-300">
                      Auditorias auditáveis com foto e GPS / mês
                    </p>
                    <p className="mt-1 text-4xl font-extrabold text-white">
                      {monthlyAudits.toLocaleString("pt-BR")}
                    </p>
                  </div>

                  <div className="border-b border-white/10 pb-4">
                    <p className="text-xs text-slate-300">
                      Horas de gestão recuperadas / mês (sem planilha e grupo)
                    </p>
                    <p className="mt-1 text-3xl font-extrabold text-emerald-400">
                      ~{monthlyHoursSaved} horas/mês
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-slate-300">
                      Faixa recomendada · Usuários ilimitados
                    </p>
                    <p className="mt-1 text-lg font-bold text-white">
                      {tierLabel}
                    </p>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={handleRequestProposal}
                className="mt-8 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-white px-5 py-3.5 text-xs font-extrabold uppercase tracking-wider text-[#0B1240] transition-colors hover:bg-blue-50"
              >
                <span>
                  Solicitar proposta para {stores}{" "}
                  {stores === 1 ? "loja" : "lojas"}
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
