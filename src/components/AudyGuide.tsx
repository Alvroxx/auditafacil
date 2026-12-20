"use client";

import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { assetPath } from "@/lib/asset";

interface AudyGuideProps {
  activeSection: string;
  chatOpen: boolean;
  onOpenChat: () => void;
}

interface NarrationScript {
  text: string;
  lean: number;
}

const SECTION_NARRATION: Record<string, NarrationScript> = {
  topo: {
    text: "Oi! Eu sou o Audy. O AuditaFácil mostra em tempo real como está cada uma das suas lojas — mesmo quando você não pode estar lá.",
    lean: 4,
  },
  problema: {
    text: "Aqui mostramos o que faz redes perderem controle: papel que some, fotos perdidas em grupos de WhatsApp e auditoria feita de longe.",
    lean: -3,
  },
  "como-funciona": {
    text: "Tudo roda em 3 passos simples: você cadastra as lojas, a equipe audita no celular com foto e GPS, e você acompanha a saúde da rede nesse painel.",
    lean: 5,
  },
  recursos: {
    text: "Esses são os recursos do dia a dia: alertas críticos no WhatsApp do gerente, app que funciona sem internet, GPS anti-fraude e Kanban 5W2H.",
    lean: 3,
  },
  audy: {
    text: "Esse aqui sou eu! Além de explicar a plataforma, eu tiro dúvidas da sua equipe e ajudo a montar checklists prontos para o seu segmento.",
    lean: -5,
  },
  "para-quem": {
    text: "Serve tanto para quem tem 1 restaurante quanto para redes com dezenas de lojas. Cada perfil — dono, gerente e campo — vê exatamente o que precisa.",
    lean: 4,
  },
  seguranca: {
    text: "Três pilares que não se negociam: dados totalmente isolados por empresa, prova de presença por GPS e histórico imutável para fiscalizações.",
    lean: -3,
  },
  planos: {
    text: "Todos os planos já vêm com usuários ilimitados e todos os recursos. Você contrata só pelo número de lojas — pode simular o seu porte ao lado.",
    lean: 5,
  },
  faq: {
    text: "Aqui respondemos direto ao ponto: plano mensal sem fidelidade, câmera leve para celulares simples e exportação completa dos seus dados.",
    lean: -3,
  },
  demo: {
    text: "Quer ver funcionando na prática? Deixe seu contato aqui — o CNPJ é opcional — e nosso time mostra o app com checklists do seu ramo.",
    lean: 5,
  },
};

export function AudyGuide({
  activeSection,
  chatOpen,
  onOpenChat,
}: AudyGuideProps) {
  const [speechHidden, setSpeechHidden] = useState(false);
  const [typedText, setTypedText] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const script =
    SECTION_NARRATION[activeSection] ?? SECTION_NARRATION.topo;

  // Smooth scroll-linked vertical float along the left margin
  const { scrollYProgress } = useScroll();
  const rawDrift = useTransform(scrollYProgress, [0, 0.5, 1], [0, -34, -10]);
  const smoothY = useSpring(rawDrift, { stiffness: 120, damping: 24 });

  // Natural typewriter effect whenever the user scrolls to a new section
  useEffect(() => {
    const full = script.text;
    setTypedText("");
    setIsTyping(true);
    let idx = 0;

    const timer = window.setInterval(() => {
      idx += 2; // smooth 2-char cadence (~65 chars/sec) so it's snappy & pleasant to read
      if (idx >= full.length) {
        setTypedText(full);
        setIsTyping(false);
        window.clearInterval(timer);
      } else {
        setTypedText(full.slice(0, idx));
      }
    }, 24);

    return () => window.clearInterval(timer);
  }, [script.text]);

  if (chatOpen) return null;

  return (
    <motion.aside
      className="audy-narrator"
      style={{ y: smoothY }}
      aria-label="Audy explicando a página"
    >
      {/* Balão de fala orgânico acima/ao lado do robô — sem cara de notificação */}
      <AnimatePresence>
        {!speechHidden && (
          <motion.div
            className="audy-speech"
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.95 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            <button
              type="button"
              className="audy-speech__hide"
              aria-label="Ocultar fala do Audy"
              title="Ocultar fala"
              onClick={() => setSpeechHidden(true)}
            >
              —
            </button>
            <p className="audy-speech__line" aria-live="polite">
              {typedText}
              {isTyping && (
                <span className="audy-speech__cursor" aria-hidden="true" />
              )}
            </p>
            <span className="audy-speech__tail" aria-hidden="true" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Robô 3D Audy solto no canto lateral, flutuando e acompanhando o movimento */}
      <motion.button
        type="button"
        className="audy-narrator__bot"
        aria-label={
          speechHidden
            ? "Mostrar explicação do Audy"
            : "Conversar com o Audy"
        }
        onClick={() => {
          if (speechHidden) {
            setSpeechHidden(false);
          } else {
            onOpenChat();
          }
        }}
        animate={{
          y: [0, -8, 0],
          rotate: [script.lean - 2.5, script.lean + 2.5, script.lean - 2.5],
        }}
        transition={{
          y: { duration: 3.4, repeat: Infinity, ease: "easeInOut" },
          rotate: { duration: 4.6, repeat: Infinity, ease: "easeInOut" },
        }}
        whileHover={{ scale: 1.09, rotate: 0 }}
        whileTap={{ scale: 0.95 }}
      >
        <span className="audy-narrator__shadow" aria-hidden="true" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={assetPath("/assets/audy.webp")}
          alt="Audy, mascote do AuditaFácil.AI"
          className="audy-narrator__img"
          width={86}
          height={86}
        />
      </motion.button>
    </motion.aside>
  );
}
