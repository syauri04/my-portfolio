"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import projects from "@/lib/projects";
import type { Project } from "@/lib/types";
import Footer from "@/components/Footer";
import CopyEmail from "@/components/CopyEmail";
import Marquee from "@/components/Marquee";
import ProjectModal from "@/components/ProjectModal";
import ProjectCard from "@/components/ProjectCard";
import { RevealText, ScrollRevealParagraph } from "@/components/RevealText";

const EASE = [0.22, 1, 0.36, 1] as const;
const skills = [
  "Next.js",
  "React",
  "TypeScript",
  "JavaScript",
  "Laravel",
  "Node.js",
  "Express",
  "Strapi",
  "CodeIgniter",
  "REST API",
  "MySQL",
  "PostgreSQL",
  "MongoDB",
  "Tailwind CSS",
  "Bootstrap",
  "GSAP Animation",
  "WordPress",
  "Payment Gateways",
  "GIS & Maps",
  "SEO Optimization",
  "Docker",
  "Vercel",
];

const featured = projects.find((p) => p.featured) ?? projects[0];
const others = projects.filter((p) => p !== featured);

export default function ClientHome() {
  const [selected, setSelected] = useState<Project | null>(null);
  const close = useCallback(() => setSelected(null), []);
  // Case-study order: featured first, then the grid order.
  const order = [featured, ...others];
  const next = selected ? order[(order.indexOf(selected) + 1) % order.length] : undefined;

  return (
    <main className="min-h-screen overflow-x-clip">
      <Hero />
      <SkillsMarquee />
      <Statement />
      <Featured project={featured} onOpen={setSelected} />
      <WorkGrid items={others} onOpen={setSelected} />
      <Closing />
      <Footer />
      <ProjectModal project={selected} next={next} onClose={close} onSelect={setSelected} />
    </main>
  );
}

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

function Hero() {
  return (
    <section className="relative flex min-h-[100svh] flex-col justify-between px-6 pb-10 pt-32 md:px-10 md:pt-40">
      {/* soft animated blob for depth */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-10 h-[520px] w-[520px] rounded-full bg-brand/20 blur-[120px]"
        animate={{ x: [0, -60, 0], y: [0, 40, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative mx-auto w-full max-w-7xl">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE }} className="flex items-center gap-4">
          <div className="relative h-14 w-14 overflow-hidden rounded-full ring-2 ring-paper shadow-lg">
            <Image src="/images/rifan.png" alt="Rifan Ahmad Syauri" fill sizes="56px" className="object-cover" priority />
          </div>
          <span className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/50 px-4 py-2 text-sm backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Available for freelance & full-time
          </span>
        </motion.div>

        <h1 className="mt-10 font-serif text-[15vw] leading-[0.88] tracking-tight md:text-[10.5vw]">
          <RevealText text="Hi! I'm Rifan," delay={0.2} />
          <br />
          <span className="italic text-brand">
            <RevealText text="I build the web." delay={0.45} />
          </span>
        </h1>
      </div>

      <div className="relative mx-auto mt-12 grid w-full max-w-7xl gap-8 md:grid-cols-3 md:items-end">
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 0.8, ease: EASE }} className="max-w-md text-lg leading-relaxed text-ink/70 md:col-span-1">
          A full-stack web developer with 10+ years of crafting fast, interactive and user-centered websites — for digital banks, global networks and the NGOs doing good.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.15, duration: 0.8, ease: EASE }} className="space-y-2 text-sm md:justify-self-center">
          <p className="text-ink/50">Based in Indonesia, working worldwide</p>
          <CopyEmail className="text-base" />
        </motion.div>

        <motion.a
          href="#work"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.3 }}
          className="group flex items-center gap-3 text-sm uppercase tracking-[0.2em] md:justify-self-end"
        >
          Scroll to explore
          <span className="grid h-11 w-11 place-items-center rounded-full border border-ink/20 transition-colors group-hover:bg-ink group-hover:text-paper">
            <motion.span animate={{ y: [0, 4, 0] }} transition={{ duration: 1.6, repeat: Infinity }}>
              <ArrowDown size={16} />
            </motion.span>
          </span>
        </motion.a>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Skills marquee                                                       */
/* ------------------------------------------------------------------ */

function SkillsMarquee() {
  return (
    <section className="px-6 md:px-10">
      <div className="mx-auto max-w-7xl border-y border-ink/10 py-5 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <Marquee>
          {skills.map((s) => (
            <span key={s} className="flex items-center text-sm uppercase tracking-[0.2em] text-ink/55">
              <span className="px-8">{s}</span>
              <span className="h-1 w-1 rounded-full bg-ink/25" />
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Statement (scroll-lit paragraph)                                     */
/* ------------------------------------------------------------------ */

function Statement() {
  return (
    <section className="px-6 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-6xl">
        <p className="mb-8 text-xs font-medium uppercase tracking-[0.25em] text-brand">What I do</p>
        <ScrollRevealParagraph
          className="font-serif text-3xl leading-[1.15] md:text-6xl"
          text="I turn ideas into websites that look sharp, load fast and actually move the needle — from front-end polish and buttery animations to the back-end, payments and APIs that keep everything running."
        />
        <div className="mt-16 grid grid-cols-2 gap-8 border-t border-ink/10 pt-10 md:grid-cols-4">
          {[
            ["10+", "Years building for the web"],
            [`${projects.length}`, "Selected projects here"],
            ["Full", "Stack — front to back"],
            ["∞", "Cups of coffee"],
          ].map(([num, label], i) => (
            <motion.div key={label} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.8, ease: EASE }}>
              <p className="font-serif text-5xl md:text-6xl">{num}</p>
              <p className="mt-2 text-sm text-ink/60">{label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Featured project                                                     */
/* ------------------------------------------------------------------ */

function Featured({ project, onOpen }: { project: Project; onOpen: (p: Project) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.82, 1]);
  const radius = useTransform(scrollYProgress, [0, 1], [64, 24]);
  const imgY = useTransform(scrollYProgress, [0, 1], ["-8%", "0%"]);

  return (
    <section id="work" className="scroll-mt-24 px-4 pb-28 md:px-10 md:pb-40">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-8 px-2 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-brand">★ Featured</p>
            <h2 className="mt-4 font-serif text-5xl leading-none md:text-8xl">
              <RevealText inView text={project.title.split(" - ")[0]} />
            </h2>
            <p className="mt-4 max-w-xl text-lg text-ink/60">{project.tagline}</p>
          </div>
          <ul className="flex flex-wrap gap-2 md:max-w-xs md:justify-end">
            {project.stack.map((s) => (
              <li key={s} className="rounded-full border border-ink/15 px-3 py-1 text-sm">
                {s}
              </li>
            ))}
          </ul>
        </div>

        <motion.div ref={ref} style={{ scale, borderRadius: radius }} className="relative mt-12 aspect-[4/3] w-full overflow-hidden bg-ink md:aspect-[16/9]">
          <button type="button" data-cursor="Open" onClick={() => onOpen(project)} className="group absolute inset-0">
            <motion.div style={{ y: imgY }} className="absolute inset-[-8%_0]">
              <Image src={project.image} alt={project.title} fill sizes="100vw" className="object-cover object-top transition-transform duration-[1.5s] group-hover:scale-105" />
            </motion.div>
          </button>
        </motion.div>

        <div className="mt-8 flex flex-wrap items-center gap-4 px-2">
          <button type="button" onClick={() => onOpen(project)} className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-paper transition-colors hover:bg-brand">
            Read the case study
            <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
          {project.link !== "#" && (
            <a href={project.link} target="_blank" rel="noopener noreferrer" className="rounded-full border border-ink/20 px-6 py-3 transition-colors hover:border-ink hover:bg-ink hover:text-paper">
              Visit site
            </a>
          )}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Awwwards-style project grid                                          */
/* ------------------------------------------------------------------ */

function WorkGrid({ items, onOpen }: { items: Project[]; onOpen: (p: Project) => void }) {
  const categories = ["All", ...Array.from(new Set(items.map((p) => p.category)))];
  const [filter, setFilter] = useState("All");
  const visible = filter === "All" ? items : items.filter((p) => p.category === filter);

  return (
    <section className="px-6 pb-28 md:px-10 md:pb-40">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 border-b border-ink/15 pb-6 md:flex-row md:items-end md:justify-between">
          <h2 className="font-serif text-4xl md:text-6xl">
            <RevealText inView text="More projects" /> <span className="align-top font-sans text-base text-ink/40">({String(visible.length).padStart(2, "0")})</span>
          </h2>
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setFilter(c)}
                className={`relative rounded-full px-4 py-2 text-sm transition-colors ${filter === c ? "text-paper" : "text-ink/60 hover:text-ink"}`}
              >
                {filter === c && <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 400, damping: 35 }} />}
                <span className="relative">{c}</span>
              </button>
            ))}
          </div>
        </div>

        <motion.div layout className="mt-10 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} onOpen={onOpen} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Closing band                                                         */
/* ------------------------------------------------------------------ */

function Closing() {
  return (
    <section className="px-6 pb-32 text-center md:px-10 md:pb-44">
      <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-sm uppercase tracking-[0.25em] text-ink/50">
        well, you&apos;ve reached the bottom of the page
      </motion.p>
      <h2 className="mx-auto mt-6 max-w-5xl font-serif text-5xl leading-[1] md:text-8xl">
        <RevealText inView text="Ready to learn a little" />{" "}
        <span className="italic text-brand">
          <RevealText inView text="about me?" delay={0.3} />
        </span>
      </h2>
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.5 }} className="mt-12 flex flex-wrap justify-center gap-4">
        <Link href="/about" className="group inline-flex items-center gap-2 rounded-full bg-ink px-8 py-4 text-paper transition-colors hover:bg-brand">
          About me
          <ArrowUpRight size={18} className="transition-transform group-hover:rotate-45" />
        </Link>
        <a href="/cv/CV_Rifan_Ahmad_Syauri_26.pdf" download className="rounded-full border border-ink/20 px-8 py-4 transition-colors hover:border-ink hover:bg-ink hover:text-paper">
          Download CV
        </a>
      </motion.div>
    </section>
  );
}
