"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Expand, Monitor, X } from "lucide-react";
import { PORTAL_SCREENS } from "@/data/auditafacil";
import { assetPath } from "@/lib/asset";

export function PortalShowcase() {
  const [activeId, setActiveId] = useState(PORTAL_SCREENS[0].id);
  const [zoomed, setZoomed] = useState(false);

  const active =
    PORTAL_SCREENS.find((s) => s.id === activeId) ?? PORTAL_SCREENS[0];

  return (
    <div className="mt-14">
      {/* Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
        {PORTAL_SCREENS.map((screen) => {
          const selected = screen.id === active.id;
          return (
            <button
              key={screen.id}
              type="button"
              onClick={() => setActiveId(screen.id)}
              className={`cursor-pointer rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] transition-all ${
                selected
                  ? "bg-blue-600 text-white shadow-[0_8px_28px_rgba(37,99,235,0.35)]"
                  : "border border-slate-300 bg-white text-slate-600 hover:border-blue-400 hover:text-blue-700"
              }`}
            >
              {screen.label}
            </button>
          );
        })}
      </div>

      {/* Browser Mockup Frame with Real Official Screenshots */}
      <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-950 shadow-[0_32px_90px_rgba(11,18,64,0.18)]">
        {/* Top macOS window bar */}
        <div className="flex items-center justify-between border-b border-slate-800 bg-[#0B1240] px-4 py-3 text-xs text-slate-300">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/85" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/85" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/85" />
          </div>
          <div className="hidden items-center gap-2 rounded-full bg-slate-900/70 px-4 py-1 text-[11px] text-blue-200 sm:flex">
            <Monitor className="h-3 w-3 text-blue-400" />
            <span>admin.auditafacil.ai · {active.label}</span>
          </div>
          <button
            type="button"
            onClick={() => setZoomed(true)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-blue-400/30 bg-blue-500/10 px-3 py-1 text-[11px] font-semibold text-blue-200 transition-colors hover:bg-blue-500/25"
          >
            <Expand className="h-3 w-3" />
            <span>Ampliar</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => setZoomed(true)}
          className="group relative block aspect-[16/10] w-full cursor-pointer overflow-hidden bg-slate-100 text-left"
        >
          <Image
            key={active.image}
            src={assetPath(active.image)}
            alt={active.title}
            fill
            sizes="(max-width: 1024px) 100vw, 1120px"
            className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.01]"
          />
        </button>

        {/* Caption bar */}
        <div className="flex flex-col justify-between gap-3 border-t border-slate-800 bg-[#070B24] px-6 py-4 text-white sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-bold text-white">{active.title}</p>
            <p className="mt-0.5 text-xs text-slate-300/80">
              {active.description}
            </p>
          </div>
          <span className="shrink-0 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3.5 py-1.5 text-[11px] font-bold text-emerald-300">
            {active.highlight}
          </span>
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {zoomed && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setZoomed(false)}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/92 p-4 backdrop-blur-md sm:p-8"
        >
          <button
            type="button"
            onClick={() => setZoomed(false)}
            aria-label="Fechar visualização"
            className="absolute right-5 top-5 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-slate-700 bg-slate-900 text-white hover:border-blue-400"
          >
            <X className="h-5 w-5" />
          </button>
          <div
            className="relative w-full max-w-6xl overflow-hidden rounded-2xl border border-slate-700 bg-white shadow-2xl"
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
