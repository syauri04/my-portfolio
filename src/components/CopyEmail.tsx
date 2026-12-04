"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy } from "lucide-react";
import { useState } from "react";

export const EMAIL = "syauri04@gmail.com";

export default function CopyEmail({ className = "" }: { className?: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <a href={`mailto:${EMAIL}`} className="underline decoration-1 underline-offset-[6px] transition-colors hover:text-brand">
        {EMAIL}
      </a>
      <button type="button" onClick={copy} aria-label="Copy email address" className="relative grid h-8 w-8 place-items-center rounded-full border border-current/20 transition-colors hover:bg-brand hover:text-white hover:border-brand">
        <AnimatePresence mode="wait" initial={false}>
          {copied ? (
            <motion.span key="ok" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
              <Check size={14} />
            </motion.span>
          ) : (
            <motion.span key="copy" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
              <Copy size={14} />
            </motion.span>
          )}
        </AnimatePresence>
        <AnimatePresence>
          {copied && (
            <motion.span initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-ink px-3 py-1 text-xs text-paper">
              Copied!
            </motion.span>
          )}
        </AnimatePresence>
      </button>
    </span>
  );
}
