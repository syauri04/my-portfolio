"use client";

import Image from "next/image";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import journey, { type JourneyStep } from "@/lib/journey";
import projects from "@/lib/projects";
import type { Project } from "@/lib/types";
import { RevealText } from "./RevealText";

const EASE = [0.22, 1, 0.36, 1] as const;
/** Scroll distance per step, in viewport heights. */
const STEP_VH = 70;

const findProject = (key?: string) => (key ? projects.find((p) => p.title.startsWith(key)) : undefined);

/**
 * Scrollytelling journey: on desktop the stage and a single step card stay pinned
 * while you scroll; each scroll segment swaps in the next step, one at a time.
 */
export default function Journey({ onOpen }: { onOpen: (p: Project) => void }) {
  const [active, setActive] = useState(0);

  // Flip the whole page to the dark palette while the journey fills the middle of the viewport.
  const sectionRef = useRef<HTMLElement>(null);
  const isDark = useInView(sectionRef, { margin: "-50% 0px -50% 0px" });
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) root.dataset.theme = "dark";
    else delete root.dataset.theme;
  }, [isDark]);
  useEffect(() => () => void delete document.documentElement.dataset.theme, []);

  return (
    <section ref={sectionRef} id="journey" className="py-28 px-4 md:px-10 md:py-40">
      <div className="mx-auto max-w-7xl">
        <div className="px-2 pb-12 md:pb-16">
          <p className="text-xs font-medium uppercase tracking-[0.25em] text-brand">My journey</p>
          <h2 className="mt-4 max-w-4xl font-serif text-5xl leading-[0.95] md:text-7xl">
            <RevealText inView text="From a first line of code to" /> <span className="italic text-brand"><RevealText inView text="50+ products shipped." delay={0.25} /></span>
          </h2>
        </div>

        {/* Desktop: stage + one card, both pinned. Invisible triggers behind them decide the active step. */}
        <div className="relative hidden lg:block" style={{ height: `${journey.length * STEP_VH}svh` }}>
          <div className="absolute inset-0 flex flex-col" aria-hidden>
            {journey.map((step, i) => (
              <Trigger key={step.title + i} onActive={() => setActive(i)} />
            ))}
          </div>

          <div className="sticky top-24 grid h-[calc(100svh-8rem)] grid-cols-[1.5fr_1fr] gap-10">
            <Stage step={journey[active]} index={active} />
            <div className="relative flex items-center">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active}
                  className="w-full"
                  initial={{ opacity: 0, y: 60 }}
                  animate={{ opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } }}
                  exit={{ opacity: 0, y: -60, transition: { duration: 0.3, ease: "easeIn" } }}
                >
                  <StepCard step={journey[active]} onOpen={onOpen} />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Mobile / tablet: simple stacked cards */}
        <ol className="space-y-6 lg:hidden">
          {journey.map((step, i) => (
            <motion.li
              key={step.title + i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.8, ease: EASE }}
            >
              <StepCard step={step} onOpen={onOpen} compactVisual />
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */

function Stage({ step, index }: { step: JourneyStep; index: number }) {
  return (
    <div className="theme-fade relative h-full overflow-hidden rounded-[2rem] bg-stage">
      {/* Visual */}
      <div className="absolute inset-0">
        <AnimatePresence mode="popLayout" initial={false}>
          {step.image ? (
            <motion.div
              key={step.image}
              className="absolute bottom-[-7%] right-[-8%] w-[66%]"
              style={{ transformPerspective: 1600 }}
              initial={{ opacity: 0, y: 80, rotateY: -18, rotateX: 8, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, rotateY: -12, rotateX: 6, scale: 1 }}
              exit={{ opacity: 0, y: -60, scale: 0.96 }}
              transition={{ duration: 0.9, ease: EASE }}
            >
              <BrowserFrame src={step.image} alt={step.title} />
            </motion.div>
          ) : (
            <motion.div key={`tools-${index}`} className="absolute bottom-[10%] right-[6%] flex w-[52%] flex-wrap justify-end gap-3" initial="hidden" animate="show" exit="hidden">
              {step.tools.map((t, i) => (
                <motion.span
                  key={t}
                  variants={{ hidden: { opacity: 0, y: 30, scale: 0.8 }, show: { opacity: 1, y: 0, scale: 1 } }}
                  transition={{ duration: 0.6, ease: EASE, delay: i * 0.06 }}
                  className="rounded-full bg-paper px-5 py-2.5 text-base shadow-[0_10px_30px_-10px_rgba(0,0,0,0.25)]"
                  style={{ rotate: `${((i % 3) - 1) * 3}deg` }}
                >
                  {t}
                </motion.span>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Copy */}
      <div className="relative flex h-full flex-col p-10">
        <div className="absolute right-10 top-10">
          <div className="flex items-center gap-4 text-xs text-ink/60">
            <span className="font-mono">
              {String(index + 1).padStart(2, "0")} / {String(journey.length).padStart(2, "0")}
            </span>
            <div className="flex gap-1">
              {journey.map((_, i) => (
                <span key={i} className={`h-1 rounded-full transition-all duration-500 ${i === index ? "w-8 bg-brand" : i < index ? "w-3 bg-ink/40" : "w-3 bg-ink/15"}`} />
              ))}
            </div>
          </div>
        </div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={index} initial="hidden" animate="show" exit="exit" className="max-w-md">
            <motion.p variants={fade(0)} className="text-sm font-medium">
              {step.place}
            </motion.p>
            <div className="mt-6 flex items-end gap-3">
              <span className="overflow-hidden">
                <motion.span
                  className="block font-serif text-[clamp(5rem,9vw,9rem)] leading-[0.85] tracking-tight"
                  variants={{ hidden: { y: "100%" }, show: { y: 0, transition: { duration: 0.8, ease: EASE } }, exit: { y: "-100%", transition: { duration: 0.35 } } }}
                >
                  {step.figure}
                </motion.span>
              </span>
              <motion.span variants={fade(0.15)} className="pb-3 text-2xl text-ink/70">
                {step.unit}
              </motion.span>
            </div>
            <motion.p variants={fade(0.2)} className="mt-4 text-lg text-ink/75">
              {step.caption}
            </motion.p>
            <motion.p variants={fade(0.3)} className="mt-5 max-w-xs font-medium text-brand">
              {step.highlight}
            </motion.p>
          </motion.div>
        </AnimatePresence>

      </div>
    </div>
  );
}

const fade = (delay: number) => ({
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE, delay } },
  exit: { opacity: 0, y: -10, transition: { duration: 0.25 } },
});

function BrowserFrame({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="overflow-hidden rounded-xl bg-white shadow-[0_40px_80px_-20px_rgba(0,0,0,0.35)] ring-1 ring-black/5">
      <div className="flex items-center gap-1.5 border-b border-black/5 px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
        <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
        <span className="h-2 w-2 rounded-full bg-[#28c840]" />
      </div>
      <div className="relative aspect-[4/3]">
        <Image src={src} alt={alt} fill sizes="(max-width: 1024px) 90vw, 600px" className="object-cover object-top" />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */

/** Invisible scroll segment; when it crosses the middle of the viewport its step becomes active. */
function Trigger({ onActive }: { onActive: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-50% 0px -50% 0px" });
  useEffect(() => {
    if (inView) onActive();
  }, [inView, onActive]);
  return <div ref={ref} className="flex-1" />;
}

function StepCard({ step, onOpen, compactVisual = false }: { step: JourneyStep; onOpen: (p: Project) => void; compactVisual?: boolean }) {
  const project = findProject(step.project);

  return (
    <article className="theme-fade w-full rounded-[1.75rem] bg-card p-7 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.25)] ring-1 ring-ink/10 md:p-9 lg:p-8 xl:p-9">
      {compactVisual && (
        <div className="theme-fade -mx-2 -mt-2 mb-6 overflow-hidden rounded-2xl bg-stage">
          {step.image ? (
            <div className="relative aspect-[16/10]">
              <Image src={step.image} alt={step.title} fill sizes="90vw" className="object-cover object-top" />
            </div>
          ) : (
            <div className="flex items-end gap-2 p-6">
              <span className="font-serif text-6xl leading-none">{step.figure}</span>
              <span className="pb-1 text-ink/70">{step.unit}</span>
            </div>
          )}
        </div>
      )}

      <div className="flex items-center justify-between gap-4 text-xs uppercase tracking-[0.2em]">
        <span className="text-brand">{step.chapter}</span>
        <span className="text-ink/45">{step.period}</span>
      </div>
      <h3 className="mt-4 font-serif text-3xl leading-tight md:text-4xl">{step.title}</h3>
      <p className="mt-1 text-sm text-ink/55">{step.subtitle}</p>
      <p className="mt-4 leading-relaxed text-ink/75">{step.body}</p>

      {step.points && (
        <ul className="mt-4 space-y-2">
          {step.points.map((p) => (
            <li key={p} className="flex gap-3 text-[14.5px] leading-relaxed text-ink/70">
              <span className="mt-2.5 h-1 w-3 shrink-0 rounded-full bg-brand" />
              {p}
            </li>
          ))}
        </ul>
      )}

      <ul className="mt-5 flex flex-wrap gap-2">
        {step.tools.map((t) => (
          <li key={t} className="rounded-full border border-ink/10 px-3 py-1 text-xs text-ink/60">
            {t}
          </li>
        ))}
      </ul>

      {project && (
        <button type="button" onClick={() => onOpen(project)} className="group mt-6 inline-flex items-center gap-2 text-sm font-medium">
          <span className="border-b border-ink/30 pb-0.5 transition-colors group-hover:border-brand group-hover:text-brand">Read the case study</span>
          <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" />
        </button>
      )}
    </article>
  );
}
