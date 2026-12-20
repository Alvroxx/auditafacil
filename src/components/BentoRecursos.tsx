"use client";

import { useState } from "react";
import { OPS_STORE_SNAPSHOTS } from "@/data/auditafacil";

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
        <h2 className="sec__title">
          Do campo à decisão, sem planilha no meio
        </h2>
        <p className="sec__lead">
          Tudo o que a sua rede precisa para sair do papel, com a mesma cara do
          app e do portal que a sua equipe vai usar.
        </p>

        <div className="bento">
          {/* Card 1: WhatsApp Alerta Crítico (100% original) */}
          <article className="card card--wide">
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
              <div className="chat__msg">
                <b className="chat__alert">⚠ Item crítico reprovado</b>
                <span>Unidade Centro · Abertura de loja</span>
                <span className="chat__q">Câmara fria abaixo de 5 °C?</span>
                <span className="chat__photo">
                  <i>8,4 °C</i>
                </span>
                <small>07:42 ✓✓</small>
              </div>
              <div className="chat__msg chat__msg--sum">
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
              </div>
            </div>
          </article>

          {/* Card 2: App de campo Offline (com micro-interação de sincronização) */}
          <article className="card">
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
                <i style={{ width: offlineSynced ? "80%" : "60%" }} />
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
              <div
                className={`app__item${offlineSynced ? " app__item--ok" : ""}`}
              >
                Troco no caixa<span>{offlineSynced ? "R$ 300" : "R$ —"}</span>
              </div>
              <button
                type="button"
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
              </button>
            </div>
          </article>

          {/* Card 3: GPS Geofencing (100% original SVG) */}
          <article className="card">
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
                </defs>
                <rect width="420" height="300" rx="20" fill="url(#grid)" />
                <circle
                  cx="160"
                  cy="150"
                  r="100"
                  className="geo__zone"
                  strokeWidth="2"
                  strokeDasharray="6 5"
                />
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
                  r="10"
                  fill="#15803D"
                  stroke="#fff"
                  strokeWidth="3"
                />
                <g className="geo__label">
                  <rect x="224" y="82" width="134" height="34" rx="10" />
                  <text x="291" y="104" textAnchor="middle" fill="#15803D">
                    Dentro do raio, 12 m
                  </text>
                </g>
                <circle
                  cx="345"
                  cy="240"
                  r="10"
                  fill="#C53030"
                  stroke="#fff"
                  strokeWidth="3"
                />
                <g className="geo__label">
                  <rect x="190" y="192" width="190" height="34" rx="10" />
                  <text x="285" y="214" textAnchor="middle" fill="#C53030">
                    Fora do perímetro, 210 m
                  </text>
                </g>
              </svg>
            </div>
          </article>

          {/* Card 4: Operacional (com seletor de loja sutil) */}
          <article className="card card--wide">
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
            </div>
          </article>

          {/* Card 5: Kanban 5W2H (clique no cartão para avançar no SLA) */}
          <article className="card">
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
                      <button
                        key={c.id}
                        type="button"
                        className={`kb${c.urgent ? " kb--bad" : ""}`}
                        onClick={() => advanceKanbanCard(c.id)}
                        title="Clique para mover para Fazendo"
                      >
                        {c.title}
                        <em>{c.dueTodo}</em>
                      </button>
                    ))}
                </div>
                <div>
                  <small>Fazendo</small>
                  {kanbanCards
                    .filter((c) => c.col === "doing")
                    .map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        className="kb kb--warn"
                        onClick={() => advanceKanbanCard(c.id)}
                        title="Clique para marcar como Feito"
                      >
                        {c.title}
                        <em>{c.dueDoing}</em>
                      </button>
                    ))}
                </div>
                <div>
                  <small>Feito</small>
                  {kanbanCards
                    .filter((c) => c.col === "done")
                    .map((c) => (
                      <i key={c.id} className="kb kb--ok">
                        {c.title}
                        <em>concluído</em>
                      </i>
                    ))}
                </div>
              </div>
              <div className="kb-hint">
                <span>Clique em um cartão para testar o fluxo</span>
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
          </article>

          {/* Card 6: Painel Gauge 79,9% (100% original) */}
          <article className="card">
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
                  stroke="#E9ECF3"
                  strokeWidth="16"
                  strokeLinecap="round"
                />
                <path
                  d="M20 100a80 80 0 0 1 160 0"
                  fill="none"
                  stroke="url(#gg)"
                  strokeWidth="16"
                  strokeLinecap="round"
                  pathLength="100"
                  strokeDasharray="80 100"
                />
                <text x="100" y="96" textAnchor="middle">
                  79,9%
                </text>
              </svg>
              <div className="gauge__bar">
                <small>Taxa de adesão</small>
                <b className="t-ok">100%</b>
                <span>
                  <i />
                </span>
              </div>
            </div>
          </article>

          {/* Card 7: Relatório PDF (100% original) */}
          <article className="card">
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
              <span className="pdf__lock">🔒 Somente leitura</span>
            </div>
          </article>
        </div>

        <ul className="also" aria-label="E também">
          <li>Tarefas delegadas à loja ou ao setor</li>
          <li>Checklists recorrentes ou esporádicos</li>
          <li>“Não se aplica” só com justificativa</li>
          <li>8 tipos de resposta, de foto a valor em R$</li>
          <li>Alarmes antes do prazo e alerta de atraso</li>
          <li>Exportação em PDF, Excel e CSV</li>
          <li>Cadastro de loja pelo CEP e CNPJ</li>
          <li>Usuários ilimitados</li>
        </ul>
      </div>
    </section>
  );
}
