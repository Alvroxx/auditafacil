"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { PRICING_TIERS, buildWhatsAppUrl } from "@/data/auditafacil";

interface RoiPlanosSectionProps {
  onSelectUnitsRange: (unitsRange: string, label: string) => void;
}

function unitsToSelectRange(units: number): { value: string; label: string } {
  if (units <= 1) return { value: "1", label: "1 unidade" };
  if (units <= 5) return { value: "2-5", label: `${units} unidades (2 a 5)` };
  if (units <= 10)
    return { value: "6-10", label: `${units} unidades (6 a 10)` };
  if (units <= 50)
    return { value: "11-50", label: `${units} unidades (11 a 50)` };
  return { value: "50+", label: "Mais de 50 unidades" };
}

export function RoiPlanosSection({
  onSelectUnitsRange,
}: RoiPlanosSectionProps) {
  const [stores, setStores] = useState(6);
  const [checklistsPerDay, setChecklistsPerDay] = useState(2);

  const monthlyAudits = stores * checklistsPerDay * 30;
  const hoursSavedMonth = Math.round((monthlyAudits * 15) / 60);

  const recommendedTier =
    PRICING_TIERS.find(
      (t) => stores >= t.minUnits && stores <= t.maxUnits
    ) ?? PRICING_TIERS[2];

  const handleRoiCta = () => {
    const mapped = unitsToSelectRange(stores);
    onSelectUnitsRange(mapped.value, mapped.label);
  };

  return (
    <section className="sec" id="planos">
      <div className="wrap">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="sec__eyebrow">07 · Planos e Escala</span>
          <h2 className="sec__title">
            Todos os recursos, em qualquer tamanho de rede
          </h2>
          <p className="sec__lead">
            Você contrata pelo número de lojas. Recursos e usuários são os
            mesmos em todas as faixas, sem módulo cobrado à parte. Planos
            mensal, semestral ou anual.
          </p>
        </motion.div>

        {/* Simulador bicolor (Controles em branco sobre Azul Gelo + Leitura executiva em Midnight Navy) */}
        <motion.div
          className="roi-box"
          aria-label="Simulador de escala operacional"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <div className="roi-box__head">
            <h3>Simule o ganho na sua operação</h3>
            <span>
              Ajuste o porte da sua rede para ver o volume padronizado por mês
            </span>
          </div>
          <div className="roi-box__grid">
            <div className="roi-controls">
              <div>
                <div className="roi-field__top">
                  <label htmlFor="roiStores">Quantas lojas você opera?</label>
                  <output htmlFor="roiStores">
                    {stores} {stores === 1 ? "loja" : "lojas"}
                  </output>
                </div>
                <input
                  id="roiStores"
                  className="roi-slider"
                  type="range"
                  min={1}
                  max={40}
                  value={stores}
                  onChange={(e) => setStores(Number(e.target.value))}
                />
              </div>

              <div>
                <div className="roi-field__top">
                  <label htmlFor="roiChecks">Checklists por loja / dia</label>
                  <output htmlFor="roiChecks">
                    {checklistsPerDay} por dia
                  </output>
                </div>
                <input
                  id="roiChecks"
                  className="roi-slider"
                  type="range"
                  min={1}
                  max={6}
                  value={checklistsPerDay}
                  onChange={(e) => setChecklistsPerDay(Number(e.target.value))}
                />
              </div>
            </div>

            <div className="roi-panel-dark">
              <div className="roi-results">
                <div className="roi-stat">
                  <small>Auditorias / mês</small>
                  <motion.b
                    key={monthlyAudits}
                    initial={{ opacity: 0.6, y: -3 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.16 }}
                  >
                    {monthlyAudits.toLocaleString("pt-BR")}
                  </motion.b>
                  <span>com foto, GPS e histórico imutável</span>
                </div>
                <div className="roi-stat">
                  <small>Horas poupadas / mês</small>
                  <motion.b
                    key={hoursSavedMonth}
                    initial={{ opacity: 0.6, y: -3 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.16 }}
                  >
                    ~{hoursSavedMonth.toLocaleString("pt-BR")} h
                  </motion.b>
                  <span>sem consolidar planilhas nem cobrar em grupos</span>
                </div>
              </div>
              <div className="roi-foot">
                <p className="roi-foot__rec">
                  Faixa indicada: <b>{recommendedTier.title}</b> · usuários
                  ilimitados
                </p>
                <motion.button
                  type="button"
                  className="btn btn--white btn--sm"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={handleRoiCta}
                >
                  Proposta para {stores} {stores === 1 ? "loja" : "lojas"} →
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Três faixas originais conectadas ao slider e ao formulário */}
        <div className="tiers">
          {PRICING_TIERS.map((tier, idx) => {
            const isRecommended = tier.id === recommendedTier.id;
            return (
              <motion.article
                key={tier.id}
                layout
                className={`tier${isRecommended ? " tier--active" : ""}`}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.42, delay: idx * 0.08 }}
              >
                <div className="tier__top">
                  <h3>{tier.title}</h3>
                  {isRecommended && (
                    <motion.span
                      layoutId="tier-badge"
                      className="tier__badge"
                      transition={{
                        type: "spring",
                        stiffness: 350,
                        damping: 26,
                      }}
                    >
                      Para o seu porte
                    </motion.span>
                  )}
                </div>
                <p>{tier.description}</p>
                <div className="tier__foot">
                  <p className="tier__price">Sob consulta</p>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.97 }}
                    className={`btn tier__cta ${
                      isRecommended ? "btn--blue" : "btn--line"
                    }`}
                    onClick={() =>
                      onSelectUnitsRange(tier.unitsRangeValue, tier.title)
                    }
                  >
                    {tier.ctaLabel} →
                  </motion.button>
                </div>
              </motion.article>
            );
          })}
        </div>

        <motion.div
          className="matrix"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
        >
          <h3 className="matrix__title">Incluído em todas as faixas</h3>
          <div className="matrix__cols">
            <div>
              <h4>Auditoria em campo</h4>
              <ul>
                <li>Checklists com 8 tipos de resposta</li>
                <li>Recorrentes ou esporádicos, sob demanda</li>
                <li>“Não se aplica” com justificativa obrigatória</li>
                <li>Fotos de evidência e GPS da loja</li>
                <li>Funciona sem internet</li>
              </ul>
            </div>
            <div>
              <h4>Gestão da rede</h4>
              <ul>
                <li>Tarefas delegadas à loja ou ao setor</li>
                <li>Lembretes antes do prazo e alerta de atraso</li>
                <li>Painel, ranking e filtros por loja</li>
                <li>Exportação em PDF, Excel e CSV</li>
                <li>Histórico imutável</li>
              </ul>
            </div>
            <div>
              <h4>Ação e comunicação</h4>
              <ul>
                <li>Alertas críticos e resumo diário no WhatsApp</li>
                <li>Plano de ação 5W2H e Kanban, com SLA</li>
                <li>Usuários ilimitados, por convite</li>
                <li>Cadastro de loja pelo CEP e CNPJ</li>
                <li>Audy, o copiloto de IA, para tirar dúvidas</li>
                <li className="soon">
                  Análise dos resultados pelo Audy{" "}
                  <em className="tag-soon">Em breve</em>
                </li>
              </ul>
            </div>
          </div>
          <div className="matrix__cta">
            <p>
              Diga quantas lojas você tem e receba a proposta para a sua
              operação.
            </p>
            <a className="btn btn--blue" href="#demo">
              Solicitar demonstração
            </a>
          </div>
        </motion.div>

        <aside className="resell" aria-labelledby="resellT">
          <div>
            <h3 id="resellT">Quer ser uma revenda do AuditaFácil?</h3>
            <p>
              Se você atende varejo, restaurantes ou franquias, leve o
              AuditaFácil para a sua carteira de clientes.
            </p>
          </div>
          <a
            className="btn btn--line"
            href={buildWhatsAppUrl(
              "Olá! Vi o site do AuditaFácil.AI e tenho interesse em ser uma revenda."
            )}
            target="_blank"
            rel="noopener noreferrer"
          >
            Quero revender
          </a>
        </aside>
      </div>
    </section>
  );
}
