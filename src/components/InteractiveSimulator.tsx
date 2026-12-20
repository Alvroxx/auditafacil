"use client";

import React, { useMemo, useState } from "react";
import {
  AlertTriangle,
  Camera,
  Check,
  CheckCircle2,
  MapPin,
  RotateCcw,
  ShieldCheck,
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
  const okCount = segment.items.filter((i) => answers[i.id] === "ok").length;
  const failedItems = segment.items.filter((i) => answers[i.id] === "fail");
  const liveScore =
    answeredCount > 0 ? Math.round((okCount / answeredCount) * 100) : null;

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
    <div className="mx-auto w-full max-w-[420px] lg:ml-auto lg:mr-0">
      {/* Segment Picker */}
      <div className="mb-3.5 text-center">
        <p className="mb-2 text-xs font-semibold text-slate-600">
          Experimente: faça um checklist agora
        </p>
        <div className="inline-flex flex-wrap justify-center gap-1.5 rounded-full border border-slate-200 bg-[#F6F7F9] p-1">
          {SEGMENT_SIMULATIONS.map((seg) => {
            const active = seg.key === segmentKey;
            return (
              <button
                key={seg.key}
                type="button"
                onClick={() => handleSegmentChange(seg.key)}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  active
                    ? "bg-[#1530E8] text-white shadow-sm"
                    : "text-slate-600 hover:text-[#0B1240]"
                }`}
              >
                {seg.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Clean Hardware Phone Mockup (Light Executive Shadow, Zero Neon) */}
      <div className="relative rounded-[38px] border-[7px] border-[#0B1240] bg-[#0B1240] shadow-card-lg">
        {/* Top subtle speaker pill */}
        <div className="mx-auto mb-1 mt-1.5 h-1.5 w-16 rounded-full bg-slate-700/80" />

        <div className="overflow-hidden rounded-[30px] bg-white text-[#0B1240]">
          {/* App Top Bar */}
          <div className="bg-[#0B1240] px-4 pb-3 pt-2.5 text-white">
            <div className="mb-2 flex items-center justify-between text-[10px] font-medium text-slate-300">
              <span className="tabular-nums font-semibold text-white">9:41</span>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                <MapPin className="h-2.5 w-2.5" />
                Dentro do raio · 12 m
              </span>
              <span className="inline-flex items-center gap-1 text-slate-300">
                <WifiOff className="h-2.5 w-2.5" />
                Offline
              </span>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/10 text-[11px] font-extrabold tracking-tight text-white">
                  AF
                </div>
                <div>
                  <p className="text-xs font-bold leading-tight text-white">
                    AuditaFácil
                  </p>
                  <p className="text-[10px] text-slate-300">
                    {segment.unitName} · Simulação ao vivo
                  </p>
                </div>
              </div>

              {liveScore !== null ? (
                <span
                  className={`tabular-nums rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                    liveScore >= 80
                      ? "bg-emerald-500/20 text-emerald-300"
                      : liveScore >= 60
                        ? "bg-amber-500/20 text-amber-300"
                        : "bg-rose-500/20 text-rose-300"
                  }`}
                >
                  Nota {liveScore}%
                </span>
              ) : (
                <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-semibold text-slate-200">
                  GPS ativo
                </span>
              )}
            </div>
          </div>

          {/* 3-Step Flow Navigation */}
          <div className="grid grid-cols-3 border-b border-slate-200 bg-[#F6F7F9] text-[11px] font-semibold">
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
                      ? "border-b-2 border-[#1530E8] bg-white text-[#1530E8]"
                      : "text-slate-500 hover:text-[#0B1240]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* STEP 1: CHECKLIST */}
          {step === 1 && (
            <div className="p-3.5">
              <div className="mb-2.5 flex items-baseline justify-between">
                <div>
                  <p className="text-xs font-bold text-[#0B1240]">
                    {segment.checklistName}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {segment.unitName}, {answeredCount} de {segment.items.length} itens
                  </p>
                </div>
                <div className="h-1.5 w-20 overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full rounded-full bg-[#1530E8] transition-all duration-300"
                    style={{
                      width: `${(answeredCount / segment.items.length) * 100}%`,
                    }}
                  />
                </div>
              </div>

              <div className="space-y-2">
                {segment.items.map((item) => {
                  const ans = answers[item.id];
                  return (
                    <div
                      key={item.id}
                      className={`rounded-xl border p-2.5 transition-all ${
                        ans === "fail"
                          ? "border-rose-200 bg-rose-50/70"
                          : ans === "ok"
                            ? "border-emerald-200 bg-emerald-50/50"
                            : "border-slate-200 bg-white"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-xs font-semibold leading-snug text-[#0B1240]">
                          {item.label}
                        </p>
                        {item.critical && (
                          <span className="shrink-0 rounded bg-rose-100 px-1.5 py-0.5 text-[9.5px] font-bold text-rose-700">
                            Crítico
                          </span>
                        )}
                      </div>

                      <div className="mt-2 grid grid-cols-2 gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleAnswer(item.id, "ok")}
                          className={`flex cursor-pointer items-center justify-center gap-1 rounded-lg border py-1.5 text-[11px] font-semibold transition-colors ${
                            ans === "ok"
                              ? "border-emerald-600 bg-emerald-600 text-white"
                              : "border-slate-200 bg-white text-slate-700 hover:border-emerald-400"
                          }`}
                        >
                          <Check className="h-3 w-3" />
                          Conforme
                        </button>
                        <button
                          type="button"
                          onClick={() => handleAnswer(item.id, "fail")}
                          className={`flex cursor-pointer items-center justify-center gap-1 rounded-lg border py-1.5 text-[11px] font-semibold transition-colors ${
                            ans === "fail"
                              ? "border-rose-600 bg-rose-600 text-white"
                              : "border-slate-200 bg-white text-slate-700 hover:border-rose-400"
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

              {answeredCount === segment.items.length ? (
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="mt-3 w-full cursor-pointer rounded-xl bg-[#1530E8] py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#1025B8]"
                >
                  Salvar e ver alerta no WhatsApp →
                </button>
              ) : (
                <div className="mt-3 rounded-xl bg-[#F6F7F9] px-3 py-2 text-center text-[11px] font-medium text-slate-500">
                  Responda mais {segment.items.length - answeredCount}{" "}
                  {segment.items.length - answeredCount === 1 ? "item" : "itens"}{" "}
                  ou clique em “Preencher um exemplo” abaixo
                </div>
              )}
            </div>
          )}

          {/* STEP 2: WHATSAPP ALERT */}
          {step === 2 && (
            <div className="bg-[#EFEAE2] p-3.5">
              <div className="mb-3 flex items-center justify-between rounded-xl bg-[#075E54] px-3 py-2 text-white">
                <div className="flex items-center gap-2">
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0B1240] text-[10px] font-extrabold text-white">
                    AF
                  </div>
                  <div>
                    <p className="text-xs font-bold leading-none">
                      AuditaFácil.AI
                    </p>
                    <p className="mt-0.5 text-[9.5px] text-emerald-100">
                      conta comercial
                    </p>
                  </div>
                </div>
                <ShieldCheck className="h-4 w-4 text-emerald-200" />
              </div>

              <div className="rounded-xl rounded-tl-none bg-white p-3 shadow-xs">
                <div className="flex items-center gap-1.5 text-xs font-bold text-rose-600">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  <span>Item crítico reprovado</span>
                </div>
                <p className="mt-1 text-[11px] font-semibold text-[#0B1240]">
                  {segment.unitName} · {segment.checklistName}
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  {primaryFailure.label}
                </p>
                <div className="mt-2 flex items-center justify-between rounded-lg bg-rose-50 px-2.5 py-1.5 text-[11px] font-bold text-rose-700">
                  <span>{primaryFailure.failValue}</span>
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-slate-600">
                    <Camera className="h-3 w-3" /> Evidência
                  </span>
                </div>
                <p className="mt-1 text-right text-[10px] text-slate-400">
                  07:42 ✓✓
                </p>
              </div>

              <div className="mt-2.5 rounded-xl rounded-tl-none bg-white p-3 shadow-xs">
                <p className="text-[11px] font-bold text-[#0B1240]">
                  Resumo de ontem · 08:00
                </p>
                <div className="mt-2 space-y-1.5 text-[11px] tabular-nums">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600">Centro</span>
                    <span className="rounded bg-emerald-100 px-1.5 py-0.5 font-bold text-emerald-700">
                      93%
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600">Shopping</span>
                    <span className="rounded bg-amber-100 px-1.5 py-0.5 font-bold text-amber-700">
                      71%
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600">Bairro</span>
                    <span className="rounded bg-rose-100 px-1.5 py-0.5 font-bold text-rose-700">
                      54%
                    </span>
                  </div>
                </div>
                <p className="mt-1 text-right text-[10px] text-slate-400">
                  08:00 ✓✓
                </p>
              </div>

              <button
                type="button"
                onClick={() => setStep(3)}
                className="mt-3 w-full cursor-pointer rounded-xl bg-[#1530E8] py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#1025B8]"
              >
                Abrir plano de ação 5W2H →
              </button>
            </div>
          )}

          {/* STEP 3: 5W2H CORRECTION */}
          {step === 3 && (
            <div className="bg-[#F6F7F9] p-3.5">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs font-bold text-[#0B1240]">
                  Plano de ação 5W2H · SLA
                </span>
                <span className="rounded-full bg-rose-100 px-2 py-0.5 text-[10px] font-bold text-rose-700">
                  Vence hoje
                </span>
              </div>

              <div className="space-y-2.5">
                <div className="rounded-xl border border-slate-200 border-l-4 border-l-rose-600 bg-white p-3">
                  <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wide text-rose-600">
                    <span>A fazer</span>
                    <span>Vence hoje</span>
                  </div>
                  <p className="mt-1 text-xs font-bold text-[#0B1240]">
                    {primaryFailure.actionTitle}
                  </p>
                  <p className="mt-1 text-[11px] text-slate-500">
                    Responsável:{" "}
                    <strong className="text-[#0B1240]">
                      {primaryFailure.actionOwner}
                    </strong>
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 border-l-4 border-l-amber-500 bg-white p-3">
                  <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wide text-amber-600">
                    <span>Fazendo</span>
                    <span>Em 2 dias</span>
                  </div>
                  <p className="mt-1 text-xs font-bold text-[#0B1240]">
                    Calibrar balança
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 border-l-4 border-l-emerald-600 bg-white p-3">
                  <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wide text-emerald-700">
                    <span>Feito</span>
                    <span className="inline-flex items-center gap-0.5">
                      <CheckCircle2 className="h-3 w-3" /> Concluído
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-bold text-[#0B1240]">
                    Limpar coifa
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={resetSim}
                className="mt-3 inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white py-2 text-xs font-semibold text-[#0B1240] hover:bg-slate-50"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Recomeçar simulação
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Subtle quick links directly under phone (mirroring & elevating official UX) */}
      <div className="mt-3.5 flex items-center justify-center gap-5 text-xs font-semibold">
        <button
          type="button"
          onClick={fillExample}
          className="cursor-pointer text-[#1530E8] underline decoration-[#1530E8]/40 underline-offset-4 hover:decoration-[#1530E8]"
        >
          Preencher um exemplo
        </button>
        <button
          type="button"
          onClick={resetSim}
          className="cursor-pointer text-slate-500 underline decoration-slate-300 underline-offset-4 hover:text-[#0B1240]"
        >
          Recomeçar
        </button>
      </div>
    </div>
  );
}
