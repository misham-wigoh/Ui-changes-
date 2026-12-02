"use client";

import { useRef, useState, type ComponentType, type CSSProperties } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { Bot, Check, Mail, MapPin, Share2, Star, Users } from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { useTilt } from "@/lib/useTilt";
import { palette } from "@/lib/palette";

const EASE = [0.16, 1, 0.3, 1] as const;
const STEP_KEYS = ["connect", "automate", "grow"] as const;
/** How long each step stays on screen before the next one takes over. */
const STEP_MS = 6000;

// Glossy "marble" colours, shared with the platform section.
const SKY = palette.sky;
const AMBER = palette.amber;
const VIOLET = palette.violet;
const RED = palette.rose;
const GREEN = palette.mint;
const CYAN = palette.aqua;

/** x / y are percentages of the stage; the hub sits at HUB. */
const HUB = { x: 50, y: 50 };
const NODES = [
  { key: "social", x: 50, y: 13, icon: Share2, iconBg: "bg-brand-violet" },
  { key: "conversations", x: 17, y: 31, icon: Bot, iconBg: "bg-brand-blue" },
  { key: "emails", x: 83, y: 31, icon: Mail, iconBg: "bg-brand-rose" },
  { key: "localSeo", x: 17, y: 69, icon: MapPin, iconBg: "bg-brand-sky" },
  { key: "reviews", x: 83, y: 69, icon: Star, iconBg: "bg-brand-amber" },
  { key: "crm", x: 50, y: 87, icon: Users, iconBg: "bg-brand-emerald" },
] as const;

/** The stage is 100 wide by 68 tall, so SVG units line up with the percentage positions. */
const VB_H = 68;
const vy = (y: number) => (y / 100) * VB_H;

/* ---------- Stage pieces ---------- */

const NodeIcon = ({
  icon: Icon,
  iconBg,
}: {
  icon: ComponentType<{ className?: string; strokeWidth?: number }>;
  iconBg: string;
}) => (
  <span
    className={cn(
      "flex size-[3.6cqw] min-h-5 min-w-5 shrink-0 items-center justify-center rounded-[0.9cqw] text-white shadow-sm",
      iconBg
    )}
    aria-hidden="true"
  >
    <Icon className="size-[58%]" strokeWidth={2.2} />
  </span>
);

/** "Ai" built from stacked copies pushed back in Z, so it reads as a solid extruded block. */
const HubMark = () => {
  const depth = 7;
  return (
    <div className="relative size-full [transform-style:preserve-3d]" aria-hidden="true">
      {Array.from({ length: depth }, (_, i) => depth - 1 - i).map((i) => (
        <span
          key={i}
          className="absolute inset-0 flex items-center justify-center text-[6.8cqw] font-extrabold leading-none tracking-[-0.06em]"
          style={{
            transform: `translateZ(${-i * 2.6}px)`,
            color:
              i === 0
                ? "var(--color-aqua-mist)"
                : `color-mix(in srgb, var(--color-brand-ocean) ${100 - (i / depth) * 55}%, var(--color-ink-deep))`,
            textShadow: i === 0 ? "0 0 28px rgba(34,211,238,0.55)" : undefined,
          }}
        >
          Ai
        </span>
      ))}
    </div>
  );
};

const Stage = ({ step }: { step: number }) => {
  const t = useTranslations("howItWorks");
  const tp = useTranslations("products.items");
  const { rotateX, rotateY, handlers, reduce } = useTilt(5, { stiffness: 90, damping: 16 });
  const hub = { x: HUB.x, y: vy(HUB.y) };

  return (
    <div className="[container-type:inline-size]">
      <div className="[perspective:1400px]" {...handlers}>
        <motion.div
          style={{ rotateX, rotateY }}
          className="rounded-[28px] bg-steel p-[1.6cqw] shadow-[0_30px_60px_-28px_rgba(7,20,46,0.55)] ring-1 ring-white/60 [transform-style:preserve-3d]"
        >
          {/* Window chrome */}
          <div className="flex items-center gap-[1.2cqw] px-[1.8cqw] pb-[1.4cqw] pt-[0.6cqw]" aria-hidden="true">
            {["var(--color-window-close)", "var(--color-window-minimise)", "var(--color-window-zoom)"].map((c) => (
              <span key={c} className="size-[1.5cqw] min-h-2 min-w-2 rounded-full" style={{ backgroundColor: c }} />
            ))}
            <span className="ml-[1.2cqw] text-[clamp(10px,1.7cqw,14px)] text-ink/55">{t("windowTitle")}</span>
          </div>

          {/* Dark stage */}
          <div
            className="relative isolate overflow-hidden rounded-[20px] bg-night-900"
            style={{ aspectRatio: `100 / ${VB_H}` }}
            aria-hidden="true"
          >
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(48%_48%_at_50%_54%,rgba(34,211,238,0.16),transparent_72%)]" />

            {/* Status */}
            <div className="absolute left-[3%] top-[4%] z-20 flex items-center gap-[1.4cqw] text-[clamp(10px,1.9cqw,15px)] text-aqua-pale">
              <span className="size-[1.8cqw] min-h-2 min-w-2 rounded-full bg-marble-mint shadow-[0_2px_6px_rgba(52,211,153,0.6)]" />
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={step}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.3, ease: EASE }}
                >
                  {t(`steps.${STEP_KEYS[step]}.status`)}
                </motion.span>
              </AnimatePresence>
            </div>

            {/* Connectors */}
            <svg viewBox={`0 0 100 ${VB_H}`} className="absolute inset-0 size-full" fill="none">
              {NODES.map((n, i) => {
                const to = { x: n.x, y: vy(n.y) };
                return (
                  <g key={n.key}>
                    {/* Always-on dashed guide */}
                    <line
                      x1={hub.x} y1={hub.y} x2={to.x} y2={to.y}
                      stroke="rgba(255,255,255,0.22)" strokeWidth="0.35" strokeDasharray="1.2 1.6"
                    />

                    {/* Step 1: each line is drawn in, one after another */}
                    {step === 0 && (
                      <motion.line
                        key="draw"
                        x1={hub.x} y1={hub.y} x2={to.x} y2={to.y}
                        stroke={CYAN} strokeWidth="0.45" strokeLinecap="round"
                        initial={reduce ? false : { pathLength: 0, opacity: 0.9 }}
                        animate={{ pathLength: 1, opacity: 0.9 }}
                        transition={{ duration: 0.9, ease: EASE, delay: i * 0.12 }}
                      />
                    )}

                    {/* Step 2: data packets run in and out of the hub */}
                    {step === 1 && !reduce && (
                      <motion.circle
                        key="packet"
                        r="1"
                        className="fill-aqua-pale"
                        initial={{ opacity: 0, cx: i % 2 ? to.x : hub.x, cy: i % 2 ? to.y : hub.y }}
                        animate={{
                          cx: i % 2 ? [to.x, hub.x] : [hub.x, to.x],
                          cy: i % 2 ? [to.y, hub.y] : [hub.y, to.y],
                          opacity: [0, 1, 1, 0],
                        }}
                        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut", delay: i * 0.3, times: [0, 0.15, 0.85, 1] }}
                      />
                    )}

                    {/* Step 3: everything is linked and live */}
                    {step === 2 && (
                      <motion.line
                        key="live"
                        x1={hub.x} y1={hub.y} x2={to.x} y2={to.y}
                        stroke={CYAN} strokeWidth="0.45" strokeLinecap="round"
                        initial={{ opacity: 0.9 }}
                        animate={{ opacity: [0.9, 0.45, 0.9] }}
                        transition={{ duration: 3, repeat: reduce ? 0 : Infinity, ease: "easeInOut", delay: i * 0.2 }}
                      />
                    )}
                  </g>
                );
              })}
            </svg>

            {/* Step 3: pulses spreading out from the hub */}
            {step === 2 && !reduce &&
              [0, 1, 2].map((i) => (
                <motion.span
                  key={i}
                  className="absolute size-[14cqw] rounded-full border border-aqua/60"
                  style={{ left: `${HUB.x}%`, top: `${HUB.y}%`, x: "-50%", y: "-50%" }}
                  initial={{ scale: 0.7, opacity: 0.6 }}
                  animate={{ scale: 2.4, opacity: 0 }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeOut", delay: i }}
                />
              ))}

            {/* Hub */}
            <div
              className="absolute w-[13%]"
              style={{ left: `${HUB.x}%`, top: `${HUB.y}%`, aspectRatio: "1 / 1", transform: "translate(-50%,-50%)", perspective: 700 }}
            >
              <motion.div
                className="size-full rounded-[26%] border border-white/15 shadow-[0_24px_36px_-14px_rgba(0,0,0,0.8),inset_0_1px_0_rgba(255,255,255,0.18)] [transform-style:preserve-3d]"
                style={{ background: "linear-gradient(to bottom, rgba(255,255,255,0.14), rgba(255,255,255,0.03)), var(--color-night-800)" }}
                animate={reduce ? { rotateX: 8, rotateY: -10 } : { rotateY: [-16, 16, -16], rotateX: [8, -4, 8] }}
                transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
              >
                <HubMark />
              </motion.div>
            </div>

            {/* Channel nodes */}
            {NODES.map((n, i) => (
              <div
                key={n.key}
                className="absolute"
                style={{ left: `${n.x}%`, top: `${n.y}%`, transform: "translate(-50%,-50%)" }}
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.6 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ type: "spring", stiffness: 200, damping: 16, delay: 0.15 + i * 0.09 }}
                >
                  <motion.div
                    animate={reduce ? undefined : { y: [0, -4, 0] }}
                    transition={{ duration: 4 + (i % 3), repeat: Infinity, ease: "easeInOut", delay: i * 0.3 }}
                    className="relative flex items-center gap-[1cqw] rounded-full bg-night-700 py-[0.65cqw] pl-[0.65cqw] pr-[1.8cqw] text-[clamp(9px,1.55cqw,13px)] font-medium text-white shadow-[0_12px_20px_-8px_rgba(0,0,0,0.85)] ring-1 ring-white/15"
                  >
                    <NodeIcon icon={n.icon} iconBg={n.iconBg} />
                    <span className="whitespace-nowrap">{tp(`${n.key}.title`)}</span>

                    <AnimatePresence>
                      {step === 2 && (
                        <motion.span
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          exit={{ scale: 0 }}
                          transition={{ type: "spring", stiffness: 320, damping: 16, delay: i * 0.06 }}
                          className="absolute -right-[0.45cqw] -top-[0.45cqw] flex size-[2.4cqw] min-h-3 min-w-3 items-center justify-center rounded-full bg-marble-mint text-mint-ink shadow-[0_3px_6px_rgba(0,0,0,0.5)]"
                        >
                          <Check className="size-[70%]" strokeWidth={3.2} />
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </motion.div>
                </motion.div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

/* ---------- Section ---------- */

const HowItWorks = () => {
  const t = useTranslations("howItWorks");
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { amount: 0.35 });
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);

  // The timer only runs while the section is on screen and nobody is pointing at the steps.
  const running = inView && !held;
  const next = () => setActive((a) => (a + 1) % STEP_KEYS.length);

  return (
    <section ref={sectionRef} id="how-it-works" className="scroll-mt-24 bg-white px-4 py-16 font-hero text-ink md:px-7 md:py-24">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-10 flex flex-col gap-5 md:mb-14 md:flex-row md:items-end md:justify-between md:gap-12">
          <h2 className="max-w-[12em] text-balance text-[clamp(2.1rem,4.4vw,4.8rem)] font-light leading-[1.02] tracking-[-0.035em]">
            {t("title")}{" "}
            <em className="font-hero-serif text-[1.12em] font-normal italic tracking-[-0.02em]">{t("titleHighlight")}</em>
          </h2>
          <p className="max-w-[26rem] text-[clamp(0.95rem,1.15vw,1.2rem)] font-light leading-relaxed text-ink/70 md:pb-3">
            {t("intro")}
          </p>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[5fr_7fr] lg:gap-12">
          <ol
            className="flex flex-col gap-3 [perspective:1200px]"
            onPointerEnter={() => setHeld(true)}
            onPointerLeave={() => setHeld(false)}
            onFocus={() => setHeld(true)}
            onBlur={() => setHeld(false)}
          >
            {STEP_KEYS.map((key, i) => {
              const on = i === active;
              return (
                <li key={key}>
                  <motion.button
                    type="button"
                    aria-current={on ? "step" : undefined}
                    onClick={() => setActive(i)}
                    animate={{ y: on ? -2 : 0, scale: on ? 1 : 0.985, rotateX: on ? 0 : 3 }}
                    transition={{ type: "spring", stiffness: 220, damping: 22 }}
                    style={{ transformPerspective: 1200 }}
                    className={cn(
                      "relative block w-full cursor-pointer rounded-[22px] px-6 py-6 text-left outline-none transition-[background-color,box-shadow] duration-500 focus-visible:ring-2 focus-visible:ring-ink motion-reduce:transition-none md:px-8 md:py-7",
                      on
                        ? "bg-white shadow-[0_22px_40px_-20px_rgba(7,20,46,0.45)] ring-1 ring-ink/[0.06]"
                        : "bg-transparent hover:bg-mist"
                    )}
                  >
                    <span className="flex items-baseline gap-5">
                      <span className={cn("text-sm tabular-nums transition-colors duration-500", on ? "text-ink/60" : "text-ink/40")}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="min-w-0">
                        <span
                          className={cn(
                            "block text-[clamp(1.3rem,1.9vw,2rem)] font-medium leading-tight tracking-[-0.02em] transition-colors duration-500",
                            on ? "text-ink-deep" : "text-ink-deep/80"
                          )}
                        >
                          {t(`steps.${key}.title`)}
                        </span>
                        <span
                          className={cn(
                            "mt-2 block max-w-[34rem] text-[clamp(0.95rem,1.05vw,1.1rem)] font-light leading-relaxed transition-colors duration-500",
                            on ? "text-ink-deep/75" : "text-ink-deep/50"
                          )}
                        >
                          {t(`steps.${key}.desc`)}
                        </span>
                      </span>
                    </span>

                    {/* Progress to the next step */}
                    {on && (
                      <span className="mt-5 block h-[3px] overflow-hidden rounded-full bg-ink/10" aria-hidden="true">
                        <span
                          key={active}
                          className="step-progress block h-full origin-left rounded-full bg-brand-cyan-deep"
                          style={
                            {
                              "--step-ms": `${STEP_MS}ms`,
                              "--step-state": running ? "running" : "paused",
                            } as CSSProperties
                          }
                          onAnimationEnd={next}
                        />
                      </span>
                    )}
                  </motion.button>
                </li>
              );
            })}
          </ol>

          <Stage step={active} />
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
