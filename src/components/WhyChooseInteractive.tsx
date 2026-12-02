"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Bookmark, CheckCircle2, Heart, Sparkles, Zap, type LucideIcon } from "lucide-react";
import { usePrefersReducedMotion } from "@/lib/useTilt";
import { cn } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1] as const;

export type WhyChooseItem = {
  id: string;
  title: string;
  description: string;
  metric: string;
  tag: string;
  icon: LucideIcon;
  cardTone: "white" | "ink" | "steel" | "aqua";
};

const TONE_CLASSES: Record<WhyChooseItem["cardTone"], string> = {
  white: "bg-white text-ink border border-ink/8",
  ink: "bg-gradient-to-br from-white via-aqua-mist to-aqua-pale/60 text-ink border border-brand-200/80",
  steel: "bg-steel text-ink",
  aqua: "bg-aqua-pale/75 text-ink",
};

export default function WhyChooseInteractive({ items }: { items: readonly WhyChooseItem[] }) {
  const reduce = usePrefersReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (reduce || isPaused || items.length <= 1) return;
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, 4500);
    return () => window.clearInterval(id);
  }, [reduce, isPaused, items.length]);

  const activeItem = items[activeIndex] ?? items[0];
  const otherItems = items
    .map((item, idx) => ({ item, idx }))
    .filter(({ idx }) => idx !== activeIndex);

  const step = (dir: -1 | 1) => {
    setActiveIndex((prev) => (prev + dir + items.length) % items.length);
  };

  const ActiveIcon = activeItem.icon;

  return (
    <div className="mt-20 md:mt-28">
      {/* Top Row: Pill CTA on left, Editorial Heading on right */}
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <a
          href="tel:+919677331991"
          className="inline-flex w-fit cursor-pointer items-center gap-2 rounded-full border border-ink/12 bg-white px-4 py-2 text-[12px] font-medium text-ink shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-ink/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          <Zap className="size-3.5 text-brand-600" />
          <span>Get Full Access</span>
        </a>

        <h2 className="text-[clamp(2.1rem,3.8vw,3.2rem)] font-light leading-[1.06] tracking-[-0.03em] text-ink">
          Why Choose{" "}
          <em className="font-hero-serif text-[1.1em] font-normal italic tracking-[-0.02em] text-brand-600">
            Us?
          </em>
        </h2>
      </div>

      {/* Interactive Expanding Showcase Row */}
      <div
        className="mt-10 grid gap-6 lg:grid-cols-[1.08fr_1.15fr] lg:items-start"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocusCapture={() => setIsPaused(true)}
        onBlurCapture={() => setIsPaused(false)}
      >
        {/* Left Column: Active Expanded Card + Bottom Controls & Progress */}
        <div>
          <div className="relative min-h-[320px] overflow-hidden rounded-[24px] bg-white p-6 shadow-[0_24px_54px_-26px_rgba(11,26,58,0.2)] sm:p-8">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeItem.id}
                initial={reduce ? false : { opacity: 0, y: 14, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reduce ? undefined : { opacity: 0, y: -10, scale: 0.985 }}
                transition={{ duration: 0.38, ease: EASE }}
                className="relative flex min-h-[268px] flex-col justify-between gap-6 sm:flex-row sm:items-stretch"
              >
                {/* Left Content */}
                <div className="flex max-w-[20rem] flex-col justify-between">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-mist px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-ink/70">
                      <Sparkles className="size-3 text-brand-600" />
                      {activeItem.tag}
                    </span>
                    <h3 className="mt-4 text-[1.45rem] font-semibold leading-[1.2] tracking-[-0.02em] text-ink">
                      {activeItem.title}
                    </h3>
                    <p className="mt-3 text-[13.5px] leading-relaxed text-ink/75">
                      {activeItem.description}
                    </p>
                  </div>

                  {/* Bottom Metric Pill & Icon Badges */}
                  <div className="mt-6 flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-ink/10 bg-mist/80 px-3.5 py-1.5 text-[12px] font-semibold text-ink">
                      <span>{activeItem.metric}</span>
                      <CheckCircle2 className="size-3.5 text-brand-600" />
                    </span>
                    <span
                      aria-hidden="true"
                      className="flex size-8 items-center justify-center rounded-full border border-ink/10 bg-white text-ink/70"
                    >
                      <Bookmark className="size-3.5" />
                    </span>
                    <span
                      aria-hidden="true"
                      className="flex size-8 items-center justify-center rounded-full border border-ink/10 bg-white text-ink/70"
                    >
                      <Heart className="size-3.5" />
                    </span>
                  </div>
                </div>

                {/* Right Animated Visual Stage */}
                <div className="relative flex flex-1 flex-col items-end justify-between">
                  <button
                    type="button"
                    onClick={() => step(1)}
                    aria-label="Next benefit"
                    className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-ink/10 bg-mist/70 text-ink transition-colors hover:bg-ink hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                  >
                    <ArrowLeft className="size-4 rotate-180" />
                  </button>

                  <div className="relative mt-4 flex size-36 items-center justify-center self-center sm:size-44">
                    <motion.div
                      aria-hidden="true"
                      animate={reduce ? undefined : { rotate: 360 }}
                      transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-0 rounded-full border border-dashed border-brand-600/25"
                    />
                    <motion.div
                      aria-hidden="true"
                      animate={reduce ? undefined : { scale: [1, 1.07, 1] }}
                      transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                      className="flex size-28 items-center justify-center rounded-full bg-gradient-to-br from-aqua-pale via-mist to-steel shadow-[0_20px_40px_-18px_rgba(37,99,235,0.35)] sm:size-32"
                    >
                      <ActiveIcon className="size-11 text-ink" strokeWidth={1.5} />
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Bottom Prev/Next Arrows & Progress Bar */}
          <div className="mt-5 flex items-center gap-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous benefit"
                className="flex size-9 cursor-pointer items-center justify-center rounded-full bg-white text-ink shadow-xs transition-colors hover:bg-ink hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                <ArrowLeft className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next benefit"
                className="flex size-9 cursor-pointer items-center justify-center rounded-full bg-white text-ink shadow-xs transition-colors hover:bg-ink hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                <ArrowRight className="size-4" />
              </button>
            </div>

            <div className="relative h-[2px] flex-1 overflow-hidden rounded-full bg-ink/15">
              <motion.div
                className="h-full rounded-full bg-ink"
                initial={false}
                animate={{ width: `${((activeIndex + 1) / items.length) * 100}%` }}
                transition={{ duration: 0.35, ease: EASE }}
              />
            </div>
          </div>
        </div>

        {/* Right Column: 3 Compact Interactive Cards + Summary Copy */}
        <div className="flex flex-col justify-between">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {otherItems.map(({ item, idx }) => {
              const Icon = item.icon;
              const isHighlighted = item.cardTone === "ink";
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  whileHover={reduce ? undefined : { y: -4 }}
                  whileTap={reduce ? undefined : { scale: 0.98 }}
                  transition={{ duration: 0.25, ease: EASE }}
                  className={cn(
                    "group relative flex min-h-[195px] cursor-pointer flex-col justify-between overflow-hidden rounded-[22px] p-5 text-left shadow-[0_14px_30px_-20px_rgba(11,26,58,0.2)] transition-shadow hover:shadow-[0_20px_40px_-20px_rgba(11,26,58,0.28)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
                    TONE_CLASSES[item.cardTone]
                  )}
                >
                  <p className="relative z-10 text-[1rem] font-medium leading-[1.25] tracking-[-0.015em]">
                    {item.title}
                  </p>

                  {/* Subtle decorative circle motif */}
                  <div
                    aria-hidden="true"
                    className={cn(
                      "pointer-events-none absolute -bottom-3 -right-3 flex size-24 items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-110",
                      isHighlighted ? "bg-brand-600/10 text-brand-600/50" : "bg-ink/6 text-ink/40"
                    )}
                  >
                    <Icon className="size-9" strokeWidth={1.4} />
                  </div>

                  <span
                    className={cn(
                      "relative z-10 flex size-9 items-center justify-center rounded-full transition-transform duration-200 group-hover:translate-x-0.5",
                      isHighlighted
                        ? "bg-brand-600 text-white shadow-xs"
                        : "bg-white text-ink shadow-xs"
                    )}
                  >
                    <ArrowRight className="size-4" />
                  </span>
                </motion.button>
              );
            })}
          </div>

          {/* Summary Copy & Underlined Action Link */}
          <div className="mt-8 max-w-[34rem] lg:mt-10">
            <p className="text-[14px] leading-relaxed text-ink/75">
              Our commitment goes beyond software and dashboards. Discover the built-in clarity, transparent billing, and dedicated support included with every AiMT bundle.
            </p>
            <a
              href="tel:+919677331991"
              className="mt-4 inline-flex cursor-pointer items-center gap-2 border-b border-ink/50 pb-0.5 text-[13px] font-medium text-ink transition-colors hover:border-brand-600 hover:text-brand-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
            >
              <span>Explore In Details</span>
              <ArrowRight className="size-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
