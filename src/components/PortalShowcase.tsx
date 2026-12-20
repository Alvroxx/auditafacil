"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Expand, X } from "lucide-react";
import { PORTAL_SCREENS } from "@/data/auditafacil";
import { assetPath } from "@/lib/asset";

export function PortalShowcase() {
  const [activeId, setActiveId] = useState(PORTAL_SCREENS[0].id);
  const [zoomed, setZoomed] = useState(false);

  const active =
    PORTAL_SCREENS.find((s) => s.id === activeId) ?? PORTAL_SCREENS[0];

  return (
    <div className="mt-16">
      {/* Clean Pill Switcher */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {PORTAL_SCREENS.map((screen) => {
          const selected = screen.id === active.id;
          return (
            <button
              key={screen.id}
              type="button"
              onClick={() => setActiveId(screen.id)}
              className={`cursor-pointer rounded-full px-5 py-2.5 text-xs font-bold transition-all ${
                selected
                  ? "bg-[#0B1240] text-white shadow-sm"
                  : "border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-[#0B1240]"
              }`}
            >
              {screen.label}
            </button>
          );
        })}
      </div>

      {/* Crisp Light Frame with Real Official Product Screenshot */}
      <div className="mx-auto mt-8 max-w-5xl overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-card-lg">
        <div className="flex items-center justify-between border-b border-slate-200 bg-[#F6F7F9] px-4 py-2.5 text-xs">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
          </div>
          <span className="hidden rounded-md border border-slate-200 bg-white px-3 py-0.5 text-[11px] font-medium text-slate-500 sm:inline-block">
            admin.auditafacil.ai — {active.label}
          </span>
          <button
            type="button"
            onClick={() => setZoomed(true)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-[#0B1240] transition-colors hover:border-[#1530E8] hover:text-[#1530E8]"
          >
            <Expand className="h-3 w-3" />
            <span>Ampliar tela</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => setZoomed(true)}
          className="group relative block aspect-[16/10] w-full cursor-pointer overflow-hidden bg-slate-50 text-left"
        >
          <Image
            key={active.image}
            src={assetPath(active.image)}
            alt={active.title}
            fill
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.008]"
          />
        </button>

        <div className="flex flex-col justify-between gap-3 border-t border-slate-200 bg-[#F6F7F9] px-6 py-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-bold text-[#0B1240]">{active.title}</p>
            <p className="mt-0.5 text-xs text-slate-600">{active.description}</p>
          </div>
          <span className="shrink-0 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-800">
            {active.highlight}
          </span>
        </div>
      </div>

      <p className="mt-3 text-center text-xs text-slate-500">
        O portal de gestão real do AuditaFácil.AI, com dados de exemplo.
      </p>

      {/* Lightbox */}
      {zoomed && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setZoomed(false)}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#0B1240]/85 p-4 backdrop-blur-sm sm:p-8"
        >
          <button
            type="button"
            onClick={() => setZoomed(false)}
            aria-label="Fechar visualização"
            className="absolute right-5 top-5 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white text-[#0B1240] shadow-lg hover:bg-slate-100"
          >
            <X className="h-5 w-5" />
          </button>
          <div
            className="relative w-full max-w-6xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] w-full">
              <Image
                src={assetPath(active.image)}
                alt={active.title}
                fill
                sizes="95vw"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
