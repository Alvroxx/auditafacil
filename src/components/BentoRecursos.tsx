"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { OPS_STORE_SNAPSHOTS } from "@/data/auditafacil";
import { SpotlightCard } from "./MotionPrimitives";

function AnimatedGaugeNumber() {
  const ref = useRef<SVGTextElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / 1150);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(79.9 * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView]);

  return (
    <text ref={ref} x="100" y="96" textAnchor="middle">
      {(inView ? val : 79.9).toFixed(1).replace(".", ",")}%
    </text>
  );
}

type KanbanCol = "todo" | "doing" | "done";

interface KanbanCard {
  id: string;
  title: string;
  dueTodo: string;
  dueDoing: string;
  col: KanbanCol;
  urgent?: boolean;
}

const INITIAL_KANBAN: KanbanCard[] = [
  {
    id: "k1",
    title: "Trocar borracha da câmara",
    dueTodo: "vence hoje",
    dueDoing: "em andamento",
    col: "todo",
    urgent: true,
  },
  {
    id: "k2",
    title: "Repintar faixa",
    dueTodo: "em 6 dias",
    dueDoing: "em andamento",
    col: "todo",
  },
  {
    id: "k3",
    title: "Calibrar balança",
    dueTodo: "em 2 dias",
    dueDoing: "em 2 dias",
    col: "doing",
  },
  {
    id: "k4",
    title: "Limpar coifa",
    dueTodo: "concluído",
    dueDoing: "concluído",
    col: "done",
  },
];

const NEXT_COL: Record<KanbanCol, KanbanCol> = {
  todo: "doing",
  doing: "done",
  done: "done",
};

const ALSO_ITEMS = [
  "Tarefas delegadas à loja ou ao setor",
  "Checklists recorrentes ou esporádicos",
  "“Não se aplica” só com justificativa",
  "8 tipos de resposta, de foto a valor em R$",
  "Alarmes antes do prazo e alerta de atraso",
  "Exportação em PDF, Excel e CSV",
  "Cadastro de loja pelo CEP e CNPJ",
  "Usuários ilimitados",
];

export function BentoRecursos() {
  const [offlineSynced, setOfflineSynced] = useState(false);
  const [storeIdx, setStoreIdx] = useState(0);
  const [kanbanCards, setKanbanCards] = useState<KanbanCard[]>(INITIAL_KANBAN);

  const activeStore = OPS_STORE_SNAPSHOTS[storeIdx];
  const kanbanChanged = kanbanCards.some(
    (card, i) => card.col !== INITIAL_KANBAN[i].col
  );

  const advanceKanbanCard = (id: string) => {
    setKanbanCards((prev) =>
      prev.map((c) => (c.id === id ? { ...c, col: NEXT_COL[c.col] } : c))
    );
  };

  return (
    <section className="sec sec--tint" id="recursos">
      <div className="wrap">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="sec__eyebrow">03 · Plataforma Completa</span>
          <h2 className="sec__title">
            Do campo à decisão, sem planilha no meio
          </h2>
          <p className="sec__lead">
            Tudo o que a sua rede precisa para sair do papel, com a mesma cara
            do app e do portal que a sua equipe vai usar.
          </p>
        </motion.div>

        <div className="bento">
          {/* Card 1: WhatsApp Alerta Crítico */}
          <SpotlightCard className="card--wide" delay={0}>
            <div className="card__txt">
              <span className="pill pill--bad">Alerta crítico</span>
              <h3>O gerente sabe no instante em que acontece</h3>
              <p>
                Item crítico reprovado vira mensagem no WhatsApp do gerente, com
                o relato e a foto. Às 8h chega o resumo do dia com o placar de
                cada loja.
              </p>
              <ul className="ticks ticks--sm">
                <li>Respeita o horário de quem opera de madrugada</li>
                <li>Sem precisar conectar o seu número</li>
              </ul>
            </div>
            <div className="ui ui--chat" aria-hidden="true">
              <div className="chat__head">
                <span className="chat__ava">AF</span>
                <span>
                  <b>AuditaFácil.AI</b>
                  <small>conta comercial</small>
                </span>
              </div>
              <motion.div
                className="chat__msg"
                initial={{ opacity: 0, x: -12, scale: 0.96 }}
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.4, delay: 0.15 }}
              >
                <b className="chat__alert">⚠ Item crítico reprovado</b>
                <span>Unidade Centro · Abertura de loja</span>
                <span className="chat__q">Câmara fria abaixo de 5 °C?</span>
                <span className="chat__photo">
                  <i>8,4 °C</i>
                </span>
                <small>07:42 ✓✓</small>
              </motion.div>
              <motion.div
                className="chat__msg chat__msg--sum"
                initial={{ opacity: 0, x: -12, scale: 0.96 }}
                whileInView={{ opacity: 1, x: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.4, delay: 0.34 }}
              >
                <b>Resumo de ontem</b>
                <span className="chat__row">
                  Centro <em className="sc sc--ok">93%</em>
                </span>
                <span className="chat__row">
                  Shopping <em className="sc sc--warn">71%</em>
                </span>
                <span className="chat__row">
                  Bairro <em className="sc sc--bad">54%</em>
                </span>
                <small>08:00 ✓✓</small>
              </motion.div>
            </div>
          </SpotlightCard>

          {/* Card 2: App de campo Offline */}
          <SpotlightCard delay={0.07}>
            <div className="card__txt">
              <span className="pill pill--blue">App de campo</span>
              <h3>Funciona sem internet</h3>
              <p>
                Checklist com foto mesmo no subsolo sem sinal. Sincroniza quando
                a conexão volta.
              </p>
            </div>
            <div className="ui ui--app">
              <div className="app__bar">
                <b>Abertura de loja</b>
                <span>{offlineSynced ? "4 de 5" : "3 de 5"}</span>
              </div>
              <div className="app__prog">
                <motion.i
                  animate={{ width: offlineSynced ? "80%" : "60%" }}
                  transition={{ type: "spring", stiffness: 220, damping: 26 }}
                />
              </div>
              <div className="app__item app__item--ok">
                Piso limpo e seco<span>Sim</span>
              </div>
              <div className="app__item app__item--ok">
                Temperatura do balcão<span>3,8 °C</span>
              </div>
              <div className="app__item app__item--ok">
                Foto da vitrine<span>📷 1</span>
              </div>
              <motion.div
                layout
                className={`app__item${offlineSynced ? " app__item--ok" : ""}`}
              >
                Troco no caixa<span>{offlineSynced ? "R$ 300" : "R$ —"}</span>
              </motion.div>
              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                className={`app__off${offlineSynced ? " is-synced" : ""}`}
                onClick={() => setOfflineSynced((s) => !s)}
              >
                {offlineSynced ? (
                  <>
                    ✓ Sinal voltou · 3 respostas sincronizadas{" "}
                    <span className="app__off-cta">Resetar</span>
                  </>
                ) : (
                  <>
                    ● Sem internet · 3 respostas na fila{" "}
                    <span className="app__off-cta">Simular sinal</span>
                  </>
                )}
              </motion.button>
            </div>
          </SpotlightCard>

          {/* Card 3: GPS Geofencing (Radar vivo dentro do SVG original!) */}
          <SpotlightCard delay={0.12}>
            <div className="card__txt">
              <span className="pill pill--ok">GPS</span>
              <h3>Prova de que o auditor esteve lá</h3>
              <p>
                Feito fora do raio da loja, o relatório marca “fora do
                perímetro”. Fim da auditoria de gaveta.
              </p>
            </div>
            <div className="ui ui--geo">
              <svg
                className="geo"
                viewBox="0 0 420 300"
                role="img"
                aria-labelledby="geoT"
              >
                <title id="geoT">
                  Raio da loja com um auditor dentro, a 12 metros, e outro fora
                  do perímetro, a 210 metros
                </title>
                <defs>
                  <pattern
                    id="grid"
                    width="24"
                    height="24"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M24 0H0V24"
                      fill="none"
                      className="geo__grid"
                      strokeWidth="1"
                    />
                  </pattern>
                  <linearGradient id="radarBeam" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#34D399" stopOpacity="0.34" />
                    <stop offset="100%" stopColor="#34D399" stopOpacity="0" />
                  </linearGradient>
                  <clipPath id="radarClip">
                    <circle cx="160" cy="150" r="100" />
                  </clipPath>
                </defs>
                <rect width="420" height="300" rx="20" fill="url(#grid)" />

                {/* Pulsing radar wave + rotating sweep */}
                <circle
                  cx="160"
                  cy="150"
                  r="100"
                  className="geo__zone"
                  strokeWidth="2"
                  strokeDasharray="6 5"
                />
                <circle
                  cx="160"
                  cy="150"
                  r="98"
                  fill="none"
                  stroke="#34D399"
                  strokeWidth="2"
                  className="geo__ring-pulse"
                />
                <g clipPath="url(#radarClip)">
                  <path
                    d="M160 150 L260 150 A100 100 0 0 0 215 66 Z"
                    fill="url(#radarBeam)"
                    className="geo__sweep"
                  />
                </g>

                <rect
                  x="144"
                  y="134"
                  width="32"
                  height="32"
                  rx="8"
                  fill="#1530E8"
                />
                <path d="M152 152v-6l8-6 8 6v6z" fill="#fff" />
                <circle
                  cx="205"
                  cy="105"
                  r="11"
                  fill="none"
                  stroke="#34D399"
                  strokeWidth="2.5"
                  className="geo__pin-ok-pulse"
                />
                <circle
                  cx="205"
                  cy="105"
                  r="10"
                  fill="#22C55E"
                  stroke="#060D1E"
                  strokeWidth="3"
                />
                <g className="geo__label">
                  <rect x="224" y="82" width="136" height="34" rx="10" />
                  <text x="292" y="104" textAnchor="middle" fill="#6EE7B7">
                    Dentro do raio, 12 m
                  </text>
                </g>

                {/* Pulsing red alert ring for out-of-perimeter auditor */}
                <circle
                  cx="345"
                  cy="240"
                  r="12"
                  fill="none"
                  stroke="#F87171"
                  strokeWidth="2.5"
                  className="geo__pin-bad-pulse"
                />
                <circle
                  cx="345"
                  cy="240"
                  r="10"
                  fill="#EF4444"
                  stroke="#060D1E"
                  strokeWidth="3"
                />
                <g className="geo__label">
                  <rect x="188" y="192" width="194" height="34" rx="10" />
                  <text x="285" y="214" textAnchor="middle" fill="#FCA5A5">
                    Fora do perímetro, 210 m
                  </text>
                </g>
              </svg>
            </div>
          </SpotlightCard>

          {/* Card 4: Operacional */}
          <SpotlightCard className="card--wide" delay={0.14}>
            <div className="card__txt">
              <span className="pill pill--blue">Operacional</span>
              <h3>A operação do dia, loja por loja</h3>
              <p>
                O que já foi feito, o que está no prazo e o que atrasou em cada
                unidade, com semáforo de notas e de adesão. Também em versão
                para imprimir.
              </p>
            </div>
            <div className="ui ui--ops">
              <div
                className="ops__stores"
                role="group"
                aria-label="Alternar loja de exemplo"
              >
                {OPS_STORE_SNAPSHOTS.map((st, idx) => (
                  <button
                    key={st.id}
                    type="button"
                    className="ops__store-btn"
                    aria-pressed={idx === storeIdx}
                    onClick={() => setStoreIdx(idx)}
                  >
                    {st.label}
                  </button>
                ))}
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStore.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: ".45rem",
                  }}
                >
                  <div className="ops__kpis">
                    <div>
                      <small>Adesão</small>
                      <b className="t-ok">{activeStore.adherence}</b>
                    </div>
                    <div>
                      <small>Nota média</small>
                      <b className="t-ok">{activeStore.avgScore}</b>
                    </div>
                    <div className="ops__kpi--bad">
                      <small>Alertas</small>
                      <b className="t-bad">{activeStore.alerts}</b>
                    </div>
                  </div>
                  {activeStore.rows.map((row) => (
                    <div className="ops__row" key={row.name}>
                      {row.name}
                      <span
                        className={`ops__bar${
                          row.tone === "bad" ? " ops__bar--warn" : ""
                        }`}
                      >
                        {row.status}
                        <em className={`sc sc--${row.tone}`}>{row.score}</em>
                      </span>
                    </div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </SpotlightCard>

          {/* Card 5: Kanban 5W2H com física de layout real (os cartões voam entre colunas!) */}
          <SpotlightCard delay={0.05}>
            <div className="card__txt">
              <span className="pill pill--warn">5W2H</span>
              <h3>Não conformidade vira plano de ação</h3>
              <p>
                Responsável, prazo e controle de SLA num Kanban que esquenta de
                cor perto do vencimento.
              </p>
            </div>
            <div className="ui--kanban-wrap">
              <div className="ui ui--kanban">
                <div>
                  <small>A fazer</small>
                  {kanbanCards
                    .filter((c) => c.col === "todo")
                    .map((c) => (
                      <motion.button
                        key={c.id}
                        layoutId={`kanban-${c.id}`}
                        layout
                        transition={{
                          type: "spring",
                          stiffness: 360,
                          damping: 28,
                        }}
                        type="button"
                        className={`kb${c.urgent ? " kb--bad" : ""}`}
                        onClick={() => advanceKanbanCard(c.id)}
                        title="Clique para mover para Fazendo"
                      >
                        {c.title}
                        <em>{c.dueTodo}</em>
                      </motion.button>
                    ))}
                </div>
                <div>
                  <small>Fazendo</small>
                  {kanbanCards
                    .filter((c) => c.col === "doing")
                    .map((c) => (
                      <motion.button
                        key={c.id}
                        layoutId={`kanban-${c.id}`}
                        layout
                        transition={{
                          type: "spring",
                          stiffness: 360,
                          damping: 28,
                        }}
                        type="button"
                        className="kb kb--warn"
                        onClick={() => advanceKanbanCard(c.id)}
                        title="Clique para marcar como Feito"
                      >
                        {c.title}
                        <em>{c.dueDoing}</em>
                      </motion.button>
                    ))}
                </div>
                <div>
                  <small>Feito</small>
                  {kanbanCards
                    .filter((c) => c.col === "done")
                    .map((c) => (
                      <motion.i
                        key={c.id}
                        layoutId={`kanban-${c.id}`}
                        layout
                        transition={{
                          type: "spring",
                          stiffness: 360,
                          damping: 28,
                        }}
                        className="kb kb--ok"
                      >
                        {c.title}
                        <em>concluído</em>
                      </motion.i>
                    ))}
                </div>
              </div>
              <div className="kb-hint">
                <span>Clique em um cartão para mover no fluxo</span>
                {kanbanChanged && (
                  <button
                    type="button"
                    onClick={() => setKanbanCards(INITIAL_KANBAN)}
                  >
                    Resetar
                  </button>
                )}
              </div>
            </div>
          </SpotlightCard>

          {/* Card 6: Painel Gauge 79,9% animado no scroll */}
          <SpotlightCard delay={0.1}>
            <div className="card__txt">
              <span className="pill pill--blue">Painel</span>
              <h3>A saúde da rede num olhar</h3>
              <p>
                Adesão e conformidade por loja. Navegue de rede para área, loja
                e auditor.
              </p>
            </div>
            <div className="ui ui--gauge" aria-hidden="true">
              <svg viewBox="0 0 200 116">
                <defs>
                  <linearGradient id="gg" x1="0" x2="1">
                    <stop offset="0" stopColor="#E5484D" />
                    <stop offset=".55" stopColor="#F5A524" />
                    <stop offset="1" stopColor="#17A34A" />
                  </linearGradient>
                </defs>
                <path
                  d="M20 100a80 80 0 0 1 160 0"
                  fill="none"
                  stroke="#162447"
                  strokeWidth="16"
                  strokeLinecap="round"
                />
                <motion.path
                  d="M20 100a80 80 0 0 1 160 0"
                  fill="none"
                  stroke="url(#gg)"
                  strokeWidth="16"
                  strokeLinecap="round"
                  pathLength="100"
                  initial={{ strokeDasharray: "0 100" }}
                  whileInView={{ strokeDasharray: "80 100" }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
                />
                <AnimatedGaugeNumber />
              </svg>
              <div className="gauge__bar">
                <small>Taxa de adesão</small>
                <b className="t-ok">100%</b>
                <span>
                  <motion.i
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{
                      duration: 0.9,
                      delay: 0.25,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    style={{ transformOrigin: "0% 50%" }}
                  />
                </span>
              </div>
            </div>
          </SpotlightCard>

          {/* Card 7: Relatório PDF com scanner suave */}
          <SpotlightCard delay={0.15}>
            <div className="card__txt">
              <span className="pill pill--ink">Relatório</span>
              <h3>PDF com a sua marca e histórico imutável</h3>
              <p>
                Notas, comentários e fotos em um clique. Auditoria concluída
                vira documento somente leitura, pronto para franquia, ISO ou
                Vigilância.
              </p>
            </div>
            <div className="ui ui--pdf" aria-hidden="true">
              <div className="pdf__doc">
                <span className="pdf__scan" />
                <b>Relatório de auditoria</b>
                <span className="pdf__l" />
                <span className="pdf__l pdf__l--s" />
                <span className="pdf__ph">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="pdf__l" />
              </div>
              <motion.span
                className="pdf__lock"
                initial={{ opacity: 0, scale: 0.88 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{
                  type: "spring",
                  stiffness: 340,
                  damping: 22,
                  delay: 0.2,
                }}
              >
                🔒 Somente leitura
              </motion.span>
            </div>
          </SpotlightCard>
        </div>

        <ul className="also" aria-label="E também">
          {ALSO_ITEMS.map((item, idx) => (
            <motion.li
              key={item}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.35, delay: idx * 0.04 }}
            >
              {item}
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
