"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AUDY_SUGGESTIONS,
  answerAudyQuestion,
  type AudyAnswer,
} from "@/data/auditafacil";

interface ChatMessage {
  id: string;
  role: "bot" | "user";
  text?: string;
  answer?: AudyAnswer;
  feedback?: "up" | "down";
}

interface AudyWidgetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const MAX_LEN = 1000;

function renderBold(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={idx}>{part.slice(2, -2)}</strong>;
    }
    return <span key={idx}>{part}</span>;
  });
}

export function AudyWidget({ open, onOpenChange }: AudyWidgetProps) {
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: "welcome",
      role: "bot",
      text: "Oi! Eu sou o **Audy**, o copiloto do AuditaFácil.AI. Posso tirar dúvidas sobre funcionalidades, GPS, modo offline, planos ou sugerir um checklist para o seu segmento. Como posso ajudar?",
    },
  ]);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);

  const messagesRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (open) {
      window.setTimeout(() => inputRef.current?.focus(), 120);
    }
  }, [open]);

  useEffect(() => {
    if (messagesRef.current) {
      messagesRef.current.scrollTop = messagesRef.current.scrollHeight;
    }
  }, [messages, typing, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onOpenChange(false);
        launcherRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onOpenChange]);

  const sendQuestion = (raw: string) => {
    const question = raw.trim();
    if (!question || question.length > MAX_LEN || typing) return;

    setShowSuggestions(false);
    setInput("");
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, role: "user", text: question },
    ]);
    setTyping(true);

    window.setTimeout(() => {
      const answer = answerAudyQuestion(question);
      setMessages((prev) => [
        ...prev,
        { id: `b-${Date.now()}`, role: "bot", answer },
      ]);
      setTyping(false);
    }, 360);
  };

  const setFeedback = (id: string, rating: "up" | "down") => {
    setMessages((prev) =>
      prev.map((m) => (m.id === id ? { ...m, feedback: rating } : m))
    );
  };

  const overLimit = input.length > MAX_LEN;

  return (
    <>
      <motion.button
        ref={launcherRef}
        type="button"
        className="assistant-launcher"
        hidden={open}
        aria-expanded={open}
        aria-controls="assistantPanel"
        whileHover={{ scale: 1.04, y: -2 }}
        whileTap={{ scale: 0.96 }}
        onClick={() => onOpenChange(true)}
      >
        <span className="assistant-launcher__spark" aria-hidden="true">
          ✦
        </span>
        <span>Fale com o Audy</span>
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.section
            id="assistantPanel"
            className="assistant-panel"
            role="dialog"
            aria-labelledby="assistantTitle"
            initial={{ opacity: 0, y: 20, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
          >
            <header className="assistant-panel__header">
              <div>
                <div className="assistant-panel__title" id="assistantTitle">
                  Audy, o copiloto do AuditaFácil.AI
                </div>
                <div className="assistant-panel__subtitle">
                  Respostas com base na documentação oficial
                </div>
              </div>
              <button
                type="button"
                className="assistant-panel__close"
                aria-label="Fechar assistente"
                onClick={() => {
                  onOpenChange(false);
                  launcherRef.current?.focus();
                }}
              >
                ×
              </button>
            </header>

            <div
              className="assistant-messages"
              role="log"
              aria-live="polite"
              ref={messagesRef}
            >
              {messages.map((msg) => {
                if (msg.role === "user") {
                  return (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, y: 6, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      className="assistant-msg assistant-msg--user"
                    >
                      {msg.text}
                    </motion.div>
                  );
                }

                if (msg.text) {
                  return (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="assistant-msg assistant-msg--bot"
                    >
                      <p>{renderBold(msg.text)}</p>
                    </motion.div>
                  );
                }

                const ans = msg.answer;
                if (!ans) return null;

                return (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    className="assistant-msg assistant-msg--bot"
                  >
                    {ans.paragraphs.map((p, idx) => (
                      <p key={idx}>{renderBold(p)}</p>
                    ))}
                    {ans.bullets && (
                      <ul>
                        {ans.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    )}
                    <div className="assistant-msg__sources">
                      Fonte: {ans.source}
                    </div>
                    {ans.action && (
                      <div className="assistant-msg__actions">
                        {ans.action.type === "whatsapp" ? (
                          <a
                            className="btn btn--whatsapp"
                            href={ans.action.href}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {ans.action.label}
                          </a>
                        ) : (
                          <a
                            className="btn btn--primary"
                            href={ans.action.href}
                            onClick={() => onOpenChange(false)}
                          >
                            {ans.action.label}
                          </a>
                        )}
                      </div>
                    )}
                    <div className="assistant-feedback">
                      {msg.feedback ? (
                        <span>Obrigado pelo retorno</span>
                      ) : (
                        <>
                          <span>Esta resposta ajudou?</span>
                          <button
                            type="button"
                            aria-label="Resposta útil"
                            onClick={() => setFeedback(msg.id, "up")}
                          >
                            👍
                          </button>
                          <button
                            type="button"
                            aria-label="Resposta não ajudou"
                            onClick={() => setFeedback(msg.id, "down")}
                          >
                            👎
                          </button>
                        </>
                      )}
                    </div>
                  </motion.div>
                );
              })}

              {showSuggestions && (
                <div className="assistant-suggestions">
                  {AUDY_SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      className="assistant-suggestion"
                      onClick={() => sendQuestion(s)}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}

              {typing && (
                <div className="assistant-typing" aria-label="Audy digitando">
                  <span />
                  <span />
                  <span />
                </div>
              )}
            </div>

            <form
              className="assistant-form"
              noValidate
              onSubmit={(e) => {
                e.preventDefault();
                sendQuestion(input);
              }}
            >
              <div className="assistant-form__row">
                <label
                  htmlFor="assistantInput"
                  style={{ position: "absolute", left: "-9999px" }}
                >
                  Sua pergunta
                </label>
                <textarea
                  ref={inputRef}
                  id="assistantInput"
                  rows={1}
                  placeholder="Digite sua pergunta…"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      sendQuestion(input);
                    }
                  }}
                />
                <button
                  type="submit"
                  className="btn btn--primary assistant-form__send"
                  disabled={typing || !input.trim() || overLimit}
                >
                  Enviar
                </button>
              </div>
              <div className="assistant-form__meta">
                <span>Não informe dados pessoais.</span>
                <span className={overLimit ? "is-over" : undefined}>
                  {input.length}/{MAX_LEN}
                </span>
              </div>
            </form>
          </motion.section>
        )}
      </AnimatePresence>
    </>
  );
}
