"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, animate, motion, useInView } from "framer-motion";
import { ArrowUpRight, type LucideIcon } from "lucide-react";
import { usePrefersReducedMotion, useTilt } from "@/lib/useTilt";
import { tone, type ToneName } from "@/lib/palette";
import { button } from "@/lib/buttonStyles";
import { cn } from "@/lib/utils";
import { DOTS_PATH, MAP_VIEWBOX, PLACES, toPercent } from "@/components/spotlight/worldMap";

const EASE = [0.16, 1, 0.3, 1] as const;
const TONES: ToneName[] = ["blue", "violet", "amber", "teal", "rose", "sky"];

const SECTION = "px-4 py-16 sm:px-6 md:py-24 lg:px-8";
const WRAP = "mx-auto max-w-[1320px]";

/* ---------- Types ---------- */

export type ShowcaseTab = {
  tab: string;
  tone: ToneName;
  /** The explanation shown when the tab is open */
  heading: string;
  /** The headline figure on the device screen and what it counts */
  big: string;
  bigLabel: string;
  cta: string;
  icon: LucideIcon;
  /** The device screen: a small header, a title and three label/value rows */
  panelTag: string;
  panelStatus: string;
  panelTitle: string;
  rows: [{ label: string; value: string }, { label: string; value: string }, { label: string; value: string }];
};

export type ProductStat = { value: string; label: string };
export type ProductBenefit = { title: string; description: string; image: string };
export type ProductStep = { title: string; description: string; icon: LucideIcon };

/* ---------- Shared bits ---------- */

/** Section heading in the site's voice: light sans, with the last words in the serif italic. */
const Heading = ({ lead, accent, light, center }: { lead: string; accent: string; light?: boolean; center?: boolean }) => (
  <h2
    className={cn(
      "max-w-[16em] text-balance text-[clamp(2rem,3.8vw,3.3rem)] font-light leading-[1.06] tracking-[-0.03em]",
      light ? "text-white" : "text-ink",
      center && "mx-auto text-center"
    )}
  >
    {lead}{" "}
    <em className={cn("font-hero-serif text-[1.12em] font-normal italic tracking-[-0.02em]", light ? "text-aqua-pale" : "text-tone-blue")}>
      {accent}
    </em>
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

/** A card that turns a few degrees toward the pointer; its children can sit at different depths. */
export const TiltCard = ({ className, children, range = 5 }: { className?: string; children: ReactNode; range?: number }) => {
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

const stage = (name: ToneName) => {
  const t = tone(name);
  return { background: `linear-gradient(145deg, ${t.stage[0]}, ${t.stage[1]})`, color: t.accent };
};

/** A number that counts up once it scrolls into view. Values that hold no digits are shown as they are. */
export function CountUp({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = usePrefersReducedMotion();
  const [shown, setShown] = useState(value);

  useEffect(() => {
    if (!inView || reduce) return;
    const m = /^([^\d]*)(\d[\d,]*\.?\d*)(.*)$/.exec(value);
    if (!m) return;
    const [, prefix, num, suffix] = m;
    const target = parseFloat(num.replace(/,/g, ""));
    const decimals = (num.split(".")[1] ?? "").length;
    const grouped = num.includes(",");
    const controls = animate(0, target, {
      duration: 1.4,
      ease: EASE,
      onUpdate: (v) => {
        const text = grouped ? Math.round(v).toLocaleString("en-US") : v.toFixed(decimals);
        setShown(`${prefix}${text}${suffix}`);
      },
    });
    return () => controls.stop();
  }, [inView, reduce, value]);

  return (
    <span ref={ref} className={className}>
      {shown}
    </span>
  );
}

/** A solid CSS cube that turns slowly, with an icon on every face. */
function Cube({
  size,
  icon: Icon,
  toneName,
  className,
  z,
  duration = 22,
  reverse,
  reduced,
}: {
  size: number;
  icon: LucideIcon;
  toneName: ToneName;
  className: string;
  z: number;
  duration?: number;
  reverse?: boolean;
  reduced: boolean;
}) {
  const half = size / 2;
  const faces = ["rotateY(0deg)", "rotateY(90deg)", "rotateY(180deg)", "rotateY(-90deg)", "rotateX(90deg)", "rotateX(-90deg)"];
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute", className)}
      style={{ width: size, height: size, transform: reduced ? undefined : `translateZ(${z}px)`, perspective: 900 }}
    >
      <motion.div
        className="relative size-full [transform-style:preserve-3d]"
        initial={{ rotateX: -22, rotateY: reduced ? 28 : 0 }}
        animate={reduced ? undefined : { rotateX: -22, rotateY: reverse ? -360 : 360 }}
        transition={{ rotateY: { duration, repeat: Infinity, ease: "linear" }, rotateX: { duration: 0 } }}
      >
        {faces.map((face) => (
          <span
            key={face}
            className="absolute inset-0 flex items-center justify-center rounded-[18%] border border-white/70 shadow-[inset_0_0_18px_rgba(255,255,255,0.55)]"
            style={{ ...stage(toneName), transform: `${face} translateZ(${half}px)`, backfaceVisibility: "hidden" }}
          >
            <Icon className="size-[46%]" strokeWidth={1.7} />
          </span>
        ))}
      </motion.div>
    </div>
  );
}

/* ---------- 1. The 3D product showcase ---------- */

const TAB_MS = 6000;
const BARS = [38, 62, 46, 78, 58, 92];

/** The screen of the device: it flips to the next tab's content. */
function Screen({ tab }: { tab: ShowcaseTab }) {
  const Icon = tab.icon;
  return (
    <div className="overflow-hidden rounded-[26px] bg-white ring-1 ring-ui-200">
      <div className="flex items-center gap-1.5 border-b border-ui-200 bg-ui-50 px-4 py-3">
        <span className="size-2.5 rounded-full bg-window-close" />
        <span className="size-2.5 rounded-full bg-window-minimise" />
        <span className="size-2.5 rounded-full bg-window-zoom" />
        <span className="ml-3 h-5 flex-1 rounded-full bg-ui-100" />
      </div>
      <div className="p-6">
        <div className="flex items-center justify-between text-[11px] font-semibold tracking-[0.12em] text-ui-500">
          <span className="flex items-center gap-2">
            <span className="flex size-7 items-center justify-center rounded-lg" style={stage(tab.tone)}>
              <Icon className="size-4" strokeWidth={2} />
            </span>
            {tab.panelTag}
          </span>
          <span className="flex items-center gap-1.5 text-ui-600">
            <span className="size-2 rounded-full bg-brand-emerald" />
            {tab.panelStatus}
          </span>
        </div>
        <p className="mt-5 text-[1.15rem] font-medium tracking-[-0.01em] text-ink">{tab.panelTitle}</p>

        <div className="mt-5 flex items-end justify-between gap-4 rounded-2xl bg-mist px-5 py-4">
          <div>
            <CountUp value={tab.big} className="block text-[2.6rem] font-semibold leading-none tracking-[-0.04em] text-ink" />
            <span className="mt-2 block max-w-[11rem] text-[12px] leading-snug text-ui-600">{tab.bigLabel}</span>
          </div>
          <div className="flex h-16 items-end gap-1.5" aria-hidden="true">
            {BARS.map((h, i) => (
              <motion.span
                key={i}
                className="w-2.5 origin-bottom rounded-t-md"
                style={{ height: `${h}%`, background: tone(tab.tone).accent, opacity: 0.35 + i * 0.12 }}
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ duration: 0.6, delay: 0.1 + i * 0.06, ease: EASE }}
              />
            ))}
          </div>
        </div>

        <ul className="mt-4 divide-y divide-ui-100">
          {tab.rows.map((r) => (
            <li key={r.label} className="flex items-center justify-between py-2.5 text-[13px]">
              <span className="text-ui-500">{r.label}</span>
              <span className="font-medium text-ink">{r.value}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function ProductShowcase({ heading, intro, tabs }: { heading: { lead: string; accent: string }; intro: string; tabs: ShowcaseTab[] }) {
  const reduce = usePrefersReducedMotion();
  const { rotateX, rotateY, handlers } = useTilt(7, { stiffness: 70, damping: 18 });
  const [active, setActive] = useState(0);

  // Move to the next tab on its own; picking a tab restarts the timer.
  useEffect(() => {
    if (reduce) return;
    const id = window.setTimeout(() => setActive((i) => (i + 1) % tabs.length), TAB_MS);
    return () => window.clearTimeout(id);
  }, [active, reduce, tabs.length]);

  const tab = tabs[active];

  return (
    <section id="how" className={cn(SECTION, "relative scroll-mt-20 overflow-hidden bg-gradient-to-b from-white via-mist/70 to-white")}>
      <div className={cn(WRAP, "grid items-center gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16")}>
        <div>
          <Reveal>
            <Heading lead={heading.lead} accent={heading.accent} />
            <p className="mt-5 max-w-[30rem] text-[16px] leading-relaxed text-ui-600">{intro}</p>
          </Reveal>

          <div role="tablist" aria-label="Product capabilities" className="mt-8 space-y-2.5">
            {tabs.map((t, i) => {
              const on = i === active;
              const TabIcon = t.icon;
              return (
                <button
                  key={t.tab}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => setActive(i)}
                  className={cn(
                    "relative block w-full cursor-pointer overflow-hidden rounded-2xl px-4 py-3.5 text-left outline-none transition-all duration-300 focus-visible:ring-2 focus-visible:ring-ink/40",
                    on ? "bg-white shadow-[0_20px_40px_-24px_rgba(11,26,58,0.4)] ring-1 ring-ui-200" : "hover:bg-white/60"
                  )}
                >
                  <span className="flex items-center gap-3">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl" style={stage(t.tone)}>
                      <TabIcon className="size-5" strokeWidth={1.9} />
                    </span>
                    <span className="text-[1.05rem] font-medium tracking-[-0.01em] text-ink">{t.tab}</span>
                  </span>
                  <AnimatePresence initial={false}>
                    {on && (
                      <motion.span
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: EASE }}
                        className="block overflow-hidden"
                      >
                        <span className="block pb-1 pl-[3.25rem] pt-3 text-[14.5px] leading-relaxed text-ui-600">{t.heading}</span>
                        <a
                          href="tel:+919677331991"
                          onClick={(e) => e.stopPropagation()}
                          className="mb-1 ml-[3.25rem] mt-2 inline-flex items-center gap-1.5 text-[14px] font-semibold text-ink hover:text-tone-blue"
                        >
                          {t.cta}
                          <ArrowUpRight className="size-4" />
                        </a>
                      </motion.span>
                    )}
                  </AnimatePresence>
                  {on && !reduce && (
                    <motion.span
                      key={active}
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-ink"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: TAB_MS / 1000, ease: "linear" }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* The device */}
        <div className="relative mx-auto w-full max-w-[560px] py-8 [perspective:1600px]" {...handlers}>
          <motion.div
            style={{ rotateX: reduce ? 0 : rotateX, rotateY: reduce ? 0 : rotateY }}
            className="relative [transform-style:preserve-3d]"
          >
            <div className="relative [transform-style:preserve-3d] [transform:rotateY(-9deg)_rotateX(4deg)]">
              {/* The slab's thickness: two plates behind the screen */}
              <span aria-hidden="true" className="absolute inset-0 translate-x-3 translate-y-3 rounded-[26px] bg-ui-300 [transform:translateZ(-18px)]" />
              <span aria-hidden="true" className="absolute inset-0 translate-x-6 translate-y-6 rounded-[26px] bg-ui-400/70 shadow-[0_40px_60px_-24px_rgba(11,26,58,0.45)] [transform:translateZ(-36px)]" />

              <div className="relative [transform:translateZ(0)]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={tab.tab}
                    initial={reduce ? false : { opacity: 0, rotateX: -14, y: 14 }}
                    animate={{ opacity: 1, rotateX: 0, y: 0 }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, rotateX: 14, y: -10 }}
                    transition={{ duration: 0.4, ease: EASE }}
                  >
                    <Screen tab={tab} />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Floating chips and cubes at their own depth */}
              <motion.div
                animate={reduce ? undefined : { y: [0, -9, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                style={{ transform: reduce ? undefined : "translateZ(90px)" }}
                className="absolute -left-4 top-16 hidden items-center gap-2.5 rounded-xl border border-ui-200/80 bg-white px-3.5 py-2.5 shadow-[0_18px_30px_-14px_rgba(11,26,58,0.35)] sm:flex"
              >
                <span className="flex size-8 items-center justify-center rounded-lg" style={stage(tab.tone)}>
                  <tab.icon className="size-4" strokeWidth={2} />
                </span>
                <span className="leading-tight">
                  <span className="block text-[13px] font-semibold text-ink">{tab.big}</span>
                  <span className="block max-w-[8rem] truncate text-[10.5px] text-ui-500">{tab.bigLabel}</span>
                </span>
              </motion.div>
              <motion.div
                animate={reduce ? undefined : { y: [0, 8, 0] }}
                transition={{ duration: 5.6, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
                style={{ transform: reduce ? undefined : "translateZ(70px)" }}
                className="absolute -bottom-3 right-6 hidden items-center gap-2 rounded-full border border-ui-200/80 bg-white px-3.5 py-2 text-[12px] font-medium text-ink shadow-[0_18px_30px_-14px_rgba(11,26,58,0.35)] sm:flex"
              >
                <span className="size-2 rounded-full bg-brand-emerald" />
                {tab.panelStatus}
              </motion.div>
              <Cube size={64} icon={tab.icon} toneName={tab.tone} className="-right-6 -top-6 hidden sm:block" z={120} duration={20} reduced={reduce} />
              <Cube size={44} icon={tab.icon} toneName={TONES[(active + 2) % TONES.length]} className="-left-5 bottom-12 hidden sm:block" z={100} duration={26} reverse reduced={reduce} />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 2. Numbers ---------- */

export function ProductStats({ stats }: { stats: ProductStat[] }) {
  return (
    <section className="bg-white px-4 py-12 sm:px-6 md:py-16 lg:px-8">
      <div className={WRAP}>
        <Reveal>
          <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-[#EFF6FF] via-white to-[#ECFEFF] p-8 ring-1 ring-brand-100/90 shadow-[0_28px_64px_-32px_rgba(37,99,235,0.16)] sm:p-10 lg:px-12 lg:py-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 size-72 rounded-full bg-sky-top/25 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 -left-16 size-72 rounded-full bg-aqua-mist/80 blur-3xl"
            />

            <dl className="relative grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-brand-200/70">
              {stats.map((s, i) => {
                const t = tone(TONES[i % TONES.length]);
                return (
                  <div
                    key={s.label}
                    className={cn(
                      "group flex flex-col justify-between",
                      i > 0 && "lg:pl-8",
                      i < stats.length - 1 && "lg:pr-8"
                    )}
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        aria-hidden="true"
                        className="inline-flex size-3 rounded-full ring-4 ring-white shadow-sm"
                        style={{ backgroundColor: t.accent }}
                      />
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-8 rounded-full transition-all duration-300 group-hover:w-12"
                        style={{ background: `linear-gradient(90deg, ${t.stage[0]}, ${t.accent})` }}
                      />
                    </div>

                    <dt className="sr-only">{s.label}</dt>
                    <dd className="mt-5">
                      <CountUp
                        value={s.value}
                        className="block text-[clamp(2.5rem,4.2vw,3.6rem)] font-semibold leading-none tracking-[-0.04em] text-ink [font-variant-numeric:tabular-nums]"
                      />
                      <p className="mt-3.5 text-[14px] leading-relaxed text-ui-600">{s.label}</p>
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- 3. Benefits ---------- */

export function ProductBenefits({
  heading,
  intro,
  benefits,
}: {
  heading: { lead: string; accent: string };
  intro: string;
  benefits: ProductBenefit[];
}) {
  const reduce = usePrefersReducedMotion();
  return (
    <section className={SECTION}>
      <div className={WRAP}>
        <Reveal className="mx-auto max-w-[44rem] text-center">
          <Heading lead={heading.lead} accent={heading.accent} center />
          <p className="mx-auto mt-5 max-w-[34rem] text-[16px] leading-relaxed text-ui-600">{intro}</p>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b, i) => {
            const t = tone(TONES[i % TONES.length]);
            return (
              <Reveal key={b.title} delay={(i % 3) * 0.08} className="h-full">
                <TiltCard
                  range={5}
                  className="flex flex-col rounded-[28px] border border-ui-200/80 bg-white p-3 shadow-[0_24px_50px_-30px_rgba(11,26,58,0.35)]"
                >
                  <div
                    className="relative h-52 overflow-hidden rounded-[20px]"
                    style={{ background: `linear-gradient(145deg, ${t.stage[0]}, ${t.stage[1]})`, transform: reduce ? undefined : "translateZ(20px)" }}
                  >
                    <Image
                      src={b.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 95vw"
                      className="object-cover object-top"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-ink backdrop-blur-sm">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col px-3 pb-4 pt-5" style={{ transform: reduce ? undefined : "translateZ(30px)" }}>
                    <h3 className="text-[1.2rem] font-medium leading-snug tracking-[-0.015em] text-ink">{b.title}</h3>
                    <p className="mt-3 text-[14.5px] leading-relaxed text-ui-600">{b.description}</p>
                  </div>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- 4. Steps ---------- */

export function ProductSteps({ heading, intro, steps }: { heading: { lead: string; accent: string }; intro: string; steps: ProductStep[] }) {
  const reduce = usePrefersReducedMotion();
  return (
    <section className={cn(SECTION, "bg-gradient-to-b from-white via-mist/70 to-white")}>
      <div className={WRAP}>
        <Reveal className="mx-auto max-w-[44rem] text-center">
          <Heading lead={heading.lead} accent={heading.accent} center />
          <p className="mx-auto mt-5 max-w-[34rem] text-[16px] leading-relaxed text-ui-600">{intro}</p>
        </Reveal>

        <div className="relative mt-14 grid gap-6 lg:grid-cols-3">
          {/* A dotted path that runs through the steps */}
          <svg aria-hidden="true" className="pointer-events-none absolute left-[16%] right-[16%] top-[3.1rem] hidden h-2 w-[68%] lg:block" preserveAspectRatio="none" viewBox="0 0 100 2">
            <motion.line
              x1="0" y1="1" x2="100" y2="1"
              stroke="var(--color-tone-blue)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="0.1 3"
              vectorEffect="non-scaling-stroke"
              animate={reduce ? undefined : { strokeDashoffset: [0, -12] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
            />
          </svg>

          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <Reveal key={s.title} delay={i * 0.12} className="h-full">
                <TiltCard range={6} className="rounded-[28px] border border-ui-200/80 bg-white p-7 shadow-[0_24px_50px_-30px_rgba(11,26,58,0.35)]">
                  <div className="flex items-center justify-between [transform:translateZ(36px)]">
                    <span className="flex size-14 items-center justify-center rounded-2xl shadow-[0_14px_24px_-12px_rgba(11,26,58,0.35)]" style={stage(TONES[i % TONES.length])}>
                      <Icon className="size-6" strokeWidth={1.8} />
                    </span>
                    <span className="font-hero-serif text-[3.4rem] italic leading-none text-ui-200">{i + 1}</span>
                  </div>
                  <h3 className="mt-7 text-[1.3rem] font-medium tracking-[-0.015em] text-ink [transform:translateZ(22px)]">{s.title}</h3>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-ui-600 [transform:translateZ(12px)]">{s.description}</p>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- 5. Global Overview & Why Choose 3D ---------- */

export function ProductGlobalOverview({
  productName,
  description,
  stats,
  feature,
}: {
  productName: string;
  description: string;
  stats: ProductStat[];
  feature: { title: string; description: string };
}) {
  const reduce = usePrefersReducedMotion();

  return (
    <section className="bg-white px-4 py-14 sm:px-6 md:py-20 lg:px-8">
      <div className={WRAP}>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left: Title, two large numbers, narrative */}
          <Reveal className="lg:col-span-4">
            <h2 className="text-[clamp(1.9rem,3.2vw,2.7rem)] font-medium leading-[1.08] tracking-[-0.03em] text-ink">
              Built for{" "}
              <em className="font-hero-serif text-[1.12em] font-normal italic tracking-[-0.02em] text-tone-blue">
                {productName}
              </em>
            </h2>

            <dl className="mt-7 grid grid-cols-2 gap-6">
              {stats.slice(0, 2).map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd>
                    <CountUp
                      value={s.value}
                      className="block text-[clamp(2rem,3.4vw,2.9rem)] font-semibold leading-none tracking-[-0.04em] text-ink [font-variant-numeric:tabular-nums]"
                    />
                    <span className="mt-2 block text-[12.5px] leading-snug text-ui-500">{s.label}</span>
                  </dd>
                </div>
              ))}
            </dl>

            <p className="mt-6 text-[14.5px] leading-relaxed text-ui-600">{description}</p>
          </Reveal>

          {/* Center: 3D-tilting dotted world map */}
          <Reveal delay={0.08} className="lg:col-span-4">
            <TiltCard
              range={8}
              className="relative flex aspect-[4/3] items-center justify-center rounded-[28px] bg-gradient-to-br from-[#F8FBFF] to-[#EEF6FF] p-5 ring-1 ring-brand-100/80 shadow-[0_24px_50px_-28px_rgba(37,99,235,0.2)]"
            >
              <div className="relative w-full [transform:translateZ(20px)]">
                <svg viewBox={MAP_VIEWBOX} className="w-full" aria-hidden="true">
                  <path
                    d={DOTS_PATH}
                    stroke="#D4B483"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    fill="none"
                  />
                </svg>

                {PLACES.slice(0, 4).map((p, idx) => {
                  const pos = toPercent(p.lon, p.lat);
                  return (
                    <motion.span
                      key={`${p.lon}-${p.lat}`}
                      aria-hidden="true"
                      style={{
                        left: `${pos.left}%`,
                        top: `${pos.top}%`,
                        transform: reduce ? undefined : "translate(-50%, -50%) translateZ(34px)",
                      }}
                      animate={reduce ? undefined : { scale: [1, 1.35, 1], opacity: [0.85, 1, 0.85] }}
                      transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut", delay: idx * 0.45 }}
                      className="absolute size-2.5 rounded-full bg-brand-600 ring-4 ring-brand-400/35"
                    />
                  );
                })}
              </div>
            </TiltCard>
          </Reveal>

          {/* Right: Two stacked sky-blue 3D cards */}
          <div className="flex flex-col gap-4 lg:col-span-4">
            <Reveal delay={0.14}>
              <TiltCard
                range={6}
                className="rounded-[24px] bg-gradient-to-br from-[#E6F2FF] via-[#F2F8FF] to-[#E0F2FE] p-6 ring-1 ring-brand-200/70 shadow-[0_20px_44px_-24px_rgba(37,99,235,0.22)] transition-shadow duration-300 hover:shadow-[0_28px_54px_-22px_rgba(37,99,235,0.3)]"
              >
                <p
                  className="text-[16px] font-semibold leading-snug tracking-[-0.015em] text-ink"
                  style={{ transform: reduce ? undefined : "translateZ(22px)" }}
                >
                  {feature.title}
                </p>
                <p
                  className="mt-1.5 text-[13.5px] leading-relaxed text-ui-600"
                  style={{ transform: reduce ? undefined : "translateZ(14px)" }}
                >
                  {feature.description}
                </p>
              </TiltCard>
            </Reveal>

            <Reveal delay={0.2}>
              <TiltCard
                range={6}
                className="rounded-[24px] bg-gradient-to-br from-[#DCEEFF] via-[#EFF7FF] to-[#D6EEFF] p-6 ring-1 ring-brand-200/80 shadow-[0_24px_50px_-24px_rgba(37,99,235,0.26)] transition-shadow duration-300 hover:shadow-[0_32px_60px_-22px_rgba(37,99,235,0.34)]"
              >
                <p
                  className="text-[1.45rem] font-semibold leading-tight tracking-[-0.03em] text-ink"
                  style={{ transform: reduce ? undefined : "translateZ(26px)" }}
                >
                  FREE 20-MIN AUDIT
                </p>
                <p
                  className="mt-2 max-w-[26ch] text-[13.5px] leading-relaxed text-ui-600"
                  style={{ transform: reduce ? undefined : "translateZ(16px)" }}
                >
                  See your live {productName} setup configured for your business before you commit.
                </p>
                <Link
                  href="/contact#contact-form"
                  style={{ transform: reduce ? undefined : "translateZ(30px)" }}
                  className={cn("mt-5 h-10 px-5 text-[13.5px]", button.primary)}
                >
                  Book Free Call
                  <ArrowUpRight className="size-4" strokeWidth={2.2} />
                </Link>
              </TiltCard>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ProductWhyChoose3D({
  productName,
  stats,
  tiles,
  stepIcon,
  benefits,
}: {
  productName: string;
  stats: ProductStat[];
  tiles: [{ icon: LucideIcon; tone: ToneName }, { icon: LucideIcon; tone: ToneName }];
  stepIcon: LucideIcon;
  benefits: ProductBenefit[];
}) {
  const reduce = usePrefersReducedMotion();
  const iconBadges: { icon: LucideIcon; toneName: ToneName }[] = [
    { icon: tiles[0].icon, toneName: tiles[0].tone },
    { icon: tiles[1].icon, toneName: tiles[1].tone },
    { icon: stepIcon, toneName: "violet" },
  ];
  const highlightStats = stats.slice(2, 4);
  const cards = benefits.slice(0, 3);

  return (
    <section className="overflow-hidden bg-white px-4 py-14 sm:px-6 md:py-20 lg:px-8">
      <div className={WRAP}>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Atmospheric heading + 3 floating 3D icon badges + 2 sky-blue highlight cards */}
          <div className="relative lg:col-span-5">
            <div
              aria-hidden="true"
              className="pointer-events-none -top-8 -left-10 absolute -z-10 size-72 rounded-full bg-sky-top/30 blur-3xl"
            />
            <Reveal>
              <h2 className="text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.06] tracking-[-0.03em] text-ink">
                Why choose{" "}
                <em className="font-hero-serif text-[1.12em] font-normal italic tracking-[-0.02em] text-tone-blue">
                  {productName}?
                </em>
              </h2>
            </Reveal>

            {/* 3 floating 3D pastel icon badges */}
            <div className="mt-9 flex items-center gap-4 sm:gap-5">
              {iconBadges.map((b, i) => {
                const Icon = b.icon;
                return (
                  <motion.div
                    key={i}
                    initial={reduce ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.65, ease: EASE, delay: i * 0.08 }}
                    whileHover={reduce ? undefined : { y: -6, scale: 1.06, rotate: i % 2 === 0 ? -4 : 4 }}
                    className="size-20 sm:size-22"
                  >
                    <TiltCard
                      range={10}
                      className="flex items-center justify-center rounded-[22px] ring-1 ring-white/80 shadow-[0_20px_36px_-18px_rgba(11,26,58,0.28)]"
                    >
                      <span
                        className="flex size-full items-center justify-center rounded-[22px]"
                        style={stage(b.toneName)}
                      >
                        <Icon
                          className="size-9"
                          strokeWidth={1.7}
                          style={{ transform: reduce ? undefined : "translateZ(26px)" }}
                        />
                      </span>
                    </TiltCard>
                  </motion.div>
                );
              })}
            </div>

            {/* 2 side-by-side sky-blue 3D stat cards */}
            <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {highlightStats.map((s, i) => (
                <Reveal key={s.label} delay={0.1 + i * 0.08}>
                  <TiltCard
                    range={6}
                    className="rounded-[22px] bg-gradient-to-br from-[#E6F2FF] via-[#F2F8FF] to-[#E0F2FE] p-5 ring-1 ring-brand-200/70 shadow-[0_18px_38px_-22px_rgba(37,99,235,0.22)] transition-shadow duration-300 hover:shadow-[0_26px_48px_-20px_rgba(37,99,235,0.3)]"
                  >
                    <CountUp
                      value={s.value}
                      className="block text-[2rem] font-semibold leading-none tracking-[-0.03em] text-ink [font-variant-numeric:tabular-nums]"
                    />
                    <p className="mt-2.5 text-[13px] leading-snug text-ui-600">{s.label}</p>
                  </TiltCard>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Right: 3 image-backed 3D bento cards (1 wide top + 2 bottom) */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {cards.map((b, i) => (
              <Reveal key={b.title} delay={i * 0.08} className={i === 0 ? "sm:col-span-2" : undefined}>
                <TiltCard
                  range={6}
                  className={cn(
                    "group relative overflow-hidden rounded-[26px] bg-ui-100 shadow-[0_24px_50px_-24px_rgba(11,26,58,0.28)]",
                    i === 0 ? "h-56 sm:h-64" : "h-56 sm:h-60"
                  )}
                >
                  <Image
                    src={b.image}
                    alt={b.title}
                    fill
                    sizes={i === 0 ? "(min-width: 1024px) 55vw, 100vw" : "(min-width: 1024px) 27vw, 50vw"}
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.06]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/45 to-ink/10 transition-opacity duration-300 group-hover:from-ink/95"
                  />
                  <div
                    className="relative flex h-full flex-col justify-end p-6 text-white"
                    style={{ transform: reduce ? undefined : "translateZ(28px)" }}
                  >
                    <h3 className="text-[1.2rem] font-semibold leading-snug tracking-[-0.015em]">
                      {b.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 max-w-[42ch] text-[13.5px] leading-relaxed text-white/85">
                      {b.description}
                    </p>
                  </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
