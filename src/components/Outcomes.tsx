"use client";

import { useRef, useState, type CSSProperties, type ReactNode } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { MessageSquare, Search, Star, Users, type LucideIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion, useTilt } from "@/lib/useTilt";
import { palette, tone } from "@/lib/palette";
import { OutcomeAnimation } from "@/components/LightweightAnimations";

const EASE = [0.16, 1, 0.3, 1] as const;
/** How long each outcome stays on screen before the next one takes over. */
const STEP_MS = 7000;

export type OutcomeStat = { label: string; value: string };

export type OutcomeTabItem = {
  id: string;
  title: string;
  heading: string;
  description: string;
  icon: LucideIcon;
  stage: [string, string];
  accent: string;
  stats: OutcomeStat[];
  renderStage?: (accent: string, reduce: boolean) => ReactNode;
};

export type OutcomesProps = {
  id?: string;
  title?: string;
  counterLabel?: string;
  description?: string;
  items?: OutcomeTabItem[];
};

type Outcome = {
  id: "found" | "reputation" | "connect" | "experience";
  icon: LucideIcon;
  /** Pastel the animation sits on, and the stronger colour for numbers and highlights. */
  stage: [string, string];
  accent: string;
};

const OUTCOMES: Outcome[] = [
  { id: "found", icon: Search, ...tone("sky") },
  { id: "reputation", icon: Star, ...tone("amber") },
  { id: "connect", icon: MessageSquare, ...tone("violet") },
  { id: "experience", icon: Users, ...tone("teal") },
];

const pad = (n: number) => String(n).padStart(2, "0");

/** Splits the last word off a heading so it can be set in the serif italic used across the site. */
const splitLast = (s: string): [string, string] => {
  const i = s.lastIndexOf(" ");
  return i < 0 ? ["", s] : [s.slice(0, i + 1), s.slice(i + 1)];
};

type Stat = { label: string; value: string };

/** A small floating figure that rides the corner of the stage. */
const FloatStat = ({
  stat,
  accent,
  className,
  drift,
}: {
  stat: Stat;
  accent: string;
  className: string;
  drift: number;
}) => {
  const reduce = usePrefersReducedMotion();
  return (
    <motion.div
      aria-hidden="true"
      animate={reduce ? undefined : { y: [0, drift, 0] }}
      transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
      className={cn(
        "absolute z-10 hidden rounded-2xl border border-white/70 bg-white/90 px-4 py-3 shadow-[0_22px_40px_-18px_rgba(11,26,58,0.5)] backdrop-blur-md sm:block",
        className
      )}
    >
      <p className="text-[1.6rem] font-semibold leading-none tracking-[-0.03em]" style={{ color: accent }}>
        {stat.value}
      </p>
      <p className="mt-1.5 max-w-[11rem] text-[12px] leading-snug text-ink/65">{stat.label}</p>
    </motion.div>
  );
};

const Outcomes = ({
  id,
  title,
  counterLabel,
  description,
  items,
}: OutcomesProps = {}) => {
  const t = useTranslations("outcomes");
  const reduce = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { amount: 0.35 });
  const [active, setActive] = useState(0);
  const [hold, setHold] = useState(false);
  const { rotateX, rotateY, handlers } = useTilt(5, { stiffness: 90, damping: 16 });

  const resolvedItems: OutcomeTabItem[] =
    items ??
    OUTCOMES.map((o) => ({
      id: o.id,
      title: t(`tabs.${o.id}.title`),
      heading: t(`tabs.${o.id}.heading`),
      description: t(`tabs.${o.id}.description`),
      icon: o.icon,
      stage: o.stage,
      accent: o.accent,
      stats: Object.values(t.raw(`tabs.${o.id}.stats`) as Record<string, Stat>),
      renderStage: (accentColor, isReduced) => (
        <OutcomeAnimation outcomeId={o.id} accent={accentColor} reduce={isReduced} />
      ),
    }));

  const current = resolvedItems[active];
  const stats = current.stats;
  const resolvedTitle = title ?? t("title");
  const [lead, accent] = splitLast(resolvedTitle);
  const next = () => setActive((i) => (i + 1) % resolvedItems.length);

  return (
    <section id={id} className="scroll-mt-24 overflow-x-clip bg-mist px-4 py-16 font-hero text-ink md:px-7 md:py-24">
      <div ref={sectionRef} className="mx-auto max-w-[1400px]">
        {/* Heading */}
        <div className="mb-10 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between md:gap-12">
          <h2 className="max-w-[14em] text-balance text-[clamp(2.1rem,4.4vw,4.6rem)] font-light leading-[1.03] tracking-[-0.035em]">
            {lead}
            {/^\p{Script=Latin}/u.test(accent) || /^\d/.test(accent) ? (
              <em className="font-hero-serif text-[1.12em] font-normal italic tracking-[-0.02em]">{accent}</em>
            ) : (
              accent
            )}
          </h2>
          <div className="max-w-[24rem]">
            <p className="tabular-nums text-[12px] text-ink/55">
              <span className="text-[1.6rem] font-medium leading-none text-ink">{pad(resolvedItems.length)}</span>{" "}
              {counterLabel ?? t("counter")}
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-ink/75">{description ?? t("description")}</p>
          </div>
        </div>

        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
          {/* Copy and figures */}
          <div className="order-2 lg:order-1">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12, transition: { duration: 0.2 } }}
                transition={{ duration: 0.55, ease: EASE }}
              >
                <p className="inline-flex items-center gap-2.5 rounded-full border border-ink/15 bg-white/60 px-3.5 py-1.5 tabular-nums text-[12px] text-ink/75">
                  <span className="size-2 rounded-full" style={{ backgroundColor: current.accent }} />
                  {pad(active + 1)} / {pad(resolvedItems.length)} · {current.title}
                </p>
                <h3 className="mt-5 max-w-[16em] text-balance text-[clamp(1.7rem,2.7vw,2.9rem)] font-light leading-[1.08] tracking-[-0.03em]">
                  {current.heading}
                </h3>
                <p className="mt-4 max-w-[34rem] text-[16px] font-light leading-relaxed text-ink/70">
                  {current.description}
                </p>

                <div className="mt-8 grid grid-cols-3 gap-3">
                  {stats.map((s) => (
                    <div
                      key={s.label}
                      className="rounded-2xl bg-white p-4 shadow-[0_18px_34px_-24px_rgba(11,26,58,0.5)] ring-1 ring-ink/[0.05]"
                    >
                      <p
                        className="text-[clamp(1.35rem,2vw,2.1rem)] font-semibold leading-none tracking-[-0.03em]"
                        style={{ color: current.accent }}
                      >
                        {s.value}
                      </p>
                      <p className="mt-2 text-[12px] leading-snug text-ink/65">{s.label}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Stage: a window onto the outcome, tilting toward the pointer */}
          <div className="order-1 lg:order-2" {...handlers} style={{ perspective: 1400 }}>
            <motion.div
              style={{ rotateX: reduce ? 0 : rotateX, rotateY: reduce ? 0 : rotateY, transformStyle: "preserve-3d" }}
              className="relative"
            >
              <div className="rounded-[28px] bg-ink p-2 shadow-[0_50px_80px_-40px_rgba(11,26,58,0.75)] ring-1 ring-black/10">
                <div className="flex items-center gap-3 px-3 py-2.5">
                  <span className="flex gap-1.5" aria-hidden="true">
                    {[palette.rose, palette.amber, palette.mint].map((c) => (
                      <span key={c} className="size-2.5 rounded-full" style={{ backgroundColor: c }} />
                    ))}
                  </span>
                  <span className="truncate rounded-full bg-white/10 px-3 py-1 tabular-nums text-[11px] text-white/70">
                    AiMT · {current.title}
                  </span>
                </div>

                <div
                  className="relative h-[19rem] overflow-hidden rounded-[22px] md:h-[26rem]"
                  style={{ background: `linear-gradient(145deg, ${current.stage[0]}, ${current.stage[1]})` }}
                >
                  <div
                    aria-hidden="true"
                    className="absolute -right-10 -top-10 size-56 rounded-full opacity-60 blur-3xl"
                    style={{ backgroundColor: current.accent }}
                  />
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={current.id}
                      initial={{ opacity: 0, scale: 0.94 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 1.03, transition: { duration: 0.2 } }}
                      transition={{ duration: 0.6, ease: EASE }}
                      className="absolute inset-0 p-4 md:p-6"
                    >
                      {current.renderStage?.(current.accent, reduce)}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {stats[0] && (
                <FloatStat stat={stats[0]} accent={current.accent} drift={-8} className="-left-3 bottom-12 [transform:translateZ(60px)] md:-left-8" />
              )}
              {stats[1] && (
                <FloatStat stat={stats[1]} accent={current.accent} drift={9} className="-right-2 top-16 [transform:translateZ(60px)] md:-right-3" />
              )}
            </motion.div>
          </div>
        </div>

        {/* Outcome selector: four segments, the active one fills as its timer runs */}
        <div
          role="tablist"
          aria-label={resolvedTitle}
          className="mt-12 grid grid-cols-2 gap-x-4 gap-y-6 md:mt-16 md:grid-cols-4 md:gap-x-6"
          onMouseEnter={() => setHold(true)}
          onMouseLeave={() => setHold(false)}
          onFocus={() => setHold(true)}
          onBlur={() => setHold(false)}
        >
          {resolvedItems.map((o, i) => {
            const on = i === active;
            return (
              <button
                key={o.id}
                role="tab"
                aria-selected={on}
                type="button"
                onClick={() => setActive(i)}
                className="group flex cursor-pointer flex-col justify-start text-left outline-none focus-visible:rounded-md focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-4 focus-visible:ring-offset-mist"
              >
                <span className="relative block h-1 overflow-hidden rounded-full bg-ink/12">
                  {on && (
                    <span
                      key={o.id}
                      className="step-progress absolute inset-0 origin-left rounded-full"
                      style={
                        {
                          backgroundColor: o.accent,
                          "--step-ms": `${STEP_MS}ms`,
                          "--step-state": hold || !inView ? "paused" : "running",
                        } as CSSProperties
                      }
                      onAnimationEnd={next}
                    />
                  )}
                </span>
                <span className="mt-3 flex items-center gap-2.5">
                  <span className={cn("tabular-nums text-[12px] transition-colors", on ? "text-ink" : "text-ink/40")}>
                    {pad(i + 1)}
                  </span>
                  <o.icon
                    className={cn("size-4 transition-colors", on ? "" : "text-ink/40")}
                    style={on ? { color: o.accent } : undefined}
                  />
                </span>
                <span
                  className={cn(
                    "mt-1.5 block text-[15px] leading-snug transition-colors md:text-[16px]",
                    on ? "font-medium text-ink" : "text-ink/55 group-hover:text-ink/80"
                  )}
                >
                  {o.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Outcomes;
