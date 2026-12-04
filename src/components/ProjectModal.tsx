"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, X } from "lucide-react";
import { useCallback, useEffect, useRef } from "react";
import type { Project } from "@/lib/types";
import { getLenis } from "@/hooks/useLenis";

const EASE = [0.76, 0, 0.24, 1] as const;
const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/**
 * Full-width, full-height case-study panel that slides up over the page
 * (like navigating to a case-study page). The browser Back button closes it.
 */
export default function ProjectModal({ project, next, onClose, onSelect }: { project: Project | null; next?: Project; onClose: () => void; onSelect: (p: Project) => void }) {
  const open = !!project;
  const panelRef = useRef<HTMLDivElement>(null);

  // Close through history so Back and the close button behave the same.
  const requestClose = useCallback(() => {
    if (window.history.state?.caseStudy) window.history.back();
    else onClose();
  }, [onClose]);

  useEffect(() => {
    if (!open) return;
    const lenis = getLenis();
    lenis?.stop();
    document.body.style.overflow = "hidden";
    window.history.pushState({ caseStudy: true }, "");

    const onPop = () => onClose();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && requestClose();
    window.addEventListener("popstate", onPop);
    window.addEventListener("keydown", onKey);
    return () => {
      lenis?.start();
      document.body.style.overflow = "";
      window.removeEventListener("popstate", onPop);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose, requestClose]);

  // Jump to the top when switching to the next project.
  useEffect(() => {
    panelRef.current?.scrollTo({ top: 0 });
  }, [project]);

  const name = project?.title.split(/ [-–] /)[0];

  return (
    <AnimatePresence>
      {project && (
        <>
          {/* dim the page behind while the panel travels */}
          <motion.div className="fixed inset-0 z-[70] bg-ink" initial={{ opacity: 0 }} animate={{ opacity: 0.6 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }} />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={project.title}
            data-lenis-prevent
            className="fixed inset-0 z-[71] h-[100svh] w-full overflow-y-auto overscroll-contain bg-paper"
            initial={{ y: "100%", borderTopLeftRadius: 48, borderTopRightRadius: 48 }}
            animate={{ y: 0, borderTopLeftRadius: 0, borderTopRightRadius: 0 }}
            exit={{ y: "100%", borderTopLeftRadius: 48, borderTopRightRadius: 48 }}
            transition={{ duration: 0.9, ease: EASE }}
          >
            {/* Top bar */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-ink/10 bg-paper/85 px-6 py-4 backdrop-blur-md md:px-10">
              <span className="font-serif text-2xl">
                {name}
                <span className="text-brand">.</span>
              </span>
              <button onClick={requestClose} className="group inline-flex items-center gap-2 rounded-full bg-ink py-2.5 pl-5 pr-3 text-sm font-medium text-paper transition-colors hover:bg-brand">
                Close
                <span className="grid h-6 w-6 place-items-center rounded-full bg-paper/15 transition-transform duration-300 group-hover:rotate-90">
                  <X size={14} />
                </span>
              </button>
            </div>

            <motion.div key={project.title} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
              {/* Header */}
              <header className="mx-auto max-w-7xl px-6 pb-12 pt-16 md:px-10 md:pt-24">
                <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, ease: EASE_OUT }} className="text-xs font-medium uppercase tracking-[0.25em] text-brand">
                  {project.category}
                </motion.p>
                <h2 className="mt-5 max-w-5xl font-serif text-5xl leading-[0.95] md:text-8xl">
                  <span className="block overflow-hidden pb-2">
                    <motion.span className="block" initial={{ y: "100%" }} animate={{ y: 0 }} transition={{ delay: 0.55, duration: 1, ease: EASE_OUT }}>
                      {project.title}
                    </motion.span>
                  </span>
                </h2>
                <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75, ease: EASE_OUT }} className="mt-6 max-w-2xl text-xl text-ink/60 md:text-2xl">
                  {project.tagline}
                </motion.p>

                <motion.dl initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }} className="mt-12 grid grid-cols-2 gap-6 border-t border-ink/15 pt-6 md:grid-cols-4">
                  <div>
                    <dt className="text-xs uppercase tracking-[0.2em] text-ink/45">Role</dt>
                    <dd className="mt-2">{project.role}</dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-[0.2em] text-ink/45">Type</dt>
                    <dd className="mt-2">{project.category}</dd>
                  </div>
                  <div className="col-span-2">
                    <dt className="text-xs uppercase tracking-[0.2em] text-ink/45">Stack</dt>
                    <dd className="mt-2 flex flex-wrap gap-2">
                      {project.stack.map((s) => (
                        <span key={s} className="rounded-full border border-ink/15 px-3 py-0.5 text-sm">
                          {s}
                        </span>
                      ))}
                    </dd>
                  </div>
                </motion.dl>
              </header>

              {/* Full-bleed image */}
              <motion.div initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, duration: 1.1, ease: EASE_OUT }} className="px-4 md:px-10">
                <div className="relative mx-auto aspect-[16/9] w-full max-w-[1600px] overflow-hidden rounded-2xl bg-ink/5">
                  <Image src={project.image} alt={project.title} fill sizes="100vw" className="object-cover object-top" priority />
                </div>
              </motion.div>

              {/* Story */}
              <section className="mx-auto grid max-w-7xl gap-10 px-6 py-20 md:grid-cols-[1fr_2fr] md:px-10 md:py-28">
                <div>
                  <h3 className="font-serif text-4xl">The project</h3>
                  {project.link !== "#" && (
                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="group mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-paper transition-colors hover:bg-brand">
                      Visit live site
                      <ArrowUpRight size={18} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  )}
                </div>
                <p className="whitespace-pre-line text-lg leading-relaxed text-ink/75">{project.description}</p>
              </section>

              {/* Next project */}
              {next && (
                <button type="button" data-cursor="Next" onClick={() => onSelect(next)} className="group block w-full border-t border-ink/10 bg-ink px-6 py-20 text-left text-paper md:px-10 md:py-28">
                  <span className="mx-auto flex max-w-7xl items-end justify-between gap-6">
                    <span>
                      <span className="text-xs uppercase tracking-[0.25em] text-paper/50">Next project</span>
                      <span className="mt-4 block font-serif text-5xl leading-none transition-all duration-500 group-hover:italic group-hover:text-brand md:text-8xl">{next.title.split(/ [-–] /)[0]}</span>
                    </span>
                    <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full border border-paper/20 transition-all duration-500 group-hover:border-brand group-hover:bg-brand md:h-24 md:w-24">
                      <ArrowRight size={28} className="transition-transform duration-500 group-hover:translate-x-1" />
                    </span>
                  </span>
                </button>
              )}
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
