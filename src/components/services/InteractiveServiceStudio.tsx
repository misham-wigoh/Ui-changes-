"use client";

import { motion } from "framer-motion";
import {
  Bot,
  CalendarCheck,
  Check,
  Compass,
  Globe,
  Palette,
  Rocket,
  Sparkles,
  Zap,
} from "lucide-react";
import Outcomes, { type OutcomeTabItem } from "@/components/Outcomes";
import { tone } from "@/lib/palette";

const EASE = [0.16, 1, 0.3, 1] as const;

/* ---------- 4 Distinct Animated Stage Scenes ---------- */

const AuditStageVisual = ({ accent, reduce }: { accent: string; reduce: boolean }) => (
  <div className="flex h-full w-full items-center justify-center">
    <div className="w-full max-w-[29rem] space-y-3 rounded-2xl border border-white/80 bg-white/95 p-5 shadow-[0_24px_48px_-18px_rgba(11,26,58,0.28)] backdrop-blur-md">
      <div className="flex items-center justify-between border-b border-ink/10 pb-3">
        <span className="flex items-center gap-2 text-xs font-semibold text-ink">
          <Compass className="size-4" style={{ color: accent }} />
          Site &amp; Funnel Diagnostic
        </span>
        <span className="rounded-full bg-ink/5 px-2.5 py-0.5 text-[11px] font-semibold text-ink/70">
          Day 1 Baseline
        </span>
      </div>

      {/* Before vs After Speed Bar */}
      <div className="space-y-2 rounded-xl bg-ink/[0.03] p-3">
        <div className="flex items-center justify-between text-xs">
          <span className="text-ink/65">Legacy Mobile Load</span>
          <span className="font-semibold text-ink/60">4.8s</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-ink/10">
          <div className="h-full w-[82%] rounded-full bg-ink/25" />
        </div>

        <div className="flex items-center justify-between pt-1 text-xs">
          <span className="font-medium text-ink">AiMT Next.js Target</span>
          <span className="font-bold" style={{ color: accent }}>0.7s</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-ink/10">
          <motion.div
            initial={reduce ? { width: "18%" } : { width: "82%" }}
            animate={{ width: "18%" }}
            transition={{ duration: 1, ease: EASE }}
            className="h-full rounded-full"
            style={{ backgroundColor: accent }}
          />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 pt-1">
        {["Speed 99", "SEO 100+", "AI 24/7"].map((tag, i) => (
          <motion.div
            key={tag}
            initial={reduce ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.15 + i * 0.1, ease: EASE }}
            className="flex items-center justify-center gap-1 rounded-xl border border-ink/10 bg-white py-2 text-[11px] font-semibold text-ink"
          >
            <Check className="size-3" style={{ color: accent }} strokeWidth={3} />
            {tag}
          </motion.div>
        ))}
      </div>
    </div>
  </div>
);

const DesignStageVisual = ({ accent, reduce }: { accent: string; reduce: boolean }) => (
  <div className="flex h-full w-full items-center justify-center">
    <div className="relative w-full max-w-[29rem] rounded-2xl border border-white/80 bg-white/95 p-5 shadow-[0_24px_48px_-18px_rgba(11,26,58,0.28)] backdrop-blur-md">
      <div className="flex items-center justify-between pb-3">
        <span className="flex items-center gap-2 text-xs font-semibold text-ink">
          <Palette className="size-4" style={{ color: accent }} />
          Brand &amp; UI Prototype
        </span>
        <motion.span
          initial={reduce ? false : { scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.25, ease: EASE }}
          className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold text-white"
          style={{ backgroundColor: accent }}
        >
          <Check className="size-3" strokeWidth={3} />
          Approved
        </motion.span>
      </div>

      {/* Mini Wireframe Canvas */}
      <div className="rounded-xl border border-ink/10 bg-ink/[0.025] p-3.5">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-hero text-lg font-bold leading-none text-ink">
              Aa <em className="font-hero-serif font-normal italic">Bb</em>
            </p>
            <p className="mt-1 text-[10px] text-ink/55">Bricolage + Instrument Serif</p>
          </div>
          <div className="flex gap-1.5">
            {["bg-brand-blue", "bg-brand-cyan", "bg-brand-amber", "bg-ink"].map((cls, i) => (
              <motion.span
                key={cls}
                initial={reduce ? false : { scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.35, delay: 0.1 + i * 0.07, ease: EASE }}
                className={`size-6 rounded-lg ${cls} shadow-xs`}
              />
            ))}
          </div>
        </div>

        <div className="mt-3.5 grid grid-cols-3 gap-2">
          {["Hero Stage", "Service Grid", "Booking CTA"].map((block) => (
            <div
              key={block}
              className="rounded-lg border border-ink/10 bg-white px-2.5 py-2 text-center text-[11px] font-medium text-ink"
            >
              {block}
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

const BuildStageVisual = ({ accent, reduce }: { accent: string; reduce: boolean }) => (
  <div className="flex h-full w-full items-center justify-center">
    <div className="w-full max-w-[29rem] space-y-2.5">
      {[
        {
          icon: Globe,
          title: "Next.js Edge Build",
          detail: "99 Lighthouse · Auto Schema & Local SEO",
          badge: "Deployed",
        },
        {
          icon: Bot,
          title: "AI Chat & WhatsApp Agent",
          detail: "Trained on your services, hours & pricing",
          badge: "1.4s Reply",
        },
        {
          icon: CalendarCheck,
          title: "CRM & Calendar Sync",
          detail: "Auto-books leads into unified pipeline",
          badge: "Connected",
        },
      ].map((step, i) => (
        <motion.div
          key={step.title}
          initial={reduce ? false : { opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, delay: i * 0.12, ease: EASE }}
          className="flex items-center justify-between gap-3 rounded-2xl border border-white/80 bg-white/95 px-4 py-3 shadow-[0_18px_36px_-16px_rgba(11,26,58,0.22)] backdrop-blur-md"
        >
          <div className="flex items-center gap-3">
            <span
              className="flex size-9 shrink-0 items-center justify-center rounded-xl text-white"
              style={{ backgroundColor: accent }}
            >
              <step.icon className="size-4" />
            </span>
            <div>
              <p className="text-xs font-semibold text-ink">{step.title}</p>
              <p className="text-[11px] text-ink/60">{step.detail}</p>
            </div>
          </div>
          <span
            className="shrink-0 rounded-full px-2.5 py-1 text-[10px] font-semibold text-white"
            style={{ backgroundColor: accent }}
          >
            {step.badge}
          </span>
        </motion.div>
      ))}
    </div>
  </div>
);

const LaunchStageVisual = ({ accent, reduce }: { accent: string; reduce: boolean }) => (
  <div className="flex h-full w-full items-center justify-center">
    <div className="w-full max-w-[29rem] rounded-2xl border border-white/80 bg-white/95 p-5 shadow-[0_24px_48px_-18px_rgba(11,26,58,0.28)] backdrop-blur-md">
      <div className="flex items-center justify-between pb-2">
        <span className="flex items-center gap-2 text-xs font-semibold text-ink">
          <Zap className="size-4" style={{ color: accent }} />
          Live Conversion Velocity
        </span>
        <span className="flex items-center gap-1.5 text-[11px] font-semibold" style={{ color: accent }}>
          <span className="size-2 rounded-full" style={{ backgroundColor: accent }} />
          Production Live
        </span>
      </div>

      {/* Animated SVG Growth Curve */}
      <svg className="my-2 h-24 w-full overflow-visible" viewBox="0 0 320 90" fill="none">
        <motion.path
          d="M 8 78 C 75 74, 125 52, 180 42 C 235 32, 275 16, 312 10"
          stroke={accent}
          strokeWidth="3.5"
          strokeLinecap="round"
          initial={reduce ? { pathLength: 1 } : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.1, ease: EASE }}
        />
        <motion.circle
          cx="312"
          cy="10"
          r="5"
          fill={accent}
          animate={reduce ? undefined : { scale: [1, 1.35, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      </svg>

      {/* Live Notification Strip */}
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.3, ease: EASE }}
        className="flex items-center justify-between rounded-xl bg-ink/[0.04] px-3.5 py-2.5 text-xs"
      >
        <span className="flex items-center gap-2 font-medium text-ink">
          <Sparkles className="size-3.5" style={{ color: accent }} />
          New consultation booked via AI Chat
        </span>
        <span className="text-[11px] font-semibold text-ink/55">Just now</span>
      </motion.div>
    </div>
  </div>
);

const STUDIO_ITEMS: OutcomeTabItem[] = [
  {
    id: "audit",
    title: "Day 1 · Audit & Map",
    heading: "We benchmark speed, SEO, and lead leaks",
    description:
      "We review your current site, local search rankings, and inquiry flow to pinpoint every missed opportunity and lock in a clear 14-day sprint plan.",
    icon: Compass,
    ...tone("sky"),
    stats: [
      { value: "< 0.8s", label: "Target mobile load" },
      { value: "100%", label: "After-hours capture" },
      { value: "100+", label: "Local directories" },
    ],
    renderStage: (accent, reduce) => <AuditStageVisual accent={accent} reduce={reduce} />,
  },
  {
    id: "design",
    title: "Day 4 · Design & Align",
    heading: "Bespoke visual identity & conversion UI",
    description:
      "We craft an interactive, mobile-first design system with clear typography, brand colors, and high-converting service flows ready for one-click approval.",
    icon: Palette,
    ...tone("amber"),
    stats: [
      { value: "Custom", label: "Brand & UI system" },
      { value: "Mobile-1st", label: "Responsive layouts" },
      { value: "1 Click", label: "Prototype sign-off" },
    ],
    renderStage: (accent, reduce) => <DesignStageVisual accent={accent} reduce={reduce} />,
  },
  {
    id: "build",
    title: "Day 8 · Build & Wire AI",
    heading: "Production Next.js code & trained AI agents",
    description:
      "Our engineers ship fast, accessible code and connect 24/7 AI chat, WhatsApp automation, and unified CRM pipelines trained on your services.",
    icon: Bot,
    ...tone("violet"),
    stats: [
      { value: "99", label: "Lighthouse speed" },
      { value: "< 2s", label: "AI reply latency" },
      { value: "Real-time", label: "CRM lead sync" },
    ],
    renderStage: (accent, reduce) => <BuildStageVisual accent={accent} reduce={reduce} />,
  },
  {
    id: "launch",
    title: "Day 14 · Launch & Convert",
    heading: "Zero-downtime launch & 24/7 bookings",
    description:
      "Your new digital growth engine goes live smoothly—capturing qualified leads, booking appointments automatically, and reporting ROI in real time.",
    icon: Rocket,
    ...tone("teal"),
    stats: [
      { value: "+3.4x", label: "Lead velocity" },
      { value: "0%", label: "Missed inquiries" },
      { value: "99.9%", label: "Global edge uptime" },
    ],
    renderStage: (accent, reduce) => <LaunchStageVisual accent={accent} reduce={reduce} />,
  },
];

export default function InteractiveServiceStudio() {
  return (
    <Outcomes
      id="interactive-studio"
      title="From first brief to live in 14 days"
      counterLabel="sprint phases from kickoff to launch"
      description="No endless meetings, no bloated retainers, no guesswork. AiMT handles design, engineering, and AI automation—and ships on a clear 14-day cadence."
      items={STUDIO_ITEMS}
    />
  );
}
