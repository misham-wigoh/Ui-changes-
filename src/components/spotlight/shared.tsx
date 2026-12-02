"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { palette } from "@/lib/palette";
import { usePrefersReducedMotion } from "@/lib/useTilt";
import { DOTS_PATH, MAP_VIEWBOX } from "./worldMap";

export const EASE = [0.16, 1, 0.3, 1] as const;

// Glossy "marble" colours, shared with the other home sections.
export const SKY = palette.sky;
export const AMBER = palette.amber;
export const VIOLET = palette.violet;
export const RED = palette.rose;
export const GREEN = palette.mint;
export const CYAN = palette.aqua;

export const ballBackground = (color: string) =>
  `radial-gradient(circle at 32% 26%, #fff 0%, ${color} 38%, color-mix(in srgb, ${color} 68%, #000) 100%)`;

/** A large rounded panel that rises into view. */
export const Panel = ({
  className,
  background,
  children,
}: {
  className?: string;
  background: string;
  children: ReactNode;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 48 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.95, ease: EASE }}
    style={{ background }}
    className={cn("relative isolate overflow-hidden rounded-[28px] ring-1 ring-white/10 md:rounded-[40px]", className)}
  >
    {children}
  </motion.div>
);

/** Large light heading used by the panels. */
export const PanelTitle = ({ children, className }: { children: ReactNode; className?: string }) => (
  <h2
    className={cn(
      "text-balance text-[clamp(2.1rem,4.4vw,4.6rem)] font-light leading-[1.03] tracking-[-0.035em] text-ink",
      className
    )}
  >
    {children}
  </h2>
);

const GLOBES = {
  // Night side, for dark cards: deep blue with an aqua rim light.
  night: {
    surface: "radial-gradient(circle at 50% 0%, var(--color-globe-night-rim) 0%, var(--color-globe-night-mid) 28%, var(--color-globe-night-deep) 55%, var(--color-night-950) 80%)",
    rim: "shadow-[0_0_0_1px_rgba(34,211,238,0.4),0_-18px_70px_-6px_rgba(34,211,238,0.4),inset_0_26px_70px_rgba(34,211,238,0.28)]",
    dots: "stroke-aqua",
    dotOpacity: 0.55,
    light: "from-aqua/25",
  },
  // Day side, for light panels: pale green with a soft white highlight.
  mint: {
    surface: "radial-gradient(circle at 50% 0%, var(--color-globe-mint-1) 0%, var(--color-globe-mint-2) 14%, var(--color-globe-mint-3) 38%, var(--color-globe-mint-4) 70%)",
    rim: "shadow-[0_0_0_1px_rgba(40,160,100,0.45),0_-18px_60px_-8px_rgba(52,190,120,0.4),inset_0_24px_50px_rgba(255,255,255,0.45)]",
    dots: "stroke-mint-ink",
    dotOpacity: 0.5,
    light: "from-white/70",
  },
} as const;

/**
 * The curve of a planet rising from the bottom edge of a card. The dotted world map (the one the
 * Reach panel uses) drifts sideways inside the circle, so the globe reads as turning. Only the top
 * of the circle is visible; the card clips the rest. Position it with `className` (top offset).
 */
export const Globe = ({
  variant,
  className,
  band = "22%",
}: {
  variant: keyof typeof GLOBES;
  className?: string;
  /** Height of the strip of map across the top of the circle, as a share of its diameter. */
  band?: string;
}) => {
  const reduce = usePrefersReducedMotion();
  const g = GLOBES[variant];
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute left-1/2 aspect-square w-[165%] -translate-x-1/2 overflow-hidden rounded-full",
        g.rim,
        className
      )}
      style={{ background: g.surface }}
    >
      <motion.div
        className="absolute left-0 top-[1.5%] flex w-max [mask-image:linear-gradient(to_bottom,#000_25%,transparent_100%)]"
        style={{ height: band }}
        animate={reduce ? undefined : { x: ["0%", "-12.5%"] }}
        transition={{ duration: 70, repeat: Infinity, ease: "linear" }}
      >
        {Array.from({ length: 8 }, (_, i) => (
          <svg key={i} viewBox={MAP_VIEWBOX} className="aspect-[360/138] h-full" fill="none">
            <path d={DOTS_PATH} className={g.dots} strokeOpacity={g.dotOpacity} strokeWidth="1.25" strokeLinecap="round" />
          </svg>
        ))}
      </motion.div>
      <div className={cn("absolute inset-x-0 top-0 h-[16%] bg-gradient-to-b to-transparent", g.light)} />
    </div>
  );
};
