"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Bot,
  Compass,
  LayoutDashboard,
  ListChecks,
  Palette,
  PieChart,
  Rocket,
  Sparkles,
} from "lucide-react";
import { usePrefersReducedMotion } from "@/lib/useTilt";
import { cn } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1] as const;

type PhaseNode = {
  id: string;
  label: string;
  sub: string;
  icon: typeof Compass;
  accentClass: string;
  targetCard: number;
};

const LEFT_NODES: PhaseNode[] = [
  {
    id: "audit",
    label: "Discovery & Audit",
    sub: "Day 1–2",
    icon: Compass,
    accentClass: "text-brand-600 bg-brand-50",
    targetCard: 0,
  },
  {
    id: "design",
    label: "Interactive Design",
    sub: "Day 3–6",
    icon: Palette,
    accentClass: "text-brand-amber bg-amber-50",
    targetCard: 1,
  },
];

const RIGHT_NODES: PhaseNode[] = [
  {
    id: "build",
    label: "Engineering & AI",
    sub: "Day 7–11",
    icon: Bot,
    accentClass: "text-brand-violet bg-violet-50",
    targetCard: 1,
  },
  {
    id: "launch",
    label: "Launch & Scale",
    sub: "Day 12+",
    icon: Rocket,
    accentClass: "text-brand-emerald bg-emerald-50",
    targetCard: 2,
  },
];

export default function HowWeDeliver3D() {
  const reduce = usePrefersReducedMotion();
  const [activeNode, setActiveNode] = useState<string>("audit");
  const [focusedCard, setFocusedCard] = useState<number>(0);

  const selectNode = (node: PhaseNode) => {
    setActiveNode(node.id);
    setFocusedCard(node.targetCard);
  };

  return (
    <section className="overflow-x-clip bg-gradient-to-b from-ui-50/80 via-white to-ui-50/70 px-4 py-12 font-hero text-ink sm:px-6 md:py-16 lg:px-8">
      <div className="mx-auto max-w-[1400px]">
        {/* Centered Editorial Heading */}
        <div className="mx-auto max-w-[44rem] text-center">
          <h2 className="text-balance text-[clamp(2.2rem,4.4vw,3.7rem)] font-bold leading-[1.06] tracking-[-0.035em] text-ink">
            How We{" "}
            <em className="font-hero-serif font-normal italic tracking-[-0.02em] text-brand-600">
              Deliver
            </em>{" "}
            Faster Growth
          </h2>
          <p className="mx-auto mt-4 max-w-[32rem] text-[15.5px] font-light leading-relaxed text-ui-600">
            Connect your brand, website, and AI workflows through one transparent 14-day delivery engine.
          </p>
        </div>

        {/* Hub-and-Spoke Architecture Diagram (SVG strictly scoped above the 3 cards) */}
        <div className="mx-auto mt-14 max-w-[1320px]">
          <div className="relative md:pb-14">
            {/* SVG Connecting Lines (Desktop only, scoped strictly to hub + 56px drop) */}
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0 hidden h-full w-full md:block"
              viewBox="0 0 1040 216"
              fill="none"
              preserveAspectRatio="none"
            >
              {/* Left top & bottom curves into center hub */}
              <path
                d="M 230 36 C 320 36, 320 80, 415 80"
                stroke="#d5dce6"
                strokeWidth="1.5"
              />
              <path
                d="M 230 124 C 320 124, 320 80, 415 80"
                stroke="#d5dce6"
                strokeWidth="1.5"
              />
              {/* Right top & bottom curves into center hub */}
              <path
                d="M 810 36 C 720 36, 720 80, 625 80"
                stroke="#d5dce6"
                strokeWidth="1.5"
              />
              <path
                d="M 810 124 C 720 124, 720 80, 625 80"
                stroke="#d5dce6"
                strokeWidth="1.5"
              />
              {/* Center hub down to 3 cards */}
              <path d="M 520 112 L 520 216" stroke="#d5dce6" strokeWidth="1.5" />
              <path
                d="M 520 166 L 185 166 C 172 166, 166 172, 166 184 L 166 216"
                stroke="#d5dce6"
                strokeWidth="1.5"
              />
              <path
                d="M 520 166 L 855 166 C 868 166, 874 172, 874 184 L 874 216"
                stroke="#d5dce6"
                strokeWidth="1.5"
              />

              {/* Animated pulse dots traveling along the upper curves */}
              {!reduce && (
                <>
                  <motion.circle
                    r="3.5"
                    fill="#2563eb"
                    animate={{
                      cx: [230, 320, 415],
                      cy: [36, 58, 80],
                      opacity: [0, 1, 0],
                    }}
                    transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                  />
                  <motion.circle
                    r="3.5"
                    fill="#8b5cf6"
                    animate={{
                      cx: [810, 720, 625],
                      cy: [124, 102, 80],
                      opacity: [0, 1, 0],
                    }}
                    transition={{
                      duration: 2.6,
                      delay: 1.1,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                </>
              )}
            </svg>

            {/* 3-Column Hub Row */}
            <div className="relative z-10 grid items-center gap-6 md:grid-cols-[210px_1fr_210px] md:gap-4 lg:grid-cols-[260px_1fr_260px]">
              {/* Left 2 Phase Pills */}
              <div className="flex flex-col gap-4">
                {LEFT_NODES.map((node) => {
                  const Icon = node.icon;
                  const on = activeNode === node.id;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => selectNode(node)}
                      onMouseEnter={() => selectNode(node)}
                      className={cn(
                        "flex cursor-pointer items-center gap-3 rounded-2xl border bg-white px-4 py-3.5 text-left transition-all duration-200",
                        on
                          ? "border-brand-300 shadow-[0_14px_30px_-14px_rgba(37,99,235,0.22)]"
                          : "border-ui-200/80 shadow-[0_10px_24px_-16px_rgba(11,26,58,0.12)] hover:border-ui-300"
                      )}
                    >
                      <span
                        className={cn(
                          "flex size-8 shrink-0 items-center justify-center rounded-lg",
                          node.accentClass
                        )}
                      >
                        <Icon className="size-4" strokeWidth={2.2} />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-ink">{node.label}</p>
                        <p className="text-[11px] font-medium text-ui-500">{node.sub}</p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Center Dark Pill Hub with Orbital Ring */}
              <div className="flex justify-center py-2">
                <div className="relative inline-flex items-center justify-center">
                  {!reduce && (
                    <motion.span
                      aria-hidden="true"
                      animate={{ rotate: [-6, 6, -6] }}
                      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                      className="pointer-events-none absolute -inset-x-5 -inset-y-2 rounded-full border border-ink/15"
                    />
                  )}
                  <div className="relative flex items-center gap-3 rounded-full bg-gradient-to-b from-ink to-ink-deep px-8 py-4 text-white shadow-[0_24px_48px_-14px_rgba(7,20,46,0.55)]">
                    <span className="flex size-7 items-center justify-center rounded-lg bg-white text-ink">
                      <Sparkles className="size-4 text-brand-600" />
                    </span>
                    <span className="text-lg font-bold tracking-tight">AiMT Studio</span>
                  </div>
                </div>
              </div>

              {/* Right 2 Phase Pills */}
              <div className="flex flex-col gap-4">
                {RIGHT_NODES.map((node) => {
                  const Icon = node.icon;
                  const on = activeNode === node.id;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => selectNode(node)}
                      onMouseEnter={() => selectNode(node)}
                      className={cn(
                        "flex cursor-pointer items-center gap-3 rounded-2xl border bg-white px-4 py-3.5 text-left transition-all duration-200",
                        on
                          ? "border-brand-300 shadow-[0_14px_30px_-14px_rgba(37,99,235,0.22)]"
                          : "border-ui-200/80 shadow-[0_10px_24px_-16px_rgba(11,26,58,0.12)] hover:border-ui-300"
                      )}
                    >
                      <span
                        className={cn(
                          "flex size-8 shrink-0 items-center justify-center rounded-lg",
                          node.accentClass
                        )}
                      >
                        <Icon className="size-4" strokeWidth={2.2} />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-ink">{node.label}</p>
                        <p className="text-[11px] font-medium text-ui-500">{node.sub}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Bottom 3 Clean UI Showcase Cards (outside SVG bounds) */}
          <div className="relative z-10 mt-8 grid gap-6 md:mt-0 md:grid-cols-3">
            {/* Card 1: Client-facing sprint portal */}
            <motion.div
              whileHover={reduce ? undefined : { y: -4 }}
              transition={{ duration: 0.25, ease: EASE }}
              className={cn(
                "flex flex-col justify-between overflow-hidden rounded-[22px] border bg-white p-6 shadow-[0_18px_45px_-22px_rgba(11,26,58,0.14)] transition-all",
                focusedCard === 0 ? "border-brand-300 ring-2 ring-brand-100" : "border-ui-200/80"
              )}
            >
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="flex size-7 items-center justify-center rounded-lg bg-amber-50 text-brand-amber">
                    <LayoutDashboard className="size-4" />
                  </span>
                  <h3 className="text-[16px] font-bold tracking-tight text-ink">
                    Client-facing sprint portal
                  </h3>
                </div>
                <p className="mt-2.5 text-[13.5px] font-light leading-relaxed text-ui-600">
                  Track every deliverable, milestone, and prototype sign-off in one clean client view.
                </p>
              </div>

              {/* Mini UI Preview 1 */}
              <div className="mt-6 rounded-2xl border border-ui-200/70 bg-ui-50/70 p-4">
                <p className="text-[11px] font-semibold text-ink">Welcome back, Growth Team!</p>
                <div className="mt-3 grid grid-cols-2 gap-2.5">
                  <div className="rounded-xl bg-white p-3 shadow-2xs ring-1 ring-ui-200/60">
                    <p className="text-[10px] font-medium text-ui-500">Sprint Window</p>
                    <p className="mt-1 text-xl font-bold tracking-tight text-ink">
                      14 <span className="text-xs font-medium text-ui-500">days</span>
                    </p>
                  </div>
                  <div className="rounded-xl bg-white p-3 shadow-2xs ring-1 ring-ui-200/60">
                    <p className="text-[10px] font-medium text-ui-500">Speed Target</p>
                    <p className="mt-1 text-xl font-bold tracking-tight text-brand-600">
                      99 <span className="text-xs font-medium text-ui-500">score</span>
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Card 2: Live task & AI collaboration */}
            <motion.div
              whileHover={reduce ? undefined : { y: -4 }}
              transition={{ duration: 0.25, ease: EASE }}
              className={cn(
                "flex flex-col justify-between overflow-hidden rounded-[22px] border bg-white p-6 shadow-[0_18px_45px_-22px_rgba(11,26,58,0.14)] transition-all",
                focusedCard === 1 ? "border-brand-300 ring-2 ring-brand-100" : "border-ui-200/80"
              )}
            >
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="flex size-7 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                    <ListChecks className="size-4" />
                  </span>
                  <h3 className="text-[16px] font-bold tracking-tight text-ink">
                    Live sprint collaboration
                  </h3>
                </div>
                <p className="mt-2.5 text-[13.5px] font-light leading-relaxed text-ui-600">
                  Designers, engineers, and AI specialists ship in parallel with zero status chasing.
                </p>
              </div>

              {/* Mini UI Preview 2 */}
              <div className="mt-6 rounded-2xl border border-ui-200/70 bg-ui-50/70 p-4">
                <p className="text-[11px] font-semibold text-ink">Sprint status</p>
                <div className="mt-3 space-y-2.5">
                  {[
                    { label: "Audit", pct: "100%", color: "bg-brand-blue" },
                    { label: "In design", pct: "88%", color: "bg-brand-violet" },
                    { label: "AI & Dev", pct: "72%", color: "bg-brand-amber" },
                    { label: "QA & Launch", pct: "45%", color: "bg-brand-emerald" },
                  ].map((row) => (
                    <div key={row.label} className="space-y-1">
                      <div className="flex justify-between text-[10px] font-medium text-ui-600">
                        <span>{row.label}</span>
                        <span>{row.pct}</span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-ui-200/70">
                        <motion.div
                          initial={reduce ? { width: row.pct } : { width: 0 }}
                          whileInView={{ width: row.pct }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.7, ease: EASE }}
                          className={cn("h-full rounded-full", row.color)}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Card 3: Transparent ROI & lead tracking */}
            <motion.div
              whileHover={reduce ? undefined : { y: -4 }}
              transition={{ duration: 0.25, ease: EASE }}
              className={cn(
                "flex flex-col justify-between overflow-hidden rounded-[22px] border bg-white p-6 shadow-[0_18px_45px_-22px_rgba(11,26,58,0.14)] transition-all",
                focusedCard === 2 ? "border-brand-300 ring-2 ring-brand-100" : "border-ui-200/80"
              )}
            >
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="flex size-7 items-center justify-center rounded-lg bg-violet-50 text-brand-violet">
                    <PieChart className="size-4" />
                  </span>
                  <h3 className="text-[16px] font-bold tracking-tight text-ink">
                    Launch &amp; ROI transparency
                  </h3>
                </div>
                <p className="mt-2.5 text-[13.5px] font-light leading-relaxed text-ui-600">
                  Real-time visibility into leads captured, AI replies, and booked consultations.
                </p>
              </div>

              {/* Mini UI Preview 3 */}
              <div className="mt-6 rounded-2xl border border-ui-200/70 bg-ui-50/70 p-4">
                <div className="flex items-baseline justify-between">
                  <span className="text-[11px] font-semibold text-ink">Monthly Pipeline</span>
                  <span className="text-lg font-bold tracking-tight text-brand-emerald">
                    +3.4x
                  </span>
                </div>
                <div className="mt-2.5 flex h-2 w-full overflow-hidden rounded-full bg-ui-200/70">
                  <span className="w-[38%] bg-brand-blue" />
                  <span className="w-[28%] bg-brand-cyan" />
                  <span className="w-[20%] bg-brand-violet" />
                  <span className="w-[14%] bg-brand-emerald" />
                </div>
                <div className="mt-3.5 grid grid-cols-4 gap-1 text-center">
                  {[
                    { num: "142", label: "Leads" },
                    { num: "98%", label: "Replied" },
                    { num: "36", label: "Booked" },
                    { num: "0ms", label: "Downtime" },
                  ].map((stat) => (
                    <div key={stat.label}>
                      <p className="text-sm font-bold text-ink">{stat.num}</p>
                      <p className="text-[10px] text-ui-500">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
