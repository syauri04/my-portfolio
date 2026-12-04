"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

/**
 * Custom cursor (desktop / fine pointers only).
 * - default: small dot that inverts what's beneath it
 * - over links/buttons: grows into a ring
 * - over elements with data-cursor="Label": becomes a brand-colored bubble with the label
 */
export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [hover, setHover] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.4 });

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    setEnabled(true);
    document.documentElement.classList.add("has-cursor");

    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      const target = (e.target as Element | null)?.closest?.("[data-cursor], a, button");
      setHover(target ? target.getAttribute("data-cursor") ?? "" : null);
    };
    const leave = () => setVisible(false);

    window.addEventListener("pointermove", move);
    document.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      document.documentElement.classList.remove("has-cursor");
    };
  }, [x, y]);

  if (!enabled) return null;

  const hasLabel = !!hover;
  const size = hover === null ? 12 : hasLabel ? 96 : 44;

  return (
    <motion.div style={{ x: sx, y: sy }} className={`pointer-events-none fixed left-0 top-0 z-[100] ${hasLabel ? "" : "mix-blend-difference"}`} aria-hidden>
      <motion.div
        className={`flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full ${hasLabel ? "bg-brand" : hover === "" ? "border border-white bg-white/0" : "bg-white"}`}
        animate={{ width: size, height: size, opacity: visible ? 1 : 0 }}
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
      >
        {hasLabel && (
          <motion.span initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} className="text-[11px] font-medium uppercase tracking-[0.2em] text-white">
            {hover}
          </motion.span>
        )}
      </motion.div>
    </motion.div>
  );
}
