"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { assetPath } from "@/lib/asset";

interface AudyShowcaseSectionProps {
  onOpenAudy: () => void;
}

export function AudyShowcaseSection({
  onOpenAudy,
}: AudyShowcaseSectionProps) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(mx, { stiffness: 180, damping: 20 });
  const rotateX = useSpring(my, { stiffness: 180, damping: 20 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    mx.set(px * 18);
    my.set(-py * 16);
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <section className="sec" id="audy">
      <div className="wrap audy">
        <motion.div
          className="audy__art audy--has-img"
          onMouseMove={handleMove}
          onMouseLeave={handleLeave}
          onClick={onOpenAudy}
          role="button"
          tabIndex={0}
          aria-label="Conversar com o Audy"
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onOpenAudy();
            }
          }}
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="audy__orbit" aria-hidden="true" />
          <span className="audy__orbit audy__orbit--inner" aria-hidden="true" />
          <motion.span
            className="audy__glow"
            aria-hidden="true"
            animate={{ scale: [1, 1.04, 1] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />
          <span className="audy__mono">Audy</span>

          <motion.div
            style={{
              position: "absolute",
              inset: 0,
              rotateX,
              rotateY,
              transformStyle: "preserve-3d",
            }}
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="audy__img"
              src={assetPath("/assets/audy.webp")}
              alt="Audy, o copiloto de IA do AuditaFácil.AI"
              width={560}
              height={560}
              loading="lazy"
              decoding="async"
            />
          </motion.div>

          {/* Chips orbitais sutis */}
          <motion.span
            className="audy__chip audy__chip--1"
            aria-hidden="true"
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
          >
            ✦ Tira dúvidas 24/7
          </motion.span>
          <motion.span
            className="audy__chip audy__chip--2"
            aria-hidden="true"
            animate={{ y: [0, 6, 0] }}
            transition={{
              duration: 4.4,
              delay: 0.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            📋 Monta checklists
          </motion.span>
          <motion.span
            className="audy__chip audy__chip--3"
            aria-hidden="true"
            animate={{ y: [0, -5, 0] }}
            transition={{
              duration: 4,
              delay: 0.9,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            Clique para conversar
          </motion.span>
        </motion.div>

        <motion.div
          className="audy__copy"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="kicker kicker--blue">Conheça o Audy</p>
          <h2 className="sec__title">O copiloto de IA do AuditaFácil</h2>
          <p className="sec__lead">
            O Audy trabalha junto com a sua equipe: tira dúvidas, ajuda a montar
            a operação e, em breve, vai ler os resultados da sua rede para
            apontar onde agir primeiro.
          </p>
          <ul className="audy__list">
            <li>
              <b>Tira as suas dúvidas</b>
              <span>
                Pergunte aqui mesmo, a qualquer hora. Ele responde com base na
                documentação oficial.
              </span>
            </li>
            <li>
              <b>Cria checklists para a sua empresa</b>
              <span>
                A partir do ramo e do perfil do seu negócio, sem começar do
                zero.
              </span>
            </li>
            <li>
              <b>Analisa o resultado da operação</b>{" "}
              <em className="tag-soon">Em breve</em>
              <span>
                Mostra o que piorou, em qual loja e o que priorizar.
              </span>
            </li>
          </ul>
          <motion.button
            className="btn btn--blue"
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={onOpenAudy}
          >
            Fale com o Audy
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
