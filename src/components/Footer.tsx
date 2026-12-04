"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import CopyEmail from "./CopyEmail";
import { RevealText } from "./RevealText";

const links = [
  { href: "/#work", label: "The Work" },
  { href: "/about", label: "About Me" },
  { href: "/cv/CV_Rifan_Ahmad_Syauri_26.pdf", label: "Download CV" },
];

export default function Footer() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const wordmarkY = useTransform(scrollYProgress, [0, 1], ["40%", "0%"]);

  return (
    <footer ref={ref} className="relative overflow-hidden rounded-t-[2.5rem] bg-ink px-6 pt-20 text-paper md:px-10 md:pt-28">
      <div className="mx-auto max-w-7xl">
        <p className="text-xs uppercase tracking-[0.25em] text-paper/50">Say hi</p>
        <h2 className="mt-6 max-w-4xl font-serif text-4xl leading-[1.05] md:text-7xl">
          <RevealText inView text="Feel free to reach out with any opportunities — or just to say hi." />
        </h2>

        <div className="mt-10 flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <CopyEmail className="text-xl md:text-2xl" />
          <ul className="flex flex-wrap gap-x-8 gap-y-3 text-sm uppercase tracking-[0.15em] text-paper/70">
            {links.map((l) => (
              <li key={l.label}>
                {l.href.endsWith(".pdf") ? (
                  <a href={l.href} download className="transition-colors hover:text-paper">
                    {l.label}
                  </a>
                ) : (
                  <Link href={l.href} className="transition-colors hover:text-paper">
                    {l.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-16 h-px w-full bg-paper/15" />
        <div className="flex justify-between py-6 text-xs text-paper/50">
          <span>© {new Date().getFullYear()} Rifan Ahmad Syauri</span>
          <span>Built with Next.js & Framer Motion</span>
        </div>
      </div>

      <motion.div style={{ y: wordmarkY }} className="pointer-events-none select-none whitespace-nowrap text-center font-serif text-[19vw] leading-[0.8] tracking-tight text-paper" aria-hidden>
        rifan <span className="italic text-brand">syauri</span>
      </motion.div>
    </footer>
  );
}
