"use client";

import React, { useState } from "react";
import {
  AlertTriangle,
  Building2,
  Camera,
  Check,
  CheckCircle2,
  Lock,
  RefreshCw,
  Wifi,
  WifiOff,
} from "lucide-react";

const EXTRA_CAPABILITIES = [
  "Tarefas delegadas à loja ou ao setor",
  "Checklists recorrentes ou esporádicos",
  "“Não se aplica” só com justificativa",
  "8 tipos de resposta, de foto a valor em R$",
  "Alarmes antes do prazo e alerta de atraso",
  "Exportação em PDF, Excel e CSV",
  "Cadastro de loja pelo CEP e CNPJ",
  "Usuários ilimitados",
];

type KanbanCol = "todo" | "doing" | "done";

interface KanbanCard {
  id: string;
  title: string;
  due: string;
  col: KanbanCol;
}

const INITIAL_KANBAN: KanbanCard[] = [
  { id: "k1", title: "Trocar borracha da câmara", due: "vence hoje", col: "todo" },
  { id: "k2", title: "Repintar faixa", due: "em 6 dias", col: "todo" },
  { id: "k3", title: "Calibrar balança", due: "em 2 dias", col: "doing" },
  { id: "k4", title: "Limpar coifa", due: "concluído", col: "done" },
];

export function FeatureBentoLight() {
  const [offlineSynced, setOfflineSynced] = useState(false);
  const [gpsFocus, setGpsFocus] = useState<"inside" | "outside">("inside");
  const [cards, setCards] = useState<KanbanCard[]>(INITIAL_KANBAN);

  function advanceCard(id: string) {
    setCards((prev) =>
      prev.map((c) => {
        if (c.id !== id) return c;
        if (c.col === "todo") return { ...c, col: "doing", due: "em andamento" };
        if (c.col === "doing") return { ...c, col: "done", due: "concluído" };
        return { ...c, col: "todo", due: "reaberto" };
      })
    );
  }

  return (
    <section
      id="recursos"
      className="border-y border-slate-200/80 bg-[#F6F7F9] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <div className="mb-3 flex items-center gap-3">
            <span className="h-[2px] w-7 bg-[#1530E8]" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#1530E8]">
              Recursos completos
            </span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-[-0.025em] text-[#0B1240] sm:text-5xl leading-[1.08]">
            Do campo à decisão, sem planilha no meio
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Tudo o que a sua rede precisa para sair do papel, com a mesma cara
            do app e do portal que a sua equipe vai usar.
          </p>
        </div>

        {/* ROW 1: WhatsApp Critical Alerts (7) + Offline App (5) */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Card 1: WhatsApp Alerts */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-7 shadow-card lg:col-span-7 sm:p-8">
            <div>
              <span className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-700">
                Alerta crítico
              </span>
              <h3 className="mt-3.5 text-2xl font-extrabold tracking-tight text-[#0B1240]">
                O gerente sabe no instante em que acontece
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Item crítico reprovado vira mensagem no WhatsApp do gerente, com
                o relato e a foto. Às 8h chega o resumo do dia com o placar de
                cada loja.
              </p>

              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  Respeita o horário de quem opera de madrugada
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  Sem precisar conectar o seu número
                </span>
              </div>
            </div>

            {/* Clean Realistic WhatsApp Visual */}
            <div className="mt-6 rounded-2xl border border-slate-200 bg-[#EFEAE2] p-4">
              <div className="mb-3 flex items-center justify-between rounded-xl bg-[#075E54] px-3.5 py-2 text-white">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#0B1240] text-[10px] font-extrabold">
                    AF
                  </span>
                  <div className="leading-tight">
                    <p className="text-xs font-bold">AuditaFácil.AI</p>
                    <p className="text-[10px] text-emerald-100">
                      conta comercial
                    </p>
                  </div>
                </div>
                <span className="text-[10px] font-medium text-emerald-100">
                  notificação oficial
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-xl rounded-tl-none bg-white p-3.5 shadow-xs">
                  <p className="flex items-center gap-1.5 text-xs font-bold text-rose-600">
                    <AlertTriangle className="h-3.5 w-3.5" />
                    Item crítico reprovado
                  </p>
                  <p className="mt-1 text-[11px] font-semibold text-[#0B1240]">
                    Unidade Centro · Abertura de loja
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    Câmara fria abaixo de 5 °C?
                  </p>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="tabular-nums rounded bg-rose-50 px-2 py-0.5 text-xs font-extrabold text-rose-700">
                      8,4 °C
                    </span>
                    <span className="text-[10px] text-slate-400">07:42 ✓✓</span>
                  </div>
                </div>

                <div className="rounded-xl rounded-tl-none bg-white p-3.5 shadow-xs">
                  <p className="text-xs font-bold text-[#0B1240]">
                    Resumo de ontem
                  </p>
                  <div className="mt-2 space-y-1.5 text-xs tabular-nums">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-600">Centro</span>
                      <span className="rounded bg-emerald-50 px-2 py-0.5 font-bold text-emerald-700">
                        93%
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-600">Shopping</span>
                      <span className="rounded bg-amber-50 px-2 py-0.5 font-bold text-amber-700">
                        71%
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-600">Bairro</span>
                      <span className="rounded bg-rose-50 px-2 py-0.5 font-bold text-rose-700">
                        54%
                      </span>
                    </div>
                  </div>
                  <p className="mt-1.5 text-right text-[10px] text-slate-400">
                    08:00 ✓✓
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Offline Field App (Interactive sync toggle!) */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-7 shadow-card lg:col-span-5 sm:p-8">
            <div>
              <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-[11px] font-bold text-[#1530E8]">
                App de campo
              </span>
              <h3 className="mt-3.5 text-2xl font-extrabold tracking-tight text-[#0B1240]">
                Funciona sem internet
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Checklist com foto mesmo no subsolo sem sinal. Câmera própria
                leve que não trava celulares simples e sincroniza sozinha ao
                reconectar.
              </p>
            </div>

            <div className="mt-6 rounded-2xl border border-slate-200 bg-[#F6F7F9] p-4">
              <div className="flex items-center justify-between border-b border-slate-200 pb-2.5 text-xs">
                <span className="font-bold text-[#0B1240]">
                  Abertura de loja
                </span>
                <span className="tabular-nums font-semibold text-slate-500">
                  3 de 5
                </span>
              </div>

              <div className="mt-3 space-y-2 text-xs">
                <div className="flex items-center justify-between rounded-lg bg-white px-3 py-2 border border-slate-200/70">
                  <span className="text-slate-700">Piso limpo e seco</span>
                  <span className="font-bold text-emerald-700">Sim</span>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-white px-3 py-2 border border-slate-200/70">
                  <span className="text-slate-700">Temperatura do balcão</span>
                  <span className="tabular-nums font-bold text-[#1530E8]">
                    3,8 °C
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-white px-3 py-2 border border-slate-200/70">
                  <span className="text-slate-700">Foto da vitrine</span>
                  <span className="inline-flex items-center gap-1 font-bold text-[#0B1240]">
                    <Camera className="h-3.5 w-3.5 text-slate-500" /> 1
                  </span>
                </div>
                <div className="flex items-center justify-between rounded-lg bg-white px-3 py-2 border border-slate-200/70">
                  <span className="text-slate-700">Troco no caixa</span>
                  <span className="font-medium text-slate-400">R$ —</span>
                </div>
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 pt-1">
                {offlineSynced ? (
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-700">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Conectado · 3 respostas sincronizadas
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-amber-700">
                    <WifiOff className="h-3.5 w-3.5" />
                    Sem internet · 3 respostas na fila
                  </span>
                )}

                <button
                  type="button"
                  onClick={() => setOfflineSynced((v) => !v)}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-slate-300 bg-white px-2.5 py-1 text-[10px] font-bold text-[#0B1240] transition-colors hover:border-[#1530E8] hover:text-[#1530E8]"
                >
                  {offlineSynced ? (
                    <>
                      <RefreshCw className="h-2.5 w-2.5" /> Testar offline
                    </>
                  ) : (
                    <>
                      <Wifi className="h-2.5 w-2.5" /> Simular sinal
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ROW 2: Geofencing GPS Radar (5) + Operational Store by Store (7) */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Card 3: Geofencing GPS Visual Radar */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-7 shadow-card lg:col-span-5 sm:p-8">
            <div>
              <span className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-700">
                GPS · Geofencing
              </span>
              <h3 className="mt-3.5 text-2xl font-extrabold tracking-tight text-[#0B1240]">
                Prova de que o auditor esteve lá
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Feito fora do raio cadastrado da loja, o relatório marca “fora
                do perímetro”. Fim definitivo da auditoria de gaveta.
              </p>
            </div>

            {/* Technical Geofencing Map Diagram */}
            <div className="bg-map-grid relative mt-6 flex h-56 items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-[#FAFBFC]">
              {/* Perimeter dashed circle */}
              <div className="relative flex h-40 w-40 items-center justify-center rounded-full border-2 border-dashed border-emerald-500/60 bg-emerald-500/[0.07]">
                {/* Pulse */}
                <div className="animate-pulse-ring absolute h-16 w-16 rounded-full bg-[#1530E8]/20" />
                {/* Store center icon */}
                <div className="relative z-10 flex h-10 w-10 items-center justify-center rounded-xl bg-[#1530E8] text-white shadow-md">
                  <Building2 className="h-5 w-5" />
                </div>

                {/* Inside Pin */}
                <button
                  type="button"
                  onClick={() => setGpsFocus("inside")}
                  className={`absolute right-4 top-6 flex cursor-pointer items-center gap-1.5 rounded-full border bg-white px-2.5 py-1 text-[10px] font-bold shadow-sm transition-transform ${
                    gpsFocus === "inside"
                      ? "scale-105 border-emerald-500 text-emerald-700"
                      : "border-slate-200 text-slate-600"
                  }`}
                >
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  Dentro do raio, 12 m
                </button>
              </div>

              {/* Outside Pin */}
              <button
                type="button"
                onClick={() => setGpsFocus("outside")}
                className={`absolute bottom-5 right-5 flex cursor-pointer items-center gap-1.5 rounded-full border bg-white px-2.5 py-1 text-[10px] font-bold shadow-sm transition-transform ${
                  gpsFocus === "outside"
                    ? "scale-105 border-rose-500 text-rose-700"
                    : "border-slate-200 text-slate-600"
                }`}
              >
                <span className="h-2 w-2 rounded-full bg-rose-500" />
                Fora do perímetro, 210 m
              </button>
            </div>
          </div>

          {/* Card 4: Operational Store-by-Store Traffic Light */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-7 shadow-card lg:col-span-7 sm:p-8">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center">
              <div className="md:col-span-5">
                <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-[11px] font-bold text-[#1530E8]">
                  Operacional
                </span>
                <h3 className="mt-3.5 text-2xl font-extrabold tracking-tight text-[#0B1240]">
                  A operação do dia, loja por loja
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  O que já foi feito, o que está no prazo e o que atrasou em
                  cada unidade, com semáforo de notas e de adesão. Também em
                  versão para imprimir.
                </p>
              </div>

              <div className="md:col-span-7">
                <div className="rounded-2xl border border-slate-200 bg-[#F6F7F9] p-4">
                  <div className="grid grid-cols-3 gap-2 text-center tabular-nums">
                    <div className="rounded-xl border border-emerald-200 bg-emerald-50/80 py-2.5">
                      <p className="text-[9.5px] font-bold uppercase tracking-wider text-emerald-700">
                        Adesão
                      </p>
                      <p className="mt-0.5 text-lg font-extrabold text-emerald-800">
                        100%
                      </p>
                    </div>
                    <div className="rounded-xl border border-blue-200 bg-blue-50/80 py-2.5">
                      <p className="text-[9.5px] font-bold uppercase tracking-wider text-[#1530E8]">
                        Nota Média
                      </p>
                      <p className="mt-0.5 text-lg font-extrabold text-[#0B1240]">
                        81%
                      </p>
                    </div>
                    <div className="rounded-xl border border-slate-200 bg-white py-2.5">
                      <p className="text-[9.5px] font-bold uppercase tracking-wider text-slate-500">
                        Alertas
                      </p>
                      <p className="mt-0.5 text-lg font-extrabold text-[#0B1240]">
                        0
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 space-y-2 text-xs tabular-nums">
                    {[
                      { sector: "Início de turno", score: "93%", tone: "emerald" },
                      { sector: "Açougue", score: "70%", tone: "amber" },
                      { sector: "Hortifrúti", score: "71%", tone: "amber" },
                      { sector: "Laticínios", score: "100%", tone: "emerald" },
                    ].map((row) => (
                      <div
                        key={row.sector}
                        className="flex items-center justify-between rounded-xl border border-slate-200/80 bg-white px-3.5 py-2.5"
                      >
                        <span className="font-semibold text-[#0B1240]">
                          {row.sector}
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                            <CheckCircle2 className="h-3 w-3" /> Concluído
                          </span>
                          <span
                            className={`w-12 rounded-md py-0.5 text-center text-[11px] font-extrabold text-white ${
                              row.tone === "emerald"
                                ? "bg-emerald-600"
                                : "bg-amber-500"
                            }`}
                          >
                            {row.score}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ROW 3: 3 Equal Premium Cards — Kanban 5W2H + Network Gauge + Immutable PDF */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Card 5: 3-Column Interactive 5W2H Kanban */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-7 shadow-card">
            <div>
              <span className="inline-block rounded-full bg-amber-50 px-3 py-1 text-[11px] font-bold text-amber-700">
                5W2H
              </span>
              <h3 className="mt-3.5 text-xl font-extrabold tracking-tight text-[#0B1240]">
                Não conformidade vira plano de ação
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Responsável, prazo e controle de SLA num Kanban que esquenta de
                cor perto do vencimento.{" "}
                <span className="font-semibold text-[#1530E8]">
                  Clique nos cartões para mover.
                </span>
              </p>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-2 rounded-xl border border-slate-200 bg-[#F6F7F9] p-2.5">
              {(
                [
                  { key: "todo", label: "A FAZER" },
                  { key: "doing", label: "FAZENDO" },
                  { key: "done", label: "FEITO" },
                ] as const
              ).map((col) => (
                <div key={col.key} className="space-y-1.5">
                  <p className="text-[9.5px] font-extrabold tracking-wider text-slate-500">
                    {col.label}
                  </p>
                  {cards
                    .filter((c) => c.col === col.key)
                    .map((card) => (
                      <button
                        key={card.id}
                        type="button"
                        onClick={() => advanceCard(card.id)}
                        title="Clique para avançar etapa"
                        className={`block w-full cursor-pointer rounded-lg border border-slate-200 border-l-[3px] bg-white p-2 text-left shadow-2xs transition-transform hover:-translate-y-0.5 ${
                          col.key === "todo"
                            ? card.due === "vence hoje"
                              ? "border-l-rose-500"
                              : "border-l-slate-400"
                            : col.key === "doing"
                              ? "border-l-amber-500"
                              : "border-l-emerald-500"
                        }`}
                      >
                        <p className="text-[10.5px] font-bold leading-tight text-[#0B1240]">
                          {card.title}
                        </p>
                        <p
                          className={`mt-1 text-[9.5px] font-semibold ${
                            card.due === "vence hoje"
                              ? "text-rose-600"
                              : col.key === "done"
                                ? "text-emerald-700"
                                : "text-slate-500"
                          }`}
                        >
                          {card.due}
                        </p>
                      </button>
                    ))}
                </div>
              ))}
            </div>
          </div>

          {/* Card 6: Health Speedometer Gauge 79,9% */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-7 shadow-card">
            <div>
              <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-[11px] font-bold text-[#1530E8]">
                Painel
              </span>
              <h3 className="mt-3.5 text-xl font-extrabold tracking-tight text-[#0B1240]">
                A saúde da rede num olhar
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Adesão e conformidade por loja. Navegue de rede para área, loja
                e auditor em poucos cliques.
              </p>
            </div>

            <div className="mt-6 rounded-xl border border-slate-200 bg-[#FAFBFC] p-5">
              <div className="relative mx-auto flex w-48 flex-col items-center">
                <svg viewBox="0 0 200 112" className="w-full overflow-visible">
                  <defs>
                    <linearGradient id="gaugeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#EF4444" />
                      <stop offset="52%" stopColor="#F59E0B" />
                      <stop offset="100%" stopColor="#10B981" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M 20 96 A 80 80 0 0 1 180 96"
                    fill="none"
                    stroke="#E2E8F0"
                    strokeWidth="16"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 20 96 A 80 80 0 0 1 164 49"
                    fill="none"
                    stroke="url(#gaugeGrad)"
                    strokeWidth="16"
                    strokeLinecap="round"
                  />
                </svg>
                <p className="tabular-nums -mt-7 text-3xl font-extrabold tracking-tight text-[#0B1240]">
                  79,9%
                </p>
              </div>

              <div className="mt-5">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-slate-600">Taxa de adesão</span>
                  <span className="tabular-nums font-extrabold text-emerald-700">
                    100%
                  </span>
                </div>
                <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                  <div className="h-full w-full rounded-full bg-emerald-500" />
                </div>
              </div>
            </div>
          </div>

          {/* Card 7: Immutable PDF Report */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-7 shadow-card">
            <div>
              <span className="inline-block rounded-full bg-slate-100 px-3 py-1 text-[11px] font-bold text-[#0B1240]">
                Relatório
              </span>
              <h3 className="mt-3.5 text-xl font-extrabold tracking-tight text-[#0B1240]">
                PDF com a sua marca e histórico imutável
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Notas, comentários e fotos em um clique. Auditoria concluída
                vira documento somente leitura, pronto para franquia, ISO ou
                Vigilância.
              </p>
            </div>

            <div className="mt-6 flex flex-col items-center rounded-xl border border-slate-200 bg-[#FAFBFC] p-5">
              <div className="w-full max-w-[230px] overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                <div className="h-1.5 w-full bg-[#1530E8]" />
                <div className="p-3.5">
                  <p className="text-[11px] font-extrabold text-[#0B1240]">
                    Relatório de auditoria
                  </p>
                  <div className="mt-2.5 grid grid-cols-3 gap-1.5">
                    <div className="h-10 rounded bg-slate-200/80" />
                    <div className="h-10 rounded bg-slate-200/80" />
                    <div className="h-10 rounded bg-slate-200/80" />
                  </div>
                  <div className="mt-2.5 space-y-1.5">
                    <div className="h-2 w-4/5 rounded bg-slate-200/80" />
                    <div className="h-2 w-3/5 rounded bg-slate-200/60" />
                  </div>
                </div>
              </div>

              <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#0B1240] px-3 py-1 text-[10.5px] font-bold text-white">
                <Lock className="h-3 w-3 text-amber-300" />
                Somente leitura
              </span>
            </div>
          </div>
        </div>

        {/* Clean Pill Strip of 8 Additional Features */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
          {EXTRA_CAPABILITIES.map((cap) => (
            <span
              key={cap}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-[#0B1240] shadow-2xs"
            >
              <Check className="h-3.5 w-3.5 text-[#1530E8]" />
              {cap}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
