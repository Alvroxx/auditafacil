"use client";

import React, { useMemo, useState } from "react";
import {
  AlertTriangle,
  Camera,
  Check,
  CheckCircle2,
  MapPin,
  RotateCcw,
  Sparkles,
  WifiOff,
  X,
} from "lucide-react";
import {
  SEGMENT_SIMULATIONS,
  type SegmentKey,
} from "@/data/auditafacil";

type SimStep = 1 | 2 | 3;
type Answer = "ok" | "fail";

export function InteractiveSimulator() {
  const [segmentKey, setSegmentKey] = useState<SegmentKey>("restaurante");
  const [step, setStep] = useState<SimStep>(1);
  const [answers, setAnswers] = useState<Record<string, Answer>>({});

  const segment = useMemo(
    () =>
      SEGMENT_SIMULATIONS.find((s) => s.key === segmentKey) ??
      SEGMENT_SIMULATIONS[0],
    [segmentKey]
  );

  const answeredCount = segment.items.filter((i) => Boolean(answers[i.id])).length;
  const failedItems = segment.items.filter((i) => answers[i.id] === "fail");
  const primaryFailure =
    failedItems.find((i) => i.critical) ??
    failedItems[0] ??
    segment.items.find((i) => i.critical) ??
    segment.items[0];

  function handleSegmentChange(key: SegmentKey) {
    setSegmentKey(key);
    setAnswers({});
    setStep(1);
  }

  function handleAnswer(id: string, val: Answer) {
    setAnswers((prev) => ({ ...prev, [id]: val }));
  }

  function fillExample() {
    const next: Record<string, Answer> = {};
    let markedOneFail = false;
    for (const item of segment.items) {
      if (item.critical && !markedOneFail) {
        next[item.id] = "fail";
        markedOneFail = true;
      } else {
        next[item.id] = "ok";
      }
    }
    setAnswers(next);
  }

  function resetSim() {
    setAnswers({});
    setStep(1);
  }

  return (
    <div className="w-full max-w-[440px] mx-auto lg:ml-auto lg:mr-0">
      {/* Segment Selector Pills */}
      <div className="mb-4">
        <p className="mb-2.5 text-center text-[11px] font-semibold uppercase tracking-[0.22em] text-blue-300/85 lg:text-left">
          Experimente: simule uma auditoria agora
        </p>
        <div className="flex flex-wrap justify-center gap-1.5 lg:justify-start">
          {SEGMENT_SIMULATIONS.map((seg) => {
            const active = seg.key === segmentKey;
            return (
              <button
                key={seg.key}
                type="button"
                onClick={() => handleSegmentChange(seg.key)}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  active
                    ? "bg-blue-600 text-white shadow-[0_0_20px_rgba(37,99,235,0.45)]"
                    : "border border-slate-700/80 bg-slate-900/70 text-slate-300 hover:border-blue-400/50 hover:text-white"
                }`}
              >
                {seg.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Smartphone Mockup Shell */}
      <div className="relative rounded-[34px] border border-slate-700/80 bg-gradient-to-b from-slate-800/90 via-slate-900 to-slate-950 p-2.5 shadow-[0_32px_90px_rgba(0,0,0,0.65),0_0_60px_rgba(59,130,246,0.16)]">
        {/* Inner screen */}
        <div className="overflow-hidden rounded-[26px] bg-white text-slate-900">
          {/* App Header */}
          <div className="bg-[#0B1240] px-4 pb-3 pt-3 text-white">
            <div className="mb-2.5 flex items-center justify-between text-[10px] font-medium text-slate-300">
              <span>9:41</span>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                <MapPin className="h-2.5 w-2.5" />
                Dentro do raio · 12 m
              </span>
              <span className="inline-flex items-center gap-1 text-slate-300">
                <WifiOff className="h-3 w-3 text-blue-300" />
                Offline ok
              </span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-gradient text-xs font-extrabold text-white">
                  AF
                </div>
                <div>
                  <p className="text-xs font-bold leading-tight text-white">
                    AuditaFácil.AI
                  </p>
                  <p className="text-[10px] text-blue-200/80">
                    {segment.unitName} · {segment.checklistName}
                  </p>
                </div>
              </div>
              <span className="rounded-md bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-blue-200">
                Simulação
              </span>
            </div>
          </div>

          {/* 3-Step Tabs */}
          <div className="grid grid-cols-3 border-b border-slate-200 bg-slate-50 text-[11px] font-semibold">
            {[
              { id: 1 as SimStep, label: "1. Checklist" },
              { id: 2 as SimStep, label: "2. Alerta" },
              { id: 3 as SimStep, label: "3. Correção" },
            ].map((tab) => {
              const active = step === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setStep(tab.id)}
                  className={`cursor-pointer py-2.5 text-center transition-colors ${
                    active
                      ? "border-b-2 border-blue-600 bg-white text-blue-700"
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* STEP 1: INTERACTIVE CHECKLIST */}
          {step === 1 && (
            <div className="p-3.5">
              <div className="mb-2.5 flex items-center justify-between text-[11px]">
                <span className="font-bold text-slate-800">
                  {segment.checklistName}
                </span>
                <span className="font-semibold text-blue-700">
                  {answeredCount} de {segment.items.length} itens
                </span>
              </div>

              <div className="space-y-2">
                {segment.items.map((item) => {
                  const ans = answers[item.id];
                  return (
                    <div
                      key={item.id}
                      className={`rounded-xl border p-2.5 transition-all ${
                        ans === "fail"
                          ? "border-rose-300 bg-rose-50/70"
                          : ans === "ok"
                            ? "border-emerald-300 bg-emerald-50/60"
                            : "border-slate-200 bg-white"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-xs font-semibold leading-snug text-slate-800">
                          {item.label}
                        </p>
                        {item.critical && (
                          <span className="shrink-0 rounded bg-rose-100 px-1.5 py-0.5 text-[9.5px] font-bold uppercase tracking-wide text-rose-700">
                            Crítico
                          </span>
                        )}
                      </div>

                      <div className="mt-2 grid grid-cols-2 gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleAnswer(item.id, "ok")}
                          className={`flex cursor-pointer items-center justify-center gap-1 rounded-lg border py-1.5 text-[11px] font-semibold transition-all ${
                            ans === "ok"
                              ? "border-emerald-600 bg-emerald-600 text-white"
                              : "border-slate-200 bg-slate-50 text-slate-700 hover:border-emerald-400"
                          }`}
                        >
                          <Check className="h-3 w-3" />
                          Conforme
                        </button>
                        <button
                          type="button"
                          onClick={() => handleAnswer(item.id, "fail")}
                          className={`flex cursor-pointer items-center justify-center gap-1 rounded-lg border py-1.5 text-[11px] font-semibold transition-all ${
                            ans === "fail"
                              ? "border-rose-600 bg-rose-600 text-white"
                              : "border-slate-200 bg-slate-50 text-slate-700 hover:border-rose-400"
                          }`}
                        >
                          <X className="h-3 w-3" />
                          Não conforme
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-3 flex items-center justify-between gap-2 pt-1">
                {answeredCount === segment.items.length ? (
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-blue-600 py-2.5 text-xs font-bold text-white shadow-md transition-colors hover:bg-blue-700"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    Ver alerta gerado no WhatsApp →
                  </button>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={fillExample}
                      className="flex-1 cursor-pointer rounded-xl bg-slate-900 py-2 text-[11px] font-semibold text-white transition-colors hover:bg-blue-700"
                    >
                      Preencher exemplo
                    </button>
                    <button
                      type="button"
                      onClick={resetSim}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-slate-200 px-3 py-2 text-[11px] font-semibold text-slate-600 hover:bg-slate-100"
                    >
                      <RotateCcw className="h-3 w-3" />
                      Limpar
                    </button>
                  </>
                )}
              </div>
            </div>
          )}

          {/* STEP 2: REAL-TIME WHATSAPP CRITICAL ALERT */}
          {step === 2 && (
            <div className="bg-[#ECE5DD] p-3.5">
              <div className="mb-3 flex items-center justify-between rounded-xl bg-[#075E54] px-3 py-2 text-white">
                <div className="flex items-center gap-2">
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-gradient text-[10px] font-extrabold">
                    AF
                  </div>
                  <div>
                    <p className="text-xs font-bold leading-none">
                      AuditaFácil.AI
                    </p>
                    <p className="mt-0.5 text-[9.5px] text-emerald-200">
                      conta comercial oficial
                    </p>
                  </div>
                </div>
                <span className="text-[10px] text-emerald-100">online</span>
              </div>

              {/* Critical Alert Bubble */}
              <div className="rounded-xl rounded-tl-none bg-white p-3 shadow-sm">
                <div className="flex items-center gap-1.5 text-xs font-bold text-rose-600">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  <span>Item crítico reprovado</span>
                </div>
                <p className="mt-1 text-[11px] font-semibold text-slate-800">
                  {segment.unitName} · {segment.checklistName}
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  {primaryFailure.label}
                </p>
                <div className="mt-2 flex items-center justify-between rounded-lg bg-rose-50 px-2.5 py-1.5 text-[11px] font-bold text-rose-700">
                  <span>{primaryFailure.failValue}</span>
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-slate-600">
                    <Camera className="h-3 w-3" /> 1 foto
                  </span>
                </div>
                <p className="mt-1.5 text-right text-[10px] text-slate-400">
                  07:42 ✓✓
                </p>
              </div>

              {/* 8AM Daily Summary Bubble */}
              <div className="mt-2.5 rounded-xl rounded-tl-none bg-white p-3 shadow-sm">
                <p className="text-[11px] font-bold text-slate-800">
                  Resumo diário às 08h · Placar da rede
                </p>
                <div className="mt-2 space-y-1.5 text-[11px]">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600">Unidade Centro</span>
                    <span className="rounded bg-emerald-100 px-1.5 py-0.5 font-bold text-emerald-700">
                      93%
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600">Unidade Shopping</span>
                    <span className="rounded bg-amber-100 px-1.5 py-0.5 font-bold text-amber-700">
                      71%
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600">Unidade Bairro</span>
                    <span className="rounded bg-rose-100 px-1.5 py-0.5 font-bold text-rose-700">
                      54%
                    </span>
                  </div>
                </div>
                <p className="mt-1.5 text-right text-[10px] text-slate-400">
                  08:00 ✓✓
                </p>
              </div>

              <button
                type="button"
                onClick={() => setStep(3)}
                className="mt-3 w-full cursor-pointer rounded-xl bg-blue-600 py-2.5 text-xs font-bold text-white transition-colors hover:bg-blue-700"
              >
                Ver plano de ação 5W2H gerado →
              </button>
            </div>
          )}

          {/* STEP 3: 5W2H KANBAN CORRECTION */}
          {step === 3 && (
            <div className="bg-slate-50 p-3.5">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-800">
                  Kanban 5W2H · Controle de SLA
                </span>
                <span className="rounded-full bg-rose-100 px-2 py-0.5 text-[10px] font-bold text-rose-700">
                  Vence hoje
                </span>
              </div>

              <div className="space-y-2.5">
                <div className="rounded-xl border-l-4 border-rose-500 bg-white p-3 shadow-sm">
                  <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wide text-rose-600">
                    <span>A fazer · Urgente</span>
                    <span>Hoje 18h</span>
                  </div>
                  <p className="mt-1 text-xs font-bold text-slate-900">
                    {primaryFailure.actionTitle}
                  </p>
                  <p className="mt-1 text-[11px] text-slate-500">
                    Responsável: <strong className="text-slate-700">{primaryFailure.actionOwner}</strong>
                  </p>
                </div>

                <div className="rounded-xl border-l-4 border-amber-500 bg-white p-3 shadow-sm">
                  <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wide text-amber-600">
                    <span>Fazendo</span>
                    <span>Em 2 dias</span>
                  </div>
                  <p className="mt-1 text-xs font-bold text-slate-900">
                    Calibrar balança e conferir etiquetação
                  </p>
                </div>

                <div className="rounded-xl border-l-4 border-emerald-500 bg-white p-3 shadow-sm">
                  <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wide text-emerald-600">
                    <span>Feito</span>
                    <span className="inline-flex items-center gap-0.5">
                      <CheckCircle2 className="h-3 w-3" /> Concluído
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-bold text-slate-900">
                    Higienização completa com foto anexada
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={resetSim}
                className="mt-3 inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white py-2 text-xs font-bold text-slate-700 hover:bg-slate-100"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Simular outro segmento
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
