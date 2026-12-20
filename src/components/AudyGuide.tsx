"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { assetPath } from "@/lib/asset";
import type { DemoTelemetryEvent } from "./HeroPhoneDemo";

interface AudyGuideProps {
  activeSection: string;
  demoEvent: DemoTelemetryEvent | null;
  chatOpen: boolean;
  onOpenChat: () => void;
  onTriggerPhoneExample: () => void;
}

interface GuideCue {
  tag: string;
  pointer: string;
  text: string;
  actionLabel?: string;
  actionType?: "example" | "chat" | "demo";
  tilt: number;
}

const SECTION_CUES: Record<string, GuideCue> = {
  topo: {
    tag: "Audy · Guia",
    pointer: "↗",
    text: "Oi! Testa o iPhone ali em cima — clique em “Preencher um exemplo” para ver o alerta ao vivo.",
    actionLabel: "⚡ Testar no iPhone agora",
    actionType: "example",
    tilt: 6,
  },
  problema: {
    tag: "Chega de gaveta",
    pointer: "↑",
    text: "Sem papel sumindo e sem foto perdida no grupo: cada evidência fica amarrada ao GPS da loja.",
    tilt: -4,
  },
  "como-funciona": {
    tag: "Portal ao vivo",
    pointer: "↗",
    text: "Dica: clique nas abas ou direto na tela do iMac para ampliar o painel em tela cheia!",
    tilt: 5,
  },
  recursos: {
    tag: "Teste os cards",
    pointer: "↗",
    text: "Experimente clicar em um cartão do Kanban ou no botão de sinal Offline ali em cima!",
    tilt: 4,
  },
  audy: {
    tag: "Esse sou eu!",
    pointer: "✦",
    text: "Posso tirar qualquer dúvida ou montar um modelo de checklist pro seu ramo agora mesmo.",
    actionLabel: "Conversar comigo →",
    actionType: "chat",
    tilt: -5,
  },
  "para-quem": {
    tag: "Cada perfil",
    pointer: "↗",
    text: "Alterne entre Dono, Gerente e Equipe de campo para ver o ganho de cada um.",
    tilt: 4,
  },
  seguranca: {
    tag: "Histórico imutável",
    pointer: "✓",
    text: "Auditoria fechada vira documento somente leitura — pronto para Vigilância Sanitária e ISO.",
    tilt: -3,
  },
  planos: {
    tag: "Simulador",
    pointer: "↗",
    text: "Arraste o slider de lojas para ver quantas horas de gestão você poupa por mês!",
    actionLabel: "Pedir proposta →",
    actionType: "demo",
    tilt: 5,
  },
  faq: {
    tag: "Ficou dúvida?",
    pointer: "✦",
    text: "Se quiser, me pergunte direto no chat — respondo na hora com base na documentação oficial.",
    actionLabel: "Perguntar ao Audy →",
    actionType: "chat",
    tilt: -4,
  },
  demo: {
    tag: "Sem burocracia",
    pointer: "→",
    text: "CNPJ é opcional! Preencha em 20 segundos e nosso time responde em até 1 dia útil.",
    tilt: 6,
  },
};

export function AudyGuide({
  activeSection,
  demoEvent,
  chatOpen,
  onOpenChat,
  onTriggerPhoneExample,
}: AudyGuideProps) {
  const [bubbleDismissed, setBubbleDismissed] = useState(false);
  const [reactionCue, setReactionCue] = useState<GuideCue | null>(null);
  const [excitedPulse, setExcitedPulse] = useState(0);

  // Clear iPhone reaction immediately if user scrolls away to another section
  useEffect(() => {
    if (activeSection !== "topo") {
      setReactionCue(null);
    }
  }, [activeSection]);

  // React immediately when user interacts with the Hero iPhone 14 Pro!
  useEffect(() => {
    if (!demoEvent) return;
    setBubbleDismissed(false);
    setExcitedPulse((p) => p + 1);

    if (demoEvent.type === "example_filled") {
      setReactionCue({
        tag: "Boa! Agora salve",
        pointer: "↗",
        text: `Checklist de ${demoEvent.segmentLabel} preenchido! Clique em “Salvar auditoria” no iPhone.`,
        tilt: 8,
      });
    } else if (demoEvent.type === "alert_sent") {
      setReactionCue({
        tag: "Alerta disparado!",
        pointer: "⚡",
        text:
          demoEvent.criticalCount > 0
            ? "Olha a Ilha Dinâmica! O gerente recebeu a foto no WhatsApp na hora."
            : "Tudo salvo com GPS validado dentro do raio da loja!",
        tilt: -7,
      });
    } else if (demoEvent.type === "cycle_completed") {
      setReactionCue({
        tag: "Ciclo completo!",
        pointer: "✓",
        text: `Do checklist à correção em ${demoEvent.segmentLabel}, zero planilha. Quer ver na sua rede?`,
        actionLabel: "Agendar demonstração →",
        actionType: "demo",
        tilt: 7,
      });
    }

    const timer = window.setTimeout(() => setReactionCue(null), 6500);
    return () => window.clearTimeout(timer);
  }, [demoEvent]);

  if (chatOpen) return null;

  const cue =
    reactionCue ?? SECTION_CUES[activeSection] ?? SECTION_CUES.topo;

  const handleCueAction = () => {
    if (cue.actionType === "example") {
      onTriggerPhoneExample();
      document
        .getElementById("experimente")
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
    } else if (cue.actionType === "chat") {
      onOpenChat();
    } else if (cue.actionType === "demo") {
      document.getElementById("demo")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <aside className="audy-guide" aria-label="Guia interativo Audy">
      <motion.button
        type="button"
        className="audy-guide__bot"
        aria-label="Abrir conversa com o Audy"
        onClick={onOpenChat}
        key={excitedPulse}
        initial={excitedPulse > 0 ? { scale: 0.9, rotate: -10 } : false}
        animate={{
          y: [0, -7, 0],
          rotate: [cue.tilt - 2, cue.tilt + 3, cue.tilt - 2],
          scale: excitedPulse > 0 ? [1.14, 1] : 1,
        }}
        transition={{
          y: { duration: 3.1, repeat: Infinity, ease: "easeInOut" },
          rotate: { duration: 4.2, repeat: Infinity, ease: "easeInOut" },
          scale: { type: "spring", stiffness: 320, damping: 16 },
        }}
        whileHover={{ scale: 1.1, rotate: 0 }}
        whileTap={{ scale: 0.94 }}
      >
        <span className="audy-guide__halo" aria-hidden="true" />
        <span className="audy-guide__ring" aria-hidden="true" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={assetPath("/assets/audy.webp")}
          alt="Audy, mascote do AuditaFácil.AI"
          className="audy-guide__img"
          width={68}
          height={68}
        />
        <span className="audy-guide__status" aria-hidden="true" />
      </motion.button>

      <AnimatePresence mode="wait">
        {!bubbleDismissed && (
          <motion.div
            key={`${cue.tag}-${cue.text}`}
            className="audy-guide__bubble"
            initial={{ opacity: 0, y: 10, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.94 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
          >
            <div className="audy-guide__head">
              <span className="audy-guide__tag">
                <motion.span
                  aria-hidden="true"
                  animate={{ x: [0, 3, 0], y: [0, -2, 0] }}
                  transition={{
                    duration: 1.4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  {cue.pointer}
                </motion.span>
                {cue.tag}
              </span>
              <button
                type="button"
                className="audy-guide__close"
                aria-label="Minimizar dica do Audy"
                onClick={() => setBubbleDismissed(true)}
              >
                ×
              </button>
            </div>
            <p className="audy-guide__text">{cue.text}</p>
            {cue.actionLabel && (
              <button
                type="button"
                className="audy-guide__cta"
                onClick={handleCueAction}
              >
                {cue.actionLabel}
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </aside>
  );
}
