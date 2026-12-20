"use client";

import { useEffect, useState } from "react";
import { PORTAL_TABS, buildWhatsAppUrl } from "@/data/auditafacil";
import { assetPath } from "@/lib/asset";

export function PortalShowcase() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);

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
      <div className="showcase">
        <div
          className="tabs showcase__tabs"
          role="tablist"
          aria-label="Telas do portal"
        >
          {PORTAL_TABS.map((tab, idx) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={tab.tabId}
              aria-controls={tab.panelId}
              aria-selected={idx === activeIdx}
              tabIndex={idx === activeIdx ? 0 : -1}
              onClick={() => setActiveIdx(idx)}
              onKeyDown={(e) => handleTabKeyDown(e, idx)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <figure className="imac">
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
              {PORTAL_TABS.map((tab, idx) => (
                <div
                  key={tab.id}
                  role="tabpanel"
                  id={tab.panelId}
                  aria-labelledby={tab.tabId}
                  hidden={idx !== activeIdx}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={assetPath(tab.image)}
                    alt={tab.alt}
                    width={1440}
                    height={900}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              ))}
              <button
                type="button"
                className="imac__zoom-pill"
                onClick={(e) => {
                  e.stopPropagation();
                  setZoomOpen(true);
                }}
              >
                ⤢ Ampliar tela
              </button>
            </div>
            <div className="imac__chin" aria-hidden="true" />
          </div>
          <div className="imac__stand" aria-hidden="true" />
          <div className="imac__foot" aria-hidden="true" />
          <figcaption>
            <b>{activeTab.captionTitle}</b> {activeTab.captionText}
          </figcaption>
        </figure>

        {/* Barra mid-funnel discreta para converter quem acabou de ver o portal */}
        <div className="mid-cta">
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
        </div>
      </div>

      {zoomOpen && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Visualização ampliada: ${activeTab.label}`}
          onClick={() => setZoomOpen(false)}
        >
          <div
            className="lightbox__inner"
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
                <b style={{ color: "var(--ink)" }}>{activeTab.captionTitle}</b>{" "}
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
          </div>
        </div>
      )}
    </>
  );
}
