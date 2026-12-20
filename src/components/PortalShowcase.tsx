"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { PORTAL_TABS, buildWhatsAppUrl } from "@/data/auditafacil";
import { assetPath } from "@/lib/asset";

export function PortalShowcase() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start end", "center center"],
  });

  // Dramatic Apple-keynote 3D perspective unfold linked smoothly to scroll
  const rawRotateX = useTransform(scrollYProgress, [0, 1], [19, 0]);
  const rawScale = useTransform(scrollYProgress, [0, 1], [0.89, 1]);
  const rawY = useTransform(scrollYProgress, [0, 1], [44, 0]);
  const imacRotateX = useSpring(rawRotateX, { stiffness: 140, damping: 24 });
  const imacScale = useSpring(rawScale, { stiffness: 140, damping: 24 });
  const imacY = useSpring(rawY, { stiffness: 140, damping: 24 });

  const activeTab = PORTAL_TABS[activeIdx];

  useEffect(() => {
    if (!zoomOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoomOpen(false);
      if (e.key === "ArrowRight") {
        setActiveIdx((prev) => (prev + 1) % PORTAL_TABS.length);
      }
      if (e.key === "ArrowLeft") {
        setActiveIdx(
          (prev) => (prev - 1 + PORTAL_TABS.length) % PORTAL_TABS.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoomOpen]);

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    let next: number | null = null;
    if (e.key === "ArrowRight") next = (idx + 1) % PORTAL_TABS.length;
    else if (e.key === "ArrowLeft")
      next = (idx - 1 + PORTAL_TABS.length) % PORTAL_TABS.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = PORTAL_TABS.length - 1;
    if (next === null) return;
    e.preventDefault();
    setActiveIdx(next);
    const el = document.getElementById(PORTAL_TABS[next].tabId);
    el?.focus();
  };

  return (
    <>
      <div className="showcase" ref={stageRef}>
        <div className="showcase__frame">
          <span className="showcase__corner showcase__corner--tl" aria-hidden="true">+</span>
          <span className="showcase__corner showcase__corner--tr" aria-hidden="true">+</span>
          <span className="showcase__corner showcase__corner--bl" aria-hidden="true">+</span>
          <span className="showcase__corner showcase__corner--br" aria-hidden="true">+</span>
          <div
            className="tabs showcase__tabs"
            role="tablist"
            aria-label="Telas do portal"
          >
            {PORTAL_TABS.map((tab, idx) => {
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  id={tab.tabId}
                  aria-controls={tab.panelId}
                  aria-selected={isSelected}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setActiveIdx(idx)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="portal-tab-pill"
                      className="tab-pill-bg"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    />
                  )}
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="imac-stage">
            <motion.figure
              className="imac"
              style={{
                rotateX: imacRotateX,
                scale: imacScale,
                y: imacY,
              }}
            >
              <div className="imac__display">
                <div
                  className="imac__glass"
                  onClick={() => setZoomOpen(true)}
                  role="button"
                  tabIndex={0}
                  aria-label={`Ampliar tela ${activeTab.label} do portal`}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setZoomOpen(true);
                    }
                  }}
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeTab.id}
                      role="tabpanel"
                      id={activeTab.panelId}
                      aria-labelledby={activeTab.tabId}
                      initial={{ opacity: 0, scale: 1.02 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.985 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={assetPath(activeTab.image)}
                        alt={activeTab.alt}
                        width={1440}
                        height={900}
                        loading="lazy"
                        decoding="async"
                      />
                    </motion.div>
                  </AnimatePresence>

                  <motion.button
                    type="button"
                    className="imac__zoom-pill"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={(e) => {
                      e.stopPropagation();
                      setZoomOpen(true);
                    }}
                  >
                    ⤢ Ampliar tela
                  </motion.button>
                </div>
                <div className="imac__chin" aria-hidden="true" />
              </div>
              <div className="imac__stand" aria-hidden="true" />
              <div className="imac__foot" aria-hidden="true" />
              <figcaption>
                <b>{activeTab.captionTitle}</b> {activeTab.captionText}
              </figcaption>
            </motion.figure>
          </div>
        </div>

        {/* Barra mid-funnel discreta para converter quem acabou de ver o portal */}
        <motion.div
          className="mid-cta"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mid-cta__txt">
            <b>Quer ver esse painel com os checklists do seu segmento?</b>
            <span>
              Mostramos ao vivo como fica o dia a dia da sua rede em 20 minutos.
            </span>
          </div>
          <div className="mid-cta__actions">
            <a className="btn btn--blue btn--sm" href="#demo">
              Agendar demonstração grátis
            </a>
            <a
              className="hero__wa"
              href={buildWhatsAppUrl(
                "Olá! Vi as telas do portal do AuditaFácil no site e quero ver uma demonstração para o meu segmento."
              )}
              target="_blank"
              rel="noopener noreferrer"
            >
              ou falar no WhatsApp
            </a>
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {zoomOpen && (
          <motion.div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={`Visualização ampliada: ${activeTab.label}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setZoomOpen(false)}
          >
            <motion.div
              className="lightbox__inner"
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="lightbox__head">
                <div
                  className="lightbox__tabs"
                  role="tablist"
                  aria-label="Alternar tela ampliada"
                >
                  {PORTAL_TABS.map((tab, idx) => (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={idx === activeIdx}
                      onClick={() => setActiveIdx(idx)}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  className="lightbox__close"
                  aria-label="Fechar visualização ampliada"
                  onClick={() => setZoomOpen(false)}
                >
                  ×
                </button>
              </div>
              <div className="lightbox__img-wrap">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={assetPath(activeTab.image)}
                  alt={activeTab.alt}
                  width={1440}
                  height={900}
                />
              </div>
              <div className="lightbox__foot">
                <span>
                  <b style={{ color: "var(--ink)" }}>
                    {activeTab.captionTitle}
                  </b>{" "}
                  {activeTab.captionText}
                </span>
                <a
                  className="btn btn--blue btn--sm"
                  href="#demo"
                  onClick={() => setZoomOpen(false)}
                >
                  Ver na minha operação
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
