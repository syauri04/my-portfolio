"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";
import { EMAIL } from "./CopyEmail";

const navItems = [
  { href: "/#work", label: "The Work" },
  { href: "/about", label: "About Me" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Hide while scrolling down, reveal on scroll up.
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 200);
    setScrolled(y > 40);
  });

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:px-8"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: hidden ? -100 : 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <nav className={`mx-auto flex max-w-7xl items-center justify-between rounded-full px-3 py-2 transition-all duration-500 ${scrolled ? "bg-paper/80 shadow-[0_8px_30px_rgba(0,0,0,0.06)] ring-1 ring-black/5 backdrop-blur-md" : ""}`}>
        <Link href="/" className="group flex items-center gap-2">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-ink font-serif text-xl italic text-paper transition-transform duration-500 group-hover:rotate-[360deg]">r</span>
          <span className="hidden font-serif text-2xl sm:inline">
            rifan<span className="text-brand">.</span>
          </span>
        </Link>

        <div className="flex items-center gap-1 md:gap-2">
          {navItems.map((item) => {
            const isActive = item.href === "/about" ? pathname === "/about" : pathname === "/";
            return (
              <Link key={item.href} href={item.href} className="group relative overflow-hidden rounded-full px-3 py-2 text-xs font-medium uppercase tracking-[0.15em] md:px-4 md:text-sm">
                <span className="relative block transition-transform duration-300 group-hover:-translate-y-full">{item.label}</span>
                <span className="absolute inset-x-0 top-full block px-3 py-2 text-brand transition-transform duration-300 group-hover:-translate-y-full md:px-4">{item.label}</span>
                {isActive && <motion.span layoutId="nav-dot" className="absolute bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-brand" />}
              </Link>
            );
          })}
          <a href={`mailto:${EMAIL}`} className="ml-1 hidden rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-brand md:inline-block">
            Let&apos;s talk
          </a>
        </div>
      </nav>
    </motion.header>
  );
}
