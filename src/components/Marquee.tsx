import { ReactNode } from "react";

/** Seamless infinite marquee: content is rendered twice and shifted by -50%. */
export default function Marquee({ children, fast = false, reverse = false, className = "" }: { children: ReactNode; fast?: boolean; reverse?: boolean; className?: string }) {
  return (
    <div className={`relative flex overflow-hidden ${className}`}>
      <div className={`flex w-max shrink-0 ${fast ? "animate-marquee-fast" : "animate-marquee"}`} style={reverse ? { animationDirection: "reverse" } : undefined}>
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
