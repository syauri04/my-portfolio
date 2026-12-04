"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Eye } from "lucide-react";
import type { Project } from "@/lib/types";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Awwwards-style listing card: thumbnail with a hover action bar, meta row underneath. */
export default function ProjectCard({ project, index, onOpen }: { project: Project; index: number; onOpen: (p: Project) => void }) {
  const name = project.title.split(/ [-–] /)[0];
  const hasLink = project.link !== "#";

  return (
    <motion.article
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-5% 0px" }}
      transition={{ duration: 0.9, ease: EASE, delay: (index % 3) * 0.1 }}
      className="group"
    >
      {/* Thumbnail */}
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-ink/5 shadow-[0_1px_2px_rgba(0,0,0,0.06)] transition-shadow duration-500 group-hover:shadow-[0_20px_50px_-15px_rgba(0,0,0,0.35)]">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover object-top transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
        />
        <button type="button" data-cursor="View" onClick={() => onOpen(project)} aria-label={`Open ${name} case study`} className="absolute inset-0 z-[1]" />

        {/* Hover action bar */}
        <div className="pointer-events-none absolute inset-x-3 bottom-3 z-[2] flex translate-y-[130%] items-center justify-between gap-3 rounded-lg bg-white px-4 py-3 shadow-lg transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:pointer-events-auto group-hover:translate-y-0 group-focus-within:pointer-events-auto group-focus-within:translate-y-0">
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/45">{project.category}</p>
            <p className="truncate text-[15px] font-semibold">{name}</p>
          </div>
          <div className="flex shrink-0 items-center gap-1.5">
            <button type="button" onClick={() => onOpen(project)} aria-label="View case study" className="grid h-9 w-9 place-items-center rounded-full bg-ink/5 transition-colors hover:bg-ink hover:text-white">
              <Eye size={16} />
            </button>
            {hasLink && (
              <a href={project.link} target="_blank" rel="noopener noreferrer" aria-label="Visit live site" className="grid h-9 w-9 place-items-center rounded-full bg-ink/5 transition-colors hover:bg-brand hover:text-white">
                <ArrowUpRight size={16} />
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Meta row */}
      <div className="mt-4 flex items-start justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ink font-serif text-lg italic text-paper">{name.charAt(0)}</span>
          <div className="min-w-0">
            <p className="truncate font-semibold leading-tight">{name}</p>
            <p className="text-sm text-ink/50">
              by Rifan Syauri <span className="ml-1 rounded bg-ink px-1 py-px text-[9px] font-bold uppercase tracking-wider text-paper">{project.role.split(" ")[0]}</span>
            </p>
          </div>
        </div>
        <ul className="flex shrink-0 gap-1">
          {project.stack.slice(0, 2).map((s) => (
            <li key={s} className="rounded-md border border-ink/10 px-2 py-1 text-[11px] font-medium text-ink/60">
              {s}
            </li>
          ))}
        </ul>
      </div>
    </motion.article>
  );
}
