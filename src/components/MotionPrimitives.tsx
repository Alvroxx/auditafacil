"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
} from "framer-motion";

export function ScrollProgressRibbon() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="scroll-ribbon"
      style={{ scaleX }}
      aria-hidden="true"
    />
  );
}

interface CountUpProps {
  target: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  durationMs?: number;
}

export function CountUpStat({
  target,
  prefix = "",
  suffix = "",
  decimals = 0,
  durationMs = 1200,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const elapsed = now - start;
      const p = Math.min(1, elapsed / durationMs);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(target * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target, durationMs]);

  const current = inView ? val : target;
  const formatted =
    decimals > 0
      ? current.toFixed(decimals).replace(".", ",")
      : Math.round(current).toLocaleString("pt-BR");

  return (
    <span ref={ref} className="num">
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

interface KineticHeadlineProps {
  text: string;
}

export function KineticHeadline({ text }: KineticHeadlineProps) {
  const words = text.split(" ");
  return (
    <h1 className="kinetic-h1" aria-label={text}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`}>
          <span className="kinetic-word-mask">
            <motion.span
              className="kinetic-word"
              initial={{ y: "105%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{
                duration: 0.56,
                delay: 0.06 + idx * 0.045,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {word}
            </motion.span>
          </span>
          {idx < words.length - 1 ? " " : ""}
        </span>
      ))}
    </h1>
  );
}

interface SpotlightCardProps {
  className?: string;
  children: React.ReactNode;
  delay?: number;
}

export function SpotlightCard({
  className = "",
  children,
  delay = 0,
}: SpotlightCardProps) {
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const rotateX = useSpring(tiltX, { stiffness: 220, damping: 24 });
  const rotateY = useSpring(tiltY, { stiffness: 220, damping: 24 });

  const background = useMotionTemplate`radial-gradient(380px circle at ${mouseX}px ${mouseY}px, rgba(59, 113, 240, 0.14), transparent 72%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mouseX.set(x);
    mouseY.set(y);
    const px = x / rect.width - 0.5;
    const py = y / rect.height - 0.5;
    tiltY.set(px * 4.5);
    tiltX.set(-py * 4.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(-300);
    mouseY.set(-300);
    tiltX.set(0);
    tiltY.set(0);
  };

  return (
    <motion.article
      className={`card card--spotlight ${className}`.trim()}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      initial={{ opacity: 0, y: 28, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        className="card__spotlight-layer"
        style={{ background }}
        aria-hidden="true"
      />
      {children}
    </motion.article>
  );
}
