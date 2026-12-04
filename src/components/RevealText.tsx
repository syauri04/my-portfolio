"use client";

import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Words slide up from behind a mask. Plays on mount, or when scrolled into view with `inView`. */
export function RevealText({ text, className = "", delay = 0, stagger = 0.06, inView = false }: { text: string; className?: string; delay?: number; stagger?: number; inView?: boolean }) {
  const words = text.split(" ");
  const trigger = inView ? { whileInView: { y: "0%" }, viewport: { once: true, margin: "-10% 0px" } } : { animate: { y: "0%" } };

  return (
    <span className={className} aria-label={text}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-top -mb-[0.12em]" aria-hidden>
          <motion.span className="inline-block" initial={{ y: "110%" }} {...trigger} transition={{ duration: 0.9, ease: EASE, delay: delay + i * stagger }}>
            {word}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/** Paragraph whose words light up one by one as you scroll through it. */
export function ScrollRevealParagraph({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = text.split(" ");

  return (
    <p ref={ref} className={className}>
      {words.map((word, i) => (
        <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
          {word}
        </Word>
      ))}
    </p>
  );
}

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  return (
    <motion.span style={{ opacity }} className="inline">
      {children}{" "}
    </motion.span>
  );
}
