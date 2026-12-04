"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownToLine } from "lucide-react";
import Footer from "@/components/Footer";
import Marquee from "@/components/Marquee";
import { RevealText, ScrollRevealParagraph } from "@/components/RevealText";

const EASE = [0.22, 1, 0.36, 1] as const;

const skillGroups = [
  { title: "Frontend", items: ["React.js", "Next.js (App Router)", "TypeScript", "JavaScript", "Tailwind CSS v4", "Bootstrap", "Framer Motion", "GSAP", "HTML5", "CSS3"] },
  { title: "Backend", items: ["Node.js", "Express", "Laravel", "CodeIgniter", "PHP", "REST APIs", "Strapi v5 (Headless CMS)"] },
  { title: "Database", items: ["MySQL", "PostgreSQL", "MongoDB", "Firebase", "Schema design", "Query optimisation"] },
  { title: "Auth", items: ["JWT", "Session-based auth", "Google OAuth", "Strapi built-in auth"] },
  { title: "Payment Gateways", items: ["Midtrans", "Xendit", "Doku", "YODU"] },
  { title: "DevOps", items: ["Git", "Docker", "CI/CD basics", "Nginx", "cPanel / VPS", "Vercel", "ISR / SSG / SSR (Next.js)"] },
  { title: "Tooling & CMS", items: ["Figma → Code", "WordPress", "Moodle LMS", "Yoast SEO", "Leaflet.js / GeoJSON"] },
];

const services = [
  ["Landing pages", "High-converting, animated pages that make a first impression stick."],
  ["Company profiles", "Fast, SEO-friendly sites that are easy for your team to update."],
  ["E-commerce", "Custom storefronts with secure payment gateway integration."],
  ["Web apps & APIs", "Dashboards, GIS systems and REST APIs built to scale."],
];

export default function AboutPage() {
  const photoRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: photoRef, offset: ["start end", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-4, 4]);

  return (
    <main className="min-h-screen overflow-x-clip">
      {/* Intro */}
      <section className="px-6 pb-20 pt-36 md:px-10 md:pt-44">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1.4fr_1fr] md:items-end">
          <div>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-xs font-medium uppercase tracking-[0.25em] text-brand">
              About me
            </motion.p>
            <h1 className="mt-6 font-serif text-[16vw] leading-[0.88] tracking-tight md:text-[8.5vw]">
              <RevealText text="A little" delay={0.1} />
              <br />
              <span className="italic text-brand">
                <RevealText text="about me." delay={0.3} />
              </span>
            </h1>
          </div>

          <motion.div ref={photoRef} style={{ rotate }} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, ease: EASE, delay: 0.3 }} className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[2rem] bg-ink/5 shadow-2xl">
            <motion.div style={{ y: photoY }} className="absolute inset-[-10%_0]">
              <Image src="/images/rifan.png" alt="Rifan Ahmad Syauri" fill sizes="(max-width: 768px) 90vw, 400px" className="object-cover" priority />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Bio */}
      <section className="px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-6xl">
          <ScrollRevealParagraph
            className="font-serif text-3xl leading-[1.15] md:text-5xl"
            text="I'm Rifan — a full-stack web developer with over 10 years of experience building modern, scalable and user-friendly websites and web applications. I care about clean, maintainable code and digital products that are fast, functional and aligned with what my clients actually need."
          />
          <div className="mt-14 grid gap-8 text-lg leading-relaxed text-ink/70 md:grid-cols-2">
            <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, ease: EASE }}>
              I work across the whole stack — Laravel, CodeIgniter and Node.js on the back end; React, Next.js and WordPress on the front, styled with Tailwind CSS or Bootstrap for clean, responsive interfaces.
            </motion.p>
            <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.1, ease: EASE }}>
              I&apos;ve shipped landing pages, company profiles, e-commerce platforms and CMS-based solutions, including payment gateway integrations for secure, seamless online transactions.
            </motion.p>
          </div>
          <motion.a
            href="/cv/CV_Rifan_Ahmad_Syauri_26.pdf"
            download
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="group mt-12 inline-flex items-center gap-3 rounded-full bg-ink px-8 py-4 text-paper transition-colors hover:bg-brand"
          >
            Download CV
            <ArrowDownToLine size={18} className="transition-transform group-hover:translate-y-0.5" />
          </motion.a>
        </div>
      </section>

      {/* Marquee */}
      <section className="px-6 md:px-10">
        <div className="mx-auto max-w-7xl border-y border-ink/10 py-5 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <Marquee reverse>
            {["Clean code", "Smooth animations", "Fast load times", "SEO friendly", "Pixel perfect", "Built to scale"].map((s) => (
              <span key={s} className="flex items-center text-sm uppercase tracking-[0.2em] text-ink/55">
                <span className="px-8">{s}</span>
                <span className="h-1 w-1 rounded-full bg-ink/25" />
              </span>
            ))}
          </Marquee>
        </div>
      </section>

      {/* Services */}
      <section className="px-6 py-28 md:px-10 md:py-36">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-serif text-4xl md:text-6xl">
            <RevealText inView text="What I can do for you" />
          </h2>
          <div className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-ink/10 bg-ink/10 md:grid-cols-2">
            {services.map(([title, desc], i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative overflow-hidden bg-paper p-8 transition-colors duration-500 hover:bg-ink hover:text-paper md:p-12"
              >
                <span className="font-mono text-xs text-ink/40 group-hover:text-paper/50">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-6 font-serif text-3xl md:text-4xl">{title}</h3>
                <p className="mt-3 max-w-sm text-ink/60 group-hover:text-paper/70">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="px-6 pb-32 md:px-10 md:pb-44">
        <div className="mx-auto max-w-7xl">
          <h2 className="font-serif text-4xl md:text-6xl">
            <RevealText inView text="Skillset & tools" />
          </h2>
          <div className="mt-12 space-y-10">
            {skillGroups.map((group) => (
              <div key={group.title} className="grid gap-4 border-t border-ink/15 pt-6 md:grid-cols-[200px_1fr]">
                <h3 className="text-sm uppercase tracking-[0.2em] text-ink/50">{group.title}</h3>
                <ul className="flex flex-wrap gap-3">
                  {group.items.map((tool, i) => (
                    <motion.li
                      key={tool}
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.04, ease: EASE }}
                      whileHover={{ y: -4 }}
                      className="rounded-full border border-ink/15 bg-white/40 px-5 py-2.5 text-base transition-colors hover:border-brand hover:bg-brand hover:text-white"
                    >
                      {tool}
                    </motion.li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
