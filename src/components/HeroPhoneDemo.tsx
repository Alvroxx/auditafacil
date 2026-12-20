"use client";

import { useRef, useState } from "react";
import {
  DEMO_OWNERS,
  DEMO_SEGMENTS,
  DEMO_STEPS,
  type DemoSegment,
} from "@/data/auditafacil";

interface ActionItem {
  t: string;
  who: string;
  days: string;
  done: boolean;
}

interface HeroPhoneDemoProps {
  onRequestDemoForSegment: (segmentValue: string, segmentLabel: string) => void;
}

export function HeroPhoneDemo({
  onRequestDemoForSegment,
}: HeroPhoneDemoProps) {
  const [segIndex, setSegIndex] = useState(0);
  const [stage, setStage] = useState<0 | 1 | 2>(0);
  const [maxReachedStage, setMaxReachedStage] = useState<0 | 1 | 2>(0);
  const [answers, setAnswers] = useState<Array<boolean | null>>(() =>
    DEMO_SEGMENTS[0].items.map(() => null)
  );
  const [actions, setActions] = useState<ActionItem[]>([]);
  const [statusMessage, setStatusMessage] = useState("");
  const screenRef = useRef<HTMLDivElement>(null);

  const seg: DemoSegment = DEMO_SEGMENTS[segIndex];

  const announce = (msg: string) => {
    setStatusMessage("");
    window.setTimeout(() => setStatusMessage(msg), 40);
  };

  const resetSegment = (nextIndex: number, announceText?: string) => {
    const target = DEMO_SEGMENTS[nextIndex];
    setSegIndex(nextIndex);
    setStage(0);
    setMaxReachedStage(0);
    setAnswers(target.items.map(() => null));
    setActions([]);
    if (screenRef.current) screenRef.current.scrollTop = 0;
    if (announceText) announce(announceText);
  };

  const failedItems = seg.items
    .map((it, i) => ({ it, i }))
    .filter((x) => answers[x.i] === false);

  const answeredCount = answers.filter((a) => a !== null).length;
  const pctDone = Math.round((answeredCount / seg.items.length) * 100);
  const leftCount = seg.items.length - answeredCount;

  const okCount = answers.filter((a) => a === true).length;
  const scoreValue = Math.round((okCount / seg.items.length) * 1000) / 10;
  const scoreFormatted = String(scoreValue).replace(".", ",");
  const scoreColor =
    scoreValue >= 85 ? "#15803D" : scoreValue >= 60 ? "#E0A526" : "#C53030";
  const critFailed = failedItems.filter((x) => x.it.crit);
  const pendingActions = actions.filter((a) => !a.done).length;

  const handleAnswer = (itemIdx: number, val: boolean) => {
    setAnswers((prev) => {
      const next = [...prev];
      next[itemIdx] = val;
      return next;
    });
  };

  const handleFillExample = () => {
    let firstCrit = true;
    const preset = seg.items.map((it) => {
      if (it.crit && firstCrit) {
        firstCrit = false;
        return false;
      }
      return true;
    });
    setStage(0);
    setAnswers(preset);
    announce(
      "Exemplo preenchido com um item crítico reprovado. Salve a auditoria para ver o alerta."
    );
    window.setTimeout(() => {
      if (screenRef.current) {
        screenRef.current.scrollTop = screenRef.current.scrollHeight;
      }
    }, 30);
  };

  const handleSaveAudit = () => {
    setStage(1);
    setMaxReachedStage((prev) => (prev < 1 ? 1 : prev));
    if (screenRef.current) screenRef.current.scrollTop = 0;
    const critCount = seg.items.filter(
      (it, i) => answers[i] === false && it.crit
    ).length;
    announce(
      `Auditoria salva com ${scoreFormatted}% de conformidade.${
        critCount ? " Alerta crítico enviado ao gerente." : ""
      }`
    );
  };

  const handleCreatePlans = () => {
    const built: ActionItem[] = failedItems.map((x, k) => ({
      t: x.it.fix || `Corrigir: ${x.it.t}`,
      who: DEMO_OWNERS[k % DEMO_OWNERS.length],
      days: x.it.crit ? "12 horas" : "2 dias",
      done: false,
    }));
    setActions(built);
    setStage(2);
    setMaxReachedStage(2);
    if (screenRef.current) screenRef.current.scrollTop = 0;
    announce(
      `${built.length} ${
        built.length > 1 ? "planos de ação criados." : "plano de ação criado."
      }`
    );
  };

  const handleResolveAction = (idx: number) => {
    setActions((prev) =>
      prev.map((a, i) => (i === idx ? { ...a, done: true } : a))
    );
    announce("Ação marcada como resolvida.");
  };

  return (
    <div className="hero__demo" id="experimente">
      <div className="demo-head">
        <p className="demo-head__t" id="demoTitle">
          Experimente: faça um checklist agora
        </p>
        <div
          className="chips"
          id="segChips"
          role="group"
          aria-labelledby="demoTitle"
        >
          {DEMO_SEGMENTS.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              className="chip"
              aria-pressed={idx === segIndex}
              onClick={() =>
                resetSegment(
                  idx,
                  `Checklist de ${s.label.toLowerCase()} carregado.`
                )
              }
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* EXACT iPhone 14 Pro com Dynamic Island preservado 100% do original */}
      <div className="phone">
        <div className="phone__screen">
          <div className="statusbar" aria-hidden="true">
            <span className="statusbar__time">9:41</span>
            <span className="statusbar__island" />
            <span className="statusbar__icons">
              <svg viewBox="0 0 18 12">
                <rect x="0" y="8" width="3" height="4" rx="1" />
                <rect x="5" y="5.5" width="3" height="6.5" rx="1" />
                <rect x="10" y="3" width="3" height="9" rx="1" />
                <rect x="15" y="0" width="3" height="12" rx="1" />
              </svg>
              <svg viewBox="0 0 16 12">
                <path d="M8 11.5 5.6 9a3.4 3.4 0 0 1 4.8 0zM3.5 6.9a6.4 6.4 0 0 1 9 0l-1.4 1.4a4.4 4.4 0 0 0-6.2 0zM1.3 4.7a9.5 9.5 0 0 1 13.4 0l-1.4 1.4a7.5 7.5 0 0 0-10.6 0z" />
              </svg>
              <svg viewBox="0 0 27 12">
                <rect
                  x=".5"
                  y=".5"
                  width="22"
                  height="11"
                  rx="3"
                  fill="none"
                  stroke="currentColor"
                  opacity=".45"
                />
                <rect x="2" y="2" width="17" height="8" rx="1.8" />
                <rect
                  x="24"
                  y="4"
                  width="2"
                  height="4"
                  rx="1"
                  opacity=".45"
                />
              </svg>
            </span>
          </div>

          <div className="app-top">
            <span className="app-top__logo" aria-hidden="true">
              AF
            </span>
            <div>
              <b>AuditaFácil</b>
              <small>Simulação</small>
            </div>
          </div>

          <ol className="stepper" id="stepper" aria-label="Etapas do ciclo">
            {DEMO_STEPS.map((label, idx) => {
              const stepIdx = idx as 0 | 1 | 2;
              const isCurrent = stepIdx === stage;
              const isDone = stepIdx < stage;
              const canJump = stepIdx <= maxReachedStage && stepIdx !== stage;
              const text = `${isDone ? "✓ " : `${idx + 1}. `}${label}`;

              return (
                <li
                  key={label}
                  aria-current={isCurrent ? "step" : undefined}
                  className={isDone ? "is-done" : undefined}
                >
                  {canJump ? (
                    <button
                      type="button"
                      onClick={() => {
                        setStage(stepIdx);
                        if (screenRef.current) screenRef.current.scrollTop = 0;
                      }}
                    >
                      {text}
                    </button>
                  ) : (
                    text
                  )}
                </li>
              );
            })}
          </ol>

          <div className="screen" id="screen" ref={screenRef}>
            {stage === 0 && (
              <>
                <div>
                  <p className="s-title" tabIndex={-1}>
                    {seg.title}
                  </p>
                  <p className="s-sub">
                    {seg.unit}, {answeredCount} de {seg.items.length} itens
                  </p>
                </div>
                <span className="bar">
                  <i style={{ width: `${pctDone}%` }} />
                </span>
                <ul className="d-items">
                  {seg.items.map((it, i) => {
                    const a = answers[i];
                    return (
                      <li
                        key={it.t}
                        className={`d-item${a === false ? " is-bad" : ""}`}
                      >
                        <div className="d-item__t">
                          <span id={`it${i}`}>{it.t}</span>
                          {it.crit && <span className="d-crit">Crítico</span>}
                        </div>
                        <div
                          className="d-pair"
                          role="group"
                          aria-labelledby={`it${i}`}
                        >
                          <button
                            type="button"
                            className="ans ans--ok"
                            aria-pressed={a === true}
                            onClick={() => handleAnswer(i, true)}
                          >
                            Conforme
                          </button>
                          <button
                            type="button"
                            className="ans ans--bad"
                            aria-pressed={a === false}
                            onClick={() => handleAnswer(i, false)}
                          >
                            Não conforme
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
                <button
                  type="button"
                  className="pbtn"
                  id="dSave"
                  disabled={leftCount > 0}
                  onClick={handleSaveAudit}
                >
                  {leftCount > 0
                    ? `Responda mais ${leftCount} ${
                        leftCount > 1 ? "itens" : "item"
                      }`
                    : "Salvar auditoria"}
                </button>
              </>
            )}

            {stage === 1 && (
              <>
                <p className="s-title" tabIndex={-1}>
                  Auditoria salva
                </p>
                <div className="d-score">
                  <svg viewBox="0 0 120 70" aria-hidden="true">
                    <path d="M10 62 A50 50 0 0 1 110 62" className="gauge__bg" />
                    <path
                      d="M10 62 A50 50 0 0 1 110 62"
                      className="gauge__val"
                      style={{
                        stroke: scoreColor,
                        strokeDashoffset: 157 * (1 - scoreValue / 100),
                      }}
                    />
                  </svg>
                  <div>
                    <b>{scoreFormatted}%</b>
                    <small>
                      de conformidade, com GPS dentro do raio da loja
                    </small>
                  </div>
                </div>

                {critFailed.length > 0 ? (
                  <div className="d-wa">
                    <span className="d-wa__h">WhatsApp do gerente, agora</span>
                    {critFailed.map((x) => (
                      <div className="d-wa__b" key={x.it.t}>
                        <b>⚠️ Alerta crítico, {seg.unit}</b>
                        {x.it.t}: {x.it.bad}.
                        <br />
                        Auditor: você.
                        <span className="d-wa__img">Foto da evidência</span>
                      </div>
                    ))}
                  </div>
                ) : failedItems.length > 0 ? (
                  <div className="d-ok">
                    Nenhum item crítico falhou, então ninguém foi acionado
                    agora. As não conformidades entram no resumo das 8h.
                  </div>
                ) : (
                  <div className="d-ok">
                    Tudo conforme. A auditoria entra no resumo das 8h como
                    destaque da rede.
                  </div>
                )}

                {failedItems.length > 0 ? (
                  <button
                    type="button"
                    className="pbtn"
                    id="dNext"
                    onClick={handleCreatePlans}
                  >
                    Criar{" "}
                    {failedItems.length > 1
                      ? `${failedItems.length} planos de ação`
                      : "plano de ação"}
                  </button>
                ) : (
                  <div className="pbtn-stack">
                    <button
                      type="button"
                      className="pbtn"
                      onClick={() =>
                        onRequestDemoForSegment(seg.demoSelectValue, seg.label)
                      }
                    >
                      Quero isso na minha rede →
                    </button>
                    <button
                      type="button"
                      className="pbtn pbtn--subtle"
                      onClick={() => resetSegment(segIndex)}
                    >
                      Fazer outro checklist
                    </button>
                  </div>
                )}
              </>
            )}

            {stage === 2 && (
              <>
                <div>
                  <p className="s-title" tabIndex={-1}>
                    Plano de ação 5W2H
                  </p>
                  <p className="s-sub">
                    {seg.unit},{" "}
                    {pendingActions > 0
                      ? `${pendingActions} ${
                          pendingActions > 1 ? "pendentes" : "pendente"
                        }`
                      : "tudo resolvido"}
                  </p>
                </div>

                {actions.map((a, i) => (
                  <div
                    key={a.t}
                    className={`d-card${a.done ? " is-done" : ""}`}
                  >
                    <span className="d-status">
                      {a.done ? "✓ Resolvido" : "A fazer"}
                    </span>
                    <b>{a.t}</b>
                    <dl>
                      <dt>Quem</dt>
                      <dd>{a.who}</dd>
                      <dt>Prazo</dt>
                      <dd>{a.days}</dd>
                    </dl>
                    {!a.done && (
                      <button
                        type="button"
                        className="pbtn pbtn--ghost"
                        onClick={() => handleResolveAction(i)}
                      >
                        Marcar como resolvido
                      </button>
                    )}
                  </div>
                ))}

                {pendingActions === 0 && (
                  <div className="d-ok">
                    Ciclo completo: do checklist à correção, tudo registrado e
                    sem planilha.
                  </div>
                )}

                <div className="pbtn-stack">
                  <button
                    type="button"
                    className="pbtn"
                    onClick={() =>
                      onRequestDemoForSegment(seg.demoSelectValue, seg.label)
                    }
                  >
                    Quero isso na minha operação →
                  </button>
                  <button
                    type="button"
                    className="pbtn pbtn--subtle"
                    id="dRestart"
                    onClick={() => resetSegment(segIndex)}
                  >
                    {pendingActions > 0 ? "Recomeçar" : "Fazer outro checklist"}
                  </button>
                </div>
              </>
            )}
          </div>

          <div className="homebar" aria-hidden="true">
            <i />
          </div>
        </div>
      </div>

      <div className="demo-tools">
        <button
          className="demo-pill"
          type="button"
          id="btnExample"
          onClick={handleFillExample}
        >
          ⚡ Preencher um exemplo
        </button>
        <button
          className="link-btn"
          type="button"
          id="btnReset"
          onClick={() => resetSegment(segIndex, "Checklist reiniciado.")}
        >
          Recomeçar
        </button>
      </div>
      <p className="sr" id="demoStatus" role="status" aria-live="polite">
        {statusMessage}
      </p>
    </div>
  );
}
