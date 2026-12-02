"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { animate, motion, useAnimationFrame, useInView, useScroll, useTransform, type MotionValue } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CalendarCheck, Check, PhoneCall, Star, Zap, type LucideIcon } from "lucide-react";
import { Globe } from "@/components/spotlight/shared";
import { usePrefersReducedMotion, useTilt } from "@/lib/useTilt";
import { cn } from "@/lib/utils";
import { button } from "@/lib/buttonStyles";
import { tone, type ToneName } from "@/lib/palette";
import { ballBackground } from "@/components/spotlight/shared";

const EASE = [0.16, 1, 0.3, 1] as const;

export type ServiceMotif = "stack" | "orbit" | "bars";
type Surface = "paper" | "sky" | "ink";

export type ServiceLayer = {
  /** Folder-tab label and the colour of the card */
  tab: string;
  tone: ToneName;
  /** The explanation, set large */
  heading: string;
  /** One headline figure and what it counts */
  big: string;
  bigLabel: string;
  cta: string;
  ctaHref?: string;
  icon: LucideIcon;
  /** The panel on the right: a small header, a title and three label/value rows */
  panelTag: string;
  panelStatus: string;
  panelTitle: string;
  rows: [{ label: string; value: string }, { label: string; value: string }, { label: string; value: string }];
};

export type ServiceDetails = {
  /* Layers: cards that stack one over the next as the page scrolls, right after the hero */
  layersHeading: { lead: string; accent: string };
  layersIntro: string;
  layers: ServiceLayer[];

  /* A: three core services */
  essentialsHeading: { lead: string; accent: string };
  essentialsIntro: string;
  essentials: {
    title: string;
    description: string;
    cta: string;
    ctaHref?: string;
    icon: LucideIcon;
    surface: Surface;
    motif: ServiceMotif;
    chips: [string, string, string];
  }[];

  /* B: why this team (bento) */
  whyHeading: { lead: string; accent: string };
  whyDescription: string;
  whyCta: string;
  whyCtaHref?: string;
  sceneTitle: string;
  sceneSub: string;
  sceneChips: [string, string, string, string];
  ratingLabel: string;
  skillsTitle: string;
  skills: string[];

  /* C: four built-in features */
  featuresHeading: { lead: string; accent: string };
  featuresIntro: string;
  features: { title: string; description: string; icon: LucideIcon; tone: ToneName }[];

  /* D: three easy steps */
  stepsHeading: { lead: string; accent: string };
  stepsIntro: string;
  steps: { title: string; description: string; icon: LucideIcon }[];
  stepsVisual: {
    title: string;
    status: string;
    metricValue: string;
    metricLabel: string;
    rows: [{ label: string; value: string }, { label: string; value: string }, { label: string; value: string }];
  };
};

/* ---------- Shared bits ---------- */

const SECTION = "px-4 py-16 sm:px-6 md:py-24 lg:px-8";
const WRAP = "mx-auto max-w-[1320px]";

/** Section heading in the site's voice: light sans, with the last words in the serif italic. */
const Heading = ({ lead, accent, light }: { lead: string; accent: string; light?: boolean }) => (
  <h2
    className={cn(
      "max-w-[16em] text-balance text-[clamp(2rem,3.8vw,3.3rem)] font-light leading-[1.06] tracking-[-0.03em]",
      light ? "text-white" : "text-ink"
    )}
  >
    {lead}{" "}
    <em className="font-hero-serif text-[1.12em] font-normal italic tracking-[-0.02em] text-brand-600">{accent}</em>
  </h2>
);

const Reveal = ({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) => {
  const reduce = usePrefersReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, ease: EASE, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/** The site's primary button (the same one the home page hero uses) with a trailing arrow. */
const PillCta = ({ label, href, onCtaClick }: { label: string; href?: string; onCtaClick?: () => void }) =>
  href ? (
    <Link href={href} className={button.primary}>
      {label}
      <ArrowUpRight className="size-[18px]" strokeWidth={2.2} aria-hidden="true" />
    </Link>
  ) : onCtaClick ? (
    <button type="button" onClick={onCtaClick} className={cn(button.primary, "cursor-pointer")}>
      {label}
      <ArrowUpRight className="size-[18px]" strokeWidth={2.2} aria-hidden="true" />
    </button>
  ) : (
    <a href="tel:+919677331991" className={button.primary}>
      {label}
      <ArrowUpRight className="size-[18px]" strokeWidth={2.2} aria-hidden="true" />
    </a>
  );

/** A card that turns a few degrees toward the pointer; its children can sit at different depths. */
const TiltCard = ({ className, children, range = 4 }: { className?: string; children: ReactNode; range?: number }) => {
  const { rotateX, rotateY, handlers, reduce } = useTilt(range, { stiffness: 90, damping: 20 });
  return (
    <div className="h-full [perspective:1200px]" {...handlers}>
      <motion.div
        style={{ rotateX: reduce ? 0 : rotateX, rotateY: reduce ? 0 : rotateY, transformStyle: "preserve-3d" }}
        className={cn("relative h-full", className)}
      >
        {children}
      </motion.div>
    </div>
  );
};

/* ---------- 3D motifs (A) ---------- */

/** Three glass cards stacked in depth, drifting up and down out of step. */
const MotifStack = ({ chips, dark }: { chips: string[]; dark: boolean }) => {
  const reduce = usePrefersReducedMotion();
  return (
    <div className="absolute inset-0 [perspective:900px]">
      <div className="absolute inset-0 [transform-style:preserve-3d]" style={{ transform: "rotateX(20deg) rotateY(-24deg) rotateZ(2deg)" }}>
        {chips.map((label, i) => (
          <div
            key={label}
            className="absolute left-[16%] top-[12%] h-[27%] w-[62%] [transform-style:preserve-3d]"
            style={{ transform: `translate3d(${i * 26}px, ${i * 46}px, ${i * 26}px)` }}
          >
            <motion.div
              animate={reduce ? undefined : { y: [0, -8, 0] }}
              transition={{ duration: 4.6 + i * 0.7, repeat: Infinity, ease: "easeInOut", delay: i * 0.5 }}
              className={cn(
                "flex size-full items-start rounded-2xl px-5 pt-3 text-[15px] font-semibold shadow-[0_26px_30px_-16px_rgba(7,20,46,0.5)]",
                dark ? "border border-white/20 bg-night-800 text-aqua-pale" : "border border-white bg-white text-ink"
              )}
            >
              {label}
            </motion.div>
          </div>
        ))}
      </div>
    </div>
  );
};

/**
 * A core icon with three labelled chips circling it on a tilted ellipse. Each chip scales and
 * re-stacks as it passes in front of or behind the icon, which is what makes the ring read as 3D.
 */
const MotifOrbit = ({ chips, icon: Icon, dark }: { chips: string[]; icon: LucideIcon; dark: boolean }) => {
  const reduce = usePrefersReducedMotion();
  const els = useRef<(HTMLSpanElement | null)[]>([]);
  const RX = 118;
  const RY = 34;

  const place = (t: number) => {
    chips.forEach((_, i) => {
      const el = els.current[i];
      if (!el) return;
      const a = t * 0.0005 + (i * Math.PI * 2) / chips.length;
      const depth = (Math.sin(a) + 1) / 2; // 0 behind the icon, 1 in front
      el.style.transform = `translate(${Math.cos(a) * RX}px, ${Math.sin(a) * RY}px) scale(${0.82 + depth * 0.3})`;
      el.style.opacity = String(0.55 + depth * 0.45);
      el.style.zIndex = depth > 0.5 ? "3" : "1";
    });
  };

  useEffect(() => {
    if (reduce) place(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce]);
  useAnimationFrame((t) => {
    if (!reduce) place(t);
  });

  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div
        aria-hidden="true"
        className={cn("absolute h-[4.6rem] w-[15.5rem] rounded-[50%] border border-dashed", dark ? "border-white/25" : "border-ink-sky/25")}
        style={{ transform: "translateY(0)" }}
      />
      <span
        className={cn(
          "relative z-[2] flex size-[4.5rem] items-center justify-center rounded-full shadow-[0_20px_30px_-12px_rgba(7,20,46,0.55)]",
          dark ? "bg-aqua text-ink-deep" : "bg-ink text-aqua"
        )}
      >
        <Icon className="size-8" strokeWidth={2} />
      </span>
      {chips.map((label, i) => (
        <span
          key={label}
          ref={(el) => {
            els.current[i] = el;
          }}
          className={cn(
            "absolute whitespace-nowrap rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold shadow-[0_14px_20px_-10px_rgba(7,20,46,0.5)]",
            dark ? "bg-white/15 text-white ring-1 ring-white/25" : "bg-white text-ink"
          )}
        >
          {label}
        </span>
      ))}
    </div>
  );
};

/** Three columns that rise and settle at different heights, seen at an angle. */
const MotifBars = ({ chips, dark }: { chips: string[]; dark: boolean }) => {
  const reduce = usePrefersReducedMotion();
  const peaks = [0.62, 0.9, 0.74];
  return (
    <div className="absolute inset-x-8 bottom-0 top-14 [perspective:800px]">
      <div className="flex size-full items-end justify-center gap-5 [transform-style:preserve-3d]" style={{ transform: "rotateX(14deg) rotateY(-22deg)" }}>
        {chips.map((label, i) => (
          <div key={label} className="flex h-full w-[28%] flex-col items-center justify-end gap-2">
            <motion.div
              className={cn(
                "w-full rounded-t-xl shadow-[0_18px_24px_-12px_rgba(7,20,46,0.55)]",
                dark ? "bg-gradient-to-t from-brand-600 to-aqua" : "bg-gradient-to-t from-brand-600 to-aqua-soft"
              )}
              style={{ height: `${peaks[i] * 100}%` }}
              animate={reduce ? undefined : { scaleY: [0.72, 1, 0.8] }}
              transition={{ duration: 3.6 + i * 0.6, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 }}
              initial={false}
            />
            <span className={cn("text-[11.5px] font-semibold", dark ? "text-white/80" : "text-ink-sky")}>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const SURFACES: Record<Surface, { card: string; title: string; body: string; dark: boolean; icon: string }> = {
  paper: {
    card: "bg-paper text-ink-black shadow-[0_30px_60px_-34px_rgba(11,26,58,0.45)]",
    title: "text-ink-black",
    body: "text-ink-black/70",
    dark: false,
    icon: "bg-ink text-aqua",
  },
  sky: {
    card: "bg-gradient-to-b from-tone-sky-from to-tone-sky-to text-ink-sky shadow-[0_30px_60px_-34px_rgba(11,26,58,0.45)]",
    title: "text-ink-sky",
    body: "text-ink-sky/75",
    dark: false,
    icon: "bg-white text-tone-sky",
  },
  ink: {
    card: "bg-gradient-to-b from-aqua-mist to-brand-50 text-ink shadow-[0_26px_54px_-28px_rgba(11,26,58,0.18)] ring-1 ring-ui-200/80",
    title: "text-ink",
    body: "text-ui-600",
    dark: false,
    icon: "bg-white text-brand-600 ring-1 ring-ui-200/70",
  },
};

/* ---------- A. Core services ---------- */

const Essentials = ({ d, onCtaClick }: { d: ServiceDetails; onCtaClick?: () => void }) => {
  return (
    <section id="whats-included" className={cn("scroll-mt-24 bg-mist", SECTION)}>
      <div className={WRAP}>
        <Reveal className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-12">
          <Heading lead={d.essentialsHeading.lead} accent={d.essentialsHeading.accent} />
          <p className="max-w-[24rem] text-[15.5px] font-light leading-relaxed text-ui-600">{d.essentialsIntro}</p>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-3">
          {d.essentials.map((c, i) => {
            const s = SURFACES[c.surface];
            const Icon = c.icon;
            return (
              <Reveal key={c.title} delay={i * 0.1}>
                <TiltCard className={cn("flex min-h-[25rem] flex-col overflow-hidden rounded-[28px]", s.card)}>
                  <div className="relative h-[12.5rem] shrink-0 [transform-style:preserve-3d]">
                    {c.motif === "stack" && <MotifStack chips={c.chips} dark={s.dark} />}
                    {c.motif === "orbit" && <MotifOrbit chips={c.chips} icon={Icon} dark={s.dark} />}
                    {c.motif === "bars" && <MotifBars chips={c.chips} dark={s.dark} />}
                    {c.motif !== "orbit" && (
                      <span
                        className={cn(
                          "absolute left-6 top-6 flex size-11 items-center justify-center rounded-xl shadow-[0_14px_22px_-12px_rgba(7,20,46,0.5)] [transform:translateZ(40px)]",
                          s.icon
                        )}
                      >
                        <Icon className="size-[22px]" strokeWidth={2} />
                      </span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col justify-between px-6 pb-6 pt-2 [transform:translateZ(14px)]">
                    <div>
                      <h3 className={cn("text-[1.45rem] font-semibold leading-snug tracking-[-0.02em]", s.title)}>{c.title}</h3>
                      <p className={cn("mt-2 max-w-[26rem] text-[15px] font-light leading-relaxed", s.body)}>{c.description}</p>
                    </div>
                    <div className="mt-6">
                      {c.ctaHref ? (
                        <Link
                          href={c.ctaHref}
                          className={cn(button.primary, "group h-11 px-5 text-[14.5px]")}
                        >
                          {c.cta}
                          <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </Link>
                      ) : onCtaClick ? (
                        <button
                          type="button"
                          onClick={onCtaClick}
                          className={cn(button.primary, "group h-11 cursor-pointer px-5 text-[14.5px]")}
                        >
                          {c.cta}
                          <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </button>
                      ) : (
                        <a
                          href="tel:+919677331991"
                          className={cn(button.primary, "group h-11 px-5 text-[14.5px]")}
                        >
                          {c.cta}
                          <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

/* ---------- B. Why this team ---------- */

const SceneTile = ({ d }: { d: ServiceDetails }) => {
  const reduce = usePrefersReducedMotion();
  const spots = [
    "left-[7%] top-[12%]",
    "left-[46%] top-[6%]",
    "left-[20%] top-[44%]",
    "left-[56%] top-[38%]",
  ];
  return (
    <TiltCard range={3} className="min-h-[24rem] overflow-hidden rounded-[28px] bg-gradient-to-br from-sky-top/75 via-brand-50 to-aqua-mist text-ink ring-1 ring-ui-200/80 shadow-[0_26px_56px_-26px_rgba(11,26,58,0.16)]">
      <div className="absolute inset-0 -z-0 bg-[radial-gradient(55%_45%_at_78%_12%,rgba(37,99,235,0.12),transparent_70%)]" />
      <Globe variant="mint" className="top-[82%] opacity-60" />
      <div className="absolute inset-x-0 top-0 h-[66%] [transform-style:preserve-3d]">
        {d.sceneChips.map((label, i) => (
          <motion.span
            key={label}
            className={cn(
              "absolute inline-flex items-center gap-2 rounded-2xl border border-ui-200/80 bg-white/95 px-5 py-3.5 text-[15.5px] font-semibold text-ink shadow-[0_18px_32px_-14px_rgba(11,26,58,0.18)] backdrop-blur-sm",
              spots[i]
            )}
            style={{ transform: `translateZ(${30 + i * 18}px)` }}
            animate={reduce ? undefined : { y: [0, i % 2 ? 8 : -9, 0] }}
            transition={{ duration: 4.8 + i * 0.6, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 }}
          >
            <span className="size-1.5 rounded-full bg-brand-600" />
            {label}
          </motion.span>
        ))}
      </div>
      <div className="absolute inset-x-0 bottom-0 p-6 [transform:translateZ(20px)] lg:p-8">
        <h3 className="text-[clamp(1.4rem,2.1vw,2.1rem)] font-bold leading-tight tracking-[-0.02em] text-ink">{d.sceneTitle}</h3>
        <p className="mt-1.5 max-w-[26rem] text-[14.5px] leading-relaxed text-ui-600">{d.sceneSub}</p>
      </div>
    </TiltCard>
  );
};

function SkillPillIcon({ skill }: { skill: string }) {
  switch (skill) {
    case "Next.js":
      return (
        <span className="flex size-4 shrink-0 items-center justify-center rounded-full bg-ink text-[9px] font-bold text-white" aria-hidden="true">
          N
        </span>
      );
    case "WordPress":
      return (
        <svg viewBox="0 0 24 24" className="size-3.5 shrink-0 text-ink" fill="currentColor" aria-hidden="true">
          <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm-8.3 10c0-1.2.26-2.34.72-3.37l3.95 10.82A8.32 8.32 0 0 1 3.7 12Zm8.3 8.3c-.82 0-1.6-.12-2.35-.34l2.5-7.25 2.56 7c.02.04.04.08.07.12a8.26 8.26 0 0 1-2.78.47Zm1.14-12.19c.5-.03.95-.08.95-.08.45-.05.4-.71-.05-.68 0 0-1.35.1-2.22.1-.82 0-2.19-.1-2.19-.1-.45-.03-.5.66-.05.68 0 0 .42.05.87.08l1.29 3.53-1.81 5.44-3.02-8.97c.5-.03.95-.08.95-.08.45-.05.4-.71-.05-.68 0 0-1.35.1-2.22.1-.16 0-.34 0-.53-.01A8.3 8.3 0 0 1 18.8 7.45c-.04 0-.09-.01-.14-.01-.82 0-1.4.71-1.4 1.48 0 .69.4 1.27.82 1.96.32.55.69 1.27.69 2.3 0 .71-.27 1.54-.64 2.69l-.84 2.8-3.15-9.56Zm3.18 10.98 2.54-7.35c.47-1.18.63-2.13.63-2.97 0-.31-.02-.59-.06-.86a8.31 8.31 0 0 1-3.11 11.18Z" />
        </svg>
      );
    case "Shopify":
      return (
        <svg viewBox="0 0 24 24" className="size-3.5 shrink-0" fill="none" aria-hidden="true">
          <path d="M16.6 7.2 15.8 5.2a1.2 1.2 0 0 0-1.1-.7h-.3a2.4 2.4 0 0 0-4.8 0h-.3a1.2 1.2 0 0 0-1.1.7L7.4 7.2H5.8L4.5 19.3a1.2 1.2 0 0 0 1.2 1.3h12.6a1.2 1.2 0 0 0 1.2-1.3L18.2 7.2h-1.6Z" fill="#0B1A3A" />
          <text x="12" y="16.2" textAnchor="middle" fontSize="8" fontWeight="800" fill="#fff" fontFamily="sans-serif">S</text>
        </svg>
      );
    case "Wix":
      return (
        <span className="text-[8.5px] font-black tracking-tight text-ink" aria-hidden="true">
          WIX
        </span>
      );
    case "Squarespace":
      return (
        <svg viewBox="0 0 24 24" className="size-3.5 shrink-0 text-ink" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M15.5 7.5a3.5 3.5 0 0 0-5 0l-4 4a3.5 3.5 0 0 0 5 5l1.5-1.5" />
          <path d="M8.5 16.5a3.5 3.5 0 0 0 5 0l4-4a3.5 3.5 0 0 0-5-5L11 9" />
        </svg>
      );
    case "Webflow":
      return (
        <svg viewBox="0 0 24 24" className="size-3.5 shrink-0 text-ink" fill="currentColor" aria-hidden="true">
          <path d="M18.9 6.5 15.6 17.5h-3.1l-1.5-5.3-2.4 5.3H5.4L3 6.5h3.1l1.2 5.6L9.7 6.5h2.6l1.4 5.6 1.8-5.6h3.4Z" />
        </svg>
      );
    default:
      return null;
  }
}

const WhyTeam = ({ d, statValue, statLabel, onCtaClick }: { d: ServiceDetails; statValue: string; statLabel: string; onCtaClick?: () => void }) => {
  return (
    <section className={cn("bg-white", SECTION)}>
      <div className={cn(WRAP, "grid gap-5 lg:grid-cols-[1.1fr_1fr] lg:gap-6")}>
        {/* Row 1: the 3D scene beside the pitch */}
        <Reveal>
          <SceneTile d={d} />
        </Reveal>
        <Reveal delay={0.05} className="flex flex-col justify-center rounded-[28px] bg-mist p-7 sm:p-9">
          <Heading lead={d.whyHeading.lead} accent={d.whyHeading.accent} />
          <p className="mt-4 max-w-[34rem] text-[16px] font-light leading-relaxed text-ui-600">{d.whyDescription}</p>
          <div className="mt-7">
            <PillCta label={d.whyCta} href={d.whyCtaHref} onCtaClick={onCtaClick} />
          </div>
        </Reveal>

        {/* Row 2: the headline numbers beside the skills */}
        <div className="grid grid-cols-2 gap-5">
          <Reveal delay={0.1}>
            <div className="flex h-full min-h-[11rem] flex-col justify-between rounded-[24px] bg-gradient-to-br from-aqua-soft to-aqua p-6 text-ink-deep shadow-[0_24px_44px_-28px_rgba(7,20,46,0.5)]">
              <span className="flex size-10 items-center justify-center rounded-full bg-ink text-aqua">
                <Check className="size-5" strokeWidth={3} />
              </span>
              <div>
                <p className="text-[clamp(2.2rem,3.6vw,3.2rem)] font-bold leading-none tracking-[-0.04em]">{statValue}</p>
                <p className="mt-1.5 text-[13.5px] font-medium leading-snug">{statLabel}</p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.18}>
            <div className="flex h-full min-h-[11rem] flex-col justify-between rounded-[24px] bg-paper p-6 shadow-[0_24px_44px_-28px_rgba(11,26,58,0.4)] ring-1 ring-ui-200/70">
              <span className="flex gap-0.5" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="size-[18px] fill-marble-amber text-marble-amber" />
                ))}
              </span>
              <div>
                <p className="text-[clamp(2.2rem,3.6vw,3.2rem)] font-bold leading-none tracking-[-0.04em] text-ink">
                  4.9<span className="ml-1 text-[0.4em] font-medium tracking-normal text-ui-500">/ 5.0</span>
                </p>
                <p className="mt-1.5 text-[13.5px] font-medium leading-snug text-ui-600">{d.ratingLabel}</p>
              </div>
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.15}>
          <div className="flex h-full flex-col justify-center rounded-[24px] bg-paper p-6 shadow-[0_24px_44px_-28px_rgba(11,26,58,0.4)] ring-1 ring-ui-200/70">
            <p className="text-[15px] font-semibold text-ink">{d.skillsTitle}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {d.skills.map((skill) => (
                <li key={skill} className="inline-flex items-center gap-1.5 rounded-full bg-mist px-3.5 py-1.5 text-[12.5px] font-semibold text-ink ring-1 ring-ui-200/70">
                  <SkillPillIcon skill={skill} />
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

/* ---------- C. Four built-in features ---------- */

const Features = ({ d }: { d: ServiceDetails }) => {
  const reduce = usePrefersReducedMotion();
  return (
    <section className={cn("bg-ui-50", SECTION)}>
      <div className={WRAP}>
        <Reveal className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-12">
          <Heading lead={d.featuresHeading.lead} accent={d.featuresHeading.accent} />
          <p className="max-w-[24rem] text-[15.5px] font-light leading-relaxed text-ui-600">{d.featuresIntro}</p>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {d.features.map((f, i) => {
            const t = tone(f.tone);
            const Icon = f.icon;
            return (
              <Reveal key={f.title} delay={i * 0.08}>
                <TiltCard range={5}>
                  <motion.div
                    initial="rest"
                    whileHover="hover"
                    className="group relative flex h-full min-h-[19rem] flex-col justify-end overflow-hidden rounded-[26px] p-6 shadow-[0_28px_52px_-32px_rgba(11,26,58,0.5)]"
                    style={{ background: `linear-gradient(160deg, ${t.stage[0]}, ${t.stage[1]})` }}
                  >
                    {/* The icon, drawn large and lifted off the card */}
                    <motion.span
                      aria-hidden="true"
                      className="absolute -right-4 -top-3 [transform:translateZ(30px)]"
                      style={{ color: t.accent }}
                      variants={{ rest: { rotate: -8, scale: 1 }, hover: { rotate: 0, scale: 1.08 } }}
                      transition={{ type: "spring", stiffness: 160, damping: 14 }}
                    >
                      <motion.span
                        className="block opacity-30"
                        animate={reduce ? undefined : { y: [0, -8, 0] }}
                        transition={{ duration: 5 + i * 0.5, repeat: Infinity, ease: "easeInOut" }}
                      >
                        <Icon className="size-40" strokeWidth={1.1} />
                      </motion.span>
                    </motion.span>
                    <span
                      className="relative mb-auto flex size-11 items-center justify-center rounded-xl bg-white shadow-[0_14px_22px_-12px_rgba(7,20,46,0.4)] [transform:translateZ(46px)]"
                      style={{ color: t.accent }}
                    >
                      <Icon className="size-[22px]" strokeWidth={2} />
                    </span>
                    <h3 className="relative mt-16 text-[1.3rem] font-semibold leading-snug tracking-[-0.015em] text-ink [transform:translateZ(18px)]">{f.title}</h3>
                    <p className="relative mt-2 text-[14.5px] font-light leading-relaxed text-ink/75">{f.description}</p>
                  </motion.div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

/* ---------- D. Three easy steps ---------- */

const STEP_MS = 4200;

const Steps = ({ d }: { d: ServiceDetails }) => {
  const reduce = usePrefersReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const [active, setActive] = useState(0);
  const [hold, setHold] = useState(false);
  const { rotateX, rotateY, handlers, reduce: tiltReduce } = useTilt(5, { stiffness: 80, damping: 18 });
  const v = d.stepsVisual;

  // Advance on a timer while visible and not hovered; reduced motion leaves the choice to the visitor.
  useEffect(() => {
    if (reduce || hold || !inView) return;
    const id = window.setTimeout(() => setActive((n) => (n + 1) % d.steps.length), STEP_MS);
    return () => window.clearTimeout(id);
  }, [active, hold, inView, reduce, d.steps.length]);

  return (
    <section id="how-it-works" className={cn("scroll-mt-24 overflow-x-clip bg-white", SECTION)}>
      <div ref={ref} className={cn(WRAP, "grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16")}>
        {/* The workspace card, which follows the active step */}
        <div className="relative [perspective:1400px]" {...handlers}>
          <motion.div
            style={{ rotateX: tiltReduce ? 0 : rotateX, rotateY: tiltReduce ? 0 : rotateY, transformStyle: "preserve-3d" }}
            className="relative mx-auto w-full max-w-[34rem]"
          >
            <div aria-hidden="true" className="absolute -inset-x-4 inset-y-6 rounded-[36px] bg-aqua/30 blur-2xl [transform:translateZ(-60px)]" />
            <motion.div
              key={active}
              initial={reduce ? false : { opacity: 0, y: 10, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="absolute -right-3 -top-5 z-10 inline-flex items-center gap-2 rounded-2xl bg-white px-4 py-2.5 text-[13px] font-semibold text-ink shadow-[0_22px_30px_-14px_rgba(7,20,46,0.55)] [transform:translateZ(70px)] sm:-right-6"
            >
              <span className="flex size-5 items-center justify-center rounded-full bg-aqua text-ink-deep">
                <Check className="size-3" strokeWidth={3.2} />
              </span>
              {v.rows[active].label}
            </motion.div>
            <div className="relative rounded-[30px] bg-white p-6 text-ink ring-1 ring-ui-200/90 shadow-[0_32px_64px_-24px_rgba(11,26,58,0.18)] sm:p-8">
              <div className="flex items-center justify-between gap-3">
                <span className="rounded-full bg-ui-100 px-4 py-2 text-[13px] font-semibold text-ink ring-1 ring-ui-200/80">{v.title}</span>
                <span className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1.5 text-[12px] font-semibold text-brand-700">
                  <span className="size-1.5 animate-pulse rounded-full bg-brand-600 motion-reduce:animate-none" />
                  {v.status}
                </span>
              </div>

              <p className="mt-9 text-[13px] text-ui-500">{v.metricLabel}</p>
              <p className="mt-1 text-[clamp(2.6rem,5vw,4rem)] font-bold leading-none tracking-[-0.04em] text-ink">{v.metricValue}</p>

              <ul className="mt-8 space-y-2.5">
                {v.rows.map((row, i) => {
                  const done = i < active;
                  const on = i === active;
                  return (
                    <motion.li
                      key={row.label}
                      animate={reduce ? undefined : { y: on ? -3 : 0, scale: on ? 1.02 : 1 }}
                      transition={{ type: "spring", stiffness: 260, damping: 24 }}
                      className={cn(
                        "flex items-center justify-between gap-3 rounded-2xl px-4 py-3.5 text-[14px] transition-colors duration-300",
                        on ? "bg-brand-50/80 ring-1 ring-brand-300" : "bg-ui-50/80"
                      )}
                      style={{ transform: on ? "translateZ(24px)" : undefined }}
                    >
                      <span className="flex items-center gap-3 font-medium text-ink">
                        <span
                          className={cn(
                            "flex size-6 items-center justify-center rounded-full transition-colors duration-300",
                            done ? "bg-brand-emerald text-white" : on ? "bg-brand-600 text-white" : "bg-ui-200 text-transparent"
                          )}
                        >
                          <Check className="size-3.5" strokeWidth={3.2} />
                        </span>
                        {row.label}
                      </span>
                      <span className={cn("text-[12.5px] tabular-nums", on ? "font-semibold text-brand-700" : "text-ui-500")}>{row.value}</span>
                    </motion.li>
                  );
                })}
              </ul>
            </div>
          </motion.div>
        </div>

        {/* The steps */}
        <div onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}>
          <Reveal>
            <Heading lead={d.stepsHeading.lead} accent={d.stepsHeading.accent} />
            <p className="mt-3 max-w-[32rem] text-[15.5px] font-light leading-relaxed text-ui-600">{d.stepsIntro}</p>
          </Reveal>

          <ol className="mt-8 space-y-3" role="tablist" aria-label={d.stepsHeading.lead}>
            {d.steps.map((s, i) => {
              const on = i === active;
              const Icon = s.icon;
              return (
                <li key={s.title}>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={on}
                    onClick={() => setActive(i)}
                    className={cn(
                      "relative flex w-full cursor-pointer items-start gap-4 overflow-hidden rounded-2xl p-4 text-left outline-none transition-all duration-300 focus-visible:ring-2 focus-visible:ring-ink sm:p-5",
                      on ? "bg-white shadow-[0_24px_44px_-26px_rgba(11,26,58,0.45)]" : "hover:bg-white/60"
                    )}
                  >
                    <span
                      className={cn(
                        "flex size-12 shrink-0 items-center justify-center rounded-2xl transition-colors duration-300",
                        on ? "bg-ink text-aqua" : "bg-white text-ink ring-1 ring-ui-200"
                      )}
                    >
                      <Icon className="size-[22px]" strokeWidth={2} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center gap-2.5">
                        <span className="text-[12.5px] font-semibold tabular-nums text-ui-500">{i + 1}</span>
                        <span className="text-[17px] font-semibold tracking-[-0.01em] text-ink">{s.title}</span>
                      </span>
                      <span className={cn("mt-1.5 block text-[14.5px] font-light leading-relaxed transition-colors duration-300", on ? "text-ui-600" : "text-ui-500")}>
                        {s.description}
                      </span>
                    </span>
                    {on && !reduce && !hold && (
                      <span
                        key={active}
                        aria-hidden="true"
                        className="step-progress absolute inset-x-0 bottom-0 h-0.5 origin-left bg-brand-600"
                        style={{ "--step-ms": `${STEP_MS}ms` } as React.CSSProperties}
                      />
                    )}
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
};

/* ---------- Export ---------- */

/** The four detail sections that follow the capabilities block on every sub-service page. */
export default function ServiceDetailSections({
  details,
  statValue,
  statLabel,
  onCtaClick,
}: {
  details: ServiceDetails;
  /** The page's headline number, reused in the bento so it never drifts from the hero. */
  statValue: string;
  statLabel: string;
  onCtaClick?: () => void;
}) {
  return (
    <>
      <Essentials d={details} onCtaClick={onCtaClick} />
      <WhyTeam d={details} statValue={statValue} statLabel={statLabel} onCtaClick={onCtaClick} />
      <Features d={details} />
      <Steps d={details} />
    </>
  );
}

/* ---------- Closing call to action ---------- */

const SLOTS = ["Today", "Tomorrow", "This week"] as const;

/** Splits the last word off a heading so it can be set in the serif italic used across the site. */
const splitLast = (text: string): [string, string] => {
  const i = text.lastIndexOf(" ");
  return i < 0 ? ["", text] : [text.slice(0, i + 1), text.slice(i + 1)];
};

/** A lit grid floor receding to the horizon; the lines drift toward the viewer. */
const HorizonGrid = () => {
  const reduce = usePrefersReducedMotion();
  const line = "color-mix(in srgb, var(--color-brand-blue) 16%, transparent)";
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] overflow-hidden [mask-image:linear-gradient(to_top,#000_10%,transparent_92%)] [perspective:360px]"
    >
      <motion.div
        className="absolute -inset-x-[100%] bottom-0 h-[220%] origin-bottom"
        style={{
          transform: "rotateX(74deg)",
          backgroundImage: `linear-gradient(${line} 1px, transparent 1px), linear-gradient(90deg, ${line} 1px, transparent 1px)`,
          backgroundSize: "56px 56px",
        }}
        animate={reduce ? undefined : { backgroundPositionY: ["0px", "56px"] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: "linear" }}
      />
    </div>
  );
};

/**
 * The closing call to action on every sub-service page: a dark panel over a lit grid floor, with
 * a tilting "strategy call" card whose slots invite the visitor to book. Any slot or button opens
 * the contact form, so nothing here promises a time the team has not confirmed.
 */
export function ServiceCta({
  title,
  description,
  buttonText,
  buttonHref: _buttonHref,
  onCtaClick,
}: {
  title: string;
  description: string;
  buttonText: string;
  buttonHref?: string;
  onCtaClick?: () => void;
}) {
  const reduce = usePrefersReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const [slot, setSlot] = useState(0);
  const [hold, setHold] = useState(false);
  const { rotateX, rotateY, handlers, reduce: tiltReduce } = useTilt(7, { stiffness: 90, damping: 18 });
  const [lead, accent] = splitLast(title);

  // The highlighted slot moves along while the card is on screen, as a hint that it can be picked.
  useEffect(() => {
    if (reduce || hold || !inView) return;
    const id = window.setTimeout(() => setSlot((n) => (n + 1) % SLOTS.length), 2400);
    return () => window.clearTimeout(id);
  }, [slot, hold, inView, reduce]);

  return (
    <section id="product-cta" className="scroll-mt-24 bg-white px-4 pb-16 pt-6 sm:px-6 md:pb-24 lg:px-8">
      <div className={WRAP}>
        <Reveal>
          <div
            ref={ref}
            className="relative isolate overflow-hidden rounded-[32px] bg-gradient-to-br from-white via-sky-top/45 to-aqua-mist px-6 py-12 text-ink ring-1 ring-ui-200/90 shadow-[0_32px_70px_-28px_rgba(11,26,58,0.16)] sm:px-12 sm:py-16 lg:rounded-[40px] lg:px-16 lg:py-20"
          >
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[radial-gradient(55%_60%_at_82%_30%,rgba(37,99,235,0.08),transparent_70%),radial-gradient(45%_50%_at_8%_100%,rgba(6,182,212,0.1),transparent_70%)]" />
            <HorizonGrid />

            <div className="relative grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
              {/* Copy and actions */}
              <div>
                <h2 className="max-w-[14em] text-balance text-[clamp(2.1rem,4.2vw,3.9rem)] font-light leading-[1.04] tracking-[-0.035em] text-ink">
                  {lead}
                  <em className="font-hero-serif text-[1.12em] font-normal italic tracking-[-0.02em] text-brand-600">{accent}</em>
                </h2>
                <p className="mt-5 max-w-[34rem] text-[16px] font-light leading-relaxed text-ui-600">{description}</p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                  {onCtaClick && (
                    <button
                      type="button"
                      onClick={onCtaClick}
                      className={cn(button.primary, "group cursor-pointer")}
                    >
                      {buttonText}
                      <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </button>
                  )}
                  <Link
                    href="/services"
                    className={button.secondary}
                  >
                    All services
                  </Link>
                </div>

                <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[14px] text-ui-700">
                  {["Free 20-minute strategy call", "Quote within 24 hours"].map((t) => (
                    <li key={t} className="flex items-center gap-2">
                      <span className="flex size-5 items-center justify-center rounded-full bg-brand-600 text-white">
                        <Check className="size-3" strokeWidth={3.2} />
                      </span>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>

              {/* The strategy-call card */}
              <div className="relative [perspective:1400px]" {...handlers} onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
                <motion.div
                  style={{ rotateX: tiltReduce ? 0 : rotateX, rotateY: tiltReduce ? 0 : rotateY, transformStyle: "preserve-3d" }}
                  className="relative mx-auto w-full max-w-[26rem]"
                >
                  {/* Two sheets behind it give the card depth */}
                  <div aria-hidden="true" className="absolute inset-0 rounded-[28px] border border-ui-200/80 bg-white/70 [transform:translateZ(-50px)_translate(18px,20px)_rotate(3deg)]" />
                  <div aria-hidden="true" className="absolute inset-0 rounded-[28px] border border-brand-200/70 bg-brand-50/70 [transform:translateZ(-100px)_translate(34px,38px)_rotate(6deg)]" />

                  <div className="relative rounded-[28px] bg-white p-6 text-ink shadow-[0_40px_60px_-28px_rgba(0,0,0,0.7)] sm:p-7">
                    <div className="flex items-center gap-3.5">
                      <span className="flex size-12 items-center justify-center rounded-2xl bg-ink text-aqua">
                        <PhoneCall className="size-5" />
                      </span>
                      <div className="leading-tight">
                        <p className="text-[17px] font-semibold tracking-[-0.01em]">Free strategy call</p>
                        <p className="mt-0.5 text-[13px] text-ui-500">20 minutes with the AiMT team</p>
                      </div>
                    </div>

                    <p className="mb-2.5 mt-6 text-[13px] font-medium text-ui-600">When suits you?</p>
                    <div className="grid grid-cols-3 gap-2" role="group" aria-label="Preferred time">
                      {SLOTS.map((label, i) => {
                        const on = i === slot;
                        const slotClass = cn(
                          "flex h-12 cursor-pointer items-center justify-center gap-1.5 rounded-xl text-[13.5px] font-semibold outline-none transition-all duration-300 focus-visible:ring-2 focus-visible:ring-ink",
                          on ? "-translate-y-0.5 bg-ink text-white shadow-[0_14px_20px_-12px_rgba(7,20,46,0.7)]" : "bg-mist text-ink hover:bg-steel"
                        );
                        return onCtaClick ? (
                          <button
                            key={label}
                            type="button"
                            onClick={onCtaClick}
                            onMouseEnter={() => setSlot(i)}
                            className={slotClass}
                          >
                            {on && <CalendarCheck className="size-4 text-aqua" />}
                            {label}
                          </button>
                        ) : (
                          <a
                            key={label}
                            href="tel:+919677331991"
                            onMouseEnter={() => setSlot(i)}
                            className={slotClass}
                          >
                            {on && <CalendarCheck className="size-4 text-aqua" />}
                            {label}
                          </a>
                        );
                      })}
                    </div>

                    <Link
                      href="/contact#contact-form"
                      className={cn(button.primary, "group mt-5 w-full")}
                    >
                      Book this call
                      <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </Link>
                  </div>

                  {/* Floats in front of the card */}
                  <motion.div
                    animate={reduce ? undefined : { y: [0, -7, 0] }}
                    transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute -right-3 -top-5 z-10 inline-flex items-center gap-2 rounded-2xl bg-ink px-4 py-2.5 text-[13px] font-semibold text-white shadow-[0_22px_30px_-14px_rgba(0,0,0,0.7)] ring-1 ring-white/15 [transform:translateZ(80px)] sm:-right-7"
                  >
                    <span className="flex size-6 items-center justify-center rounded-full bg-marble-amber text-ink-deep">
                      <Zap className="size-3.5" strokeWidth={2.6} />
                    </span>
                    Quote in 24h
                  </motion.div>
                </motion.div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Layers: cards that stack as you scroll ---------- */

/** Height of a folder tab, and how far each pinned card sits below the one before, in rem. */
const TAB = 2.7;
const STEP = 3.4;

/** Counts a figure up from zero the first time it is seen; any prefix or suffix stays put. */
const Count = ({ value, active }: { value: string; active: boolean }) => {
  const reduce = usePrefersReducedMotion();
  const m = value.match(/^([^\d]*)(\d+(?:\.\d+)?)(.*)$/);
  const target = m ? parseFloat(m[2]) : 0;
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!m || reduce || !active) return;
    const c = animate(0, target, { duration: 1.4, ease: EASE, onUpdate: setN });
    return () => c.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, reduce, target]);

  if (!m) return <>{value}</>;
  const decimals = (m[2].split(".")[1] || "").length;
  return (
    <>
      {m[1]}
      {(reduce ? target : n).toFixed(decimals)}
      {m[3]}
    </>
  );
};

const LayerCard = ({ layer, i, n, progress, onCtaClick }: { layer: ServiceLayer; i: number; n: number; progress: MotionValue<number>; onCtaClick?: () => void }) => {
  const reduce = usePrefersReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { amount: 0.35, once: true });
  const t = tone(layer.tone);
  const Icon = layer.icon;
  // As the next card slides over this one, this one settles back a little
  const scale = useTransform(progress, [(i + 0.45) / n, (i + 1) / n], [1, 0.955]);
  const { rotateX, rotateY, handlers, reduce: tiltReduce } = useTilt(6, { stiffness: 90, damping: 18 });
  // The cards only pin and stack on large screens; below that they simply follow one another
  const [stacks, setStacks] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const sync = () => setStacks(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  const settle = !reduce && stacks && i < n - 1;

  return (
    <motion.div
      ref={ref}
      className="relative origin-top lg:sticky"
      style={{ top: `calc(5.25rem + ${i * STEP}rem)`, zIndex: i + 1, paddingTop: `${TAB}rem`, scale: settle ? scale : 1, ["--layer" as string]: t.stage[0] }}
    >
      {/* The folder tab, with curved joins into the card */}
      <div
        className="absolute left-6 top-0 flex items-center rounded-t-[1.1rem] bg-[var(--layer)] px-6 text-[15px] font-semibold text-ink sm:left-10"
        style={{ height: `${TAB}rem` }}
      >
        {layer.tab}
        <span aria-hidden="true" className="absolute bottom-0 -left-4 size-4" style={{ background: "radial-gradient(circle at 0 0, transparent 1rem, var(--layer) calc(1rem + 0.5px))" }} />
        <span aria-hidden="true" className="absolute -right-4 bottom-0 size-4" style={{ background: "radial-gradient(circle at 100% 0, transparent 1rem, var(--layer) calc(1rem + 0.5px))" }} />
      </div>

      <div
        className="grid gap-6 overflow-hidden rounded-[32px] p-5 shadow-[0_30px_60px_-34px_rgba(11,26,58,0.5)] sm:p-8 lg:min-h-[31rem] lg:grid-cols-[1.02fr_0.98fr] lg:gap-10 lg:p-10"
        style={{ background: `linear-gradient(180deg, ${t.stage[0]}, ${t.stage[1]})` }}
      >
        {/* Words and the headline figure */}
        <div className="flex flex-col justify-between gap-10 lg:py-2">
          <h3 className="max-w-[17em] text-balance text-[clamp(1.55rem,2.5vw,2.5rem)] font-medium leading-[1.12] tracking-[-0.03em] text-ink">{layer.heading}</h3>
          <div>
            <p className="flex items-end gap-3 text-ink">
              <span className="text-[clamp(3.8rem,7vw,6.5rem)] font-medium leading-[0.85] tracking-[-0.05em] tabular-nums">
                <Count value={layer.big} active={seen} />
              </span>
              <span className="max-w-[10rem] pb-1 text-[16px] font-medium leading-tight text-ink/80">{layer.bigLabel}</span>
            </p>
            {layer.ctaHref ? (
              <Link href={layer.ctaHref} className={cn(button.primary, "mt-8")}>
                {layer.cta}
                <ArrowUpRight className="size-[18px]" strokeWidth={2.2} aria-hidden="true" />
              </Link>
            ) : onCtaClick ? (
              <button type="button" onClick={onCtaClick} className={cn(button.primary, "mt-8 cursor-pointer")}>
                {layer.cta}
                <ArrowUpRight className="size-[18px]" strokeWidth={2.2} aria-hidden="true" />
              </button>
            ) : (
              <a href="tel:+919677331991" className={cn(button.primary, "mt-8")}>
                {layer.cta}
                <ArrowUpRight className="size-[18px]" strokeWidth={2.2} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        {/* The panel: a lit surface with a 3D object and a live-looking card */}
        <div className="relative min-h-[21rem] [perspective:1200px]" {...handlers}>
          <motion.div
            style={{ rotateX: tiltReduce ? 0 : rotateX, rotateY: tiltReduce ? 0 : rotateY, transformStyle: "preserve-3d" }}
            className="relative h-full min-h-[21rem] overflow-visible rounded-[26px]"
          >
            <div
              className="absolute inset-0 rounded-[26px] shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]"
              style={{ background: `radial-gradient(70% 60% at 30% 18%, rgba(255,255,255,0.55), transparent 70%), linear-gradient(165deg, ${t.stage[1]}, ${t.accent})` }}
            />
            {/* A glossy sphere behind, and the tile in front of it */}
            <motion.span
              aria-hidden="true"
              className="absolute right-[10%] top-[8%] size-24 rounded-full opacity-90 [transform:translateZ(20px)] sm:size-28"
              style={{ background: ballBackground(t.accent) }}
              animate={reduce ? undefined : { y: [0, 10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.span
              className="absolute right-[18%] top-[10%] flex size-28 items-center justify-center rounded-[2rem] bg-gradient-to-br from-white to-white/70 shadow-[0_34px_40px_-18px_rgba(7,20,46,0.55)] [transform:translateZ(80px)] sm:size-36"
              style={{ color: t.accent }}
              initial={{ rotate: -10 }}
              animate={reduce ? { rotate: -10 } : { rotate: [-10, -4, -10], y: [0, -12, 0] }}
              transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <Icon className="size-14 sm:size-[4.5rem]" strokeWidth={1.4} />
            </motion.span>

            <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-white/90 p-5 shadow-[0_24px_40px_-22px_rgba(7,20,46,0.5)] backdrop-blur-md [transform:translateZ(40px)] sm:inset-x-8 sm:bottom-8 lg:max-w-[23rem]">
              <div className="flex items-center justify-between text-[11.5px] font-semibold uppercase tracking-[0.12em] text-ink/60">
                <span>{layer.panelTag}</span>
                <span className="flex items-center gap-1.5 text-ink/80">
                  <span className="size-2 rounded-full bg-marble-mint" />
                  {layer.panelStatus}
                </span>
              </div>
              <p className="mt-2 text-[17px] font-semibold leading-snug tracking-[-0.01em] text-ink">{layer.panelTitle}</p>
              <ul className="mt-3">
                {layer.rows.map((r) => (
                  <li key={r.label} className="flex items-center justify-between gap-4 border-t border-ink/10 py-2.5 text-[14px]">
                    <span className="text-ink/60">{r.label}</span>
                    <span className="text-right font-semibold text-ink">{r.value}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

/** The layered cards that follow the hero: each service's detail, one coloured card over the next as you scroll. */
export function ServiceLayers({ details, onCtaClick }: { details: ServiceDetails; onCtaClick?: () => void }) {
  const stackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: stackRef, offset: ["start start", "end end"] });
  const n = details.layers.length;

  return (
    <section id="service-layers" className={cn("scroll-mt-24 bg-mist", SECTION)}>
      <div className={WRAP}>
        <Reveal className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-12">
          <Heading lead={details.layersHeading.lead} accent={details.layersHeading.accent} />
          <p className="max-w-[24rem] text-[15.5px] font-light leading-relaxed text-ui-600">{details.layersIntro}</p>
        </Reveal>

        <div ref={stackRef} className="flex flex-col gap-10 lg:gap-16">
          {details.layers.map((layer, i) => (
            <LayerCard key={layer.tab} layer={layer} i={i} n={n} progress={scrollYProgress} onCtaClick={onCtaClick} />
          ))}
        </div>
      </div>
    </section>
  );
}
