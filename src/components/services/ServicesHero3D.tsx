"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Calendar,
  ChevronsRight,
  Code2,
  Download,
  Globe,
  Layers,
  Palette,
  Play,
  Sparkles,
  TrendingUp,
  Zap,
} from "lucide-react";
import { usePrefersReducedMotion, useTilt } from "@/lib/useTilt";

const EASE = [0.16, 1, 0.3, 1] as const;

const AVATARS = [
  { letter: "A", bg: "#FEE2E2", color: "#E11D48" },
  { letter: "M", bg: "#FEF3C7", color: "#D97706" },
  { letter: "R", bg: "#CCFBF1", color: "#0D9488" },
  { letter: "S", bg: "#E0F2FE", color: "#0284C7" },
];

const SPOTTED_ICONS = [
  { icon: Globe, className: "left-[6%] top-28 hidden md:flex", rotate: -10, delay: 0 },
  { icon: Bot, className: "right-[7%] top-32 hidden md:flex", rotate: 12, delay: 0.4 },
  { icon: Palette, className: "left-[14%] top-60 hidden lg:flex", rotate: 8, delay: 0.8 },
  { icon: Code2, className: "right-[14%] top-56 hidden lg:flex", rotate: -12, delay: 0.3 },
  { icon: Zap, className: "left-[5%] top-[23rem] hidden lg:flex", rotate: -6, delay: 0.6 },
  { icon: Layers, className: "right-[5%] top-[22rem] hidden lg:flex", rotate: 10, delay: 0.9 },
  { icon: TrendingUp, className: "left-[19%] top-36 hidden xl:flex", rotate: 14, delay: 0.2 },
  { icon: Sparkles, className: "right-[19%] top-38 hidden xl:flex", rotate: -8, delay: 0.5 },
] as const;

export default function ServicesHero3D() {
  const reduce = usePrefersReducedMotion();
  const { rotateX, rotateY, handlers } = useTilt(3.5, { stiffness: 100, damping: 22 });

  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-b from-[#DFF2FE] via-[#EFF8FF] to-white px-4 pb-16 pt-28 font-hero text-ink sm:px-6 sm:pt-32 lg:px-8">
      {/* Bright sky-blue ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-10 -z-10 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-sky-top/45 blur-3xl"
      />

      {/* Small spotted icons around the hero edges */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        {SPOTTED_ICONS.map(({ icon: Icon, className, rotate, delay }, idx) => (
          <motion.span
            key={idx}
            initial={reduce ? false : { opacity: 0, scale: 0.85, rotate }}
            animate={
              reduce
                ? { opacity: 0.85, rotate }
                : { opacity: 0.9, y: [0, idx % 2 === 0 ? -6 : 6, 0], rotate }
            }
            transition={{
              opacity: { duration: 0.6, delay },
              y: { duration: 5 + (idx % 3), repeat: Infinity, ease: "easeInOut", delay },
            }}
            className={`absolute size-9 items-center justify-center rounded-xl bg-white/80 text-brand-sky shadow-[0_8px_20px_-8px_rgba(14,165,233,0.35)] ring-1 ring-sky-top/50 backdrop-blur-xs ${className}`}
          >
            <Icon className="size-4" strokeWidth={2} />
          </motion.span>
        ))}
      </div>

      <div className="mx-auto w-full max-w-[1360px]">
        {/* Top happy customers row */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="flex items-center justify-center gap-2.5 text-[12.5px] font-medium text-ui-500"
        >
          <span className="flex">
            {AVATARS.map((a) => (
              <span
                key={a.letter}
                aria-hidden="true"
                className="-ml-1.5 flex size-6 items-center justify-center rounded-full text-[10px] font-bold ring-2 ring-white first:ml-0"
                style={{ backgroundColor: a.bg, color: a.color }}
              >
                {a.letter}
              </span>
            ))}
          </span>
          <span>+100 happy customers</span>
        </motion.div>

        {/* Centered 2-line headline with inline circular icon badges */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.06, ease: EASE }}
          className="mx-auto mt-5 max-w-[46rem] text-center"
        >
          <h1 className="text-[clamp(2.2rem,4.8vw,4.1rem)] font-medium leading-[1.12] tracking-[-0.035em] text-ink">
            <span className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
              <span>AI</span>
              <span className="inline-flex size-[0.95em] items-center justify-center rounded-full bg-brand-violet text-white shadow-[0_10px_24px_-6px_rgba(124,58,237,0.55)]">
                <Sparkles className="size-[0.52em]" strokeWidth={2.2} />
              </span>
              <span>Growth Systems</span>
            </span>
            <span className="mt-1 flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
              <span>For</span>
              <span className="inline-flex size-[0.95em] items-center justify-center rounded-full bg-[#F05A28] text-white shadow-[0_10px_24px_-6px_rgba(240,90,40,0.55)]">
                <ArrowUpRight className="size-[0.54em]" strokeWidth={2.4} />
              </span>
              <span>Growth Stage Companies</span>
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-[35rem] text-[14.5px] leading-relaxed text-ui-500 sm:text-[15.5px]">
            Custom websites, AI automation, and creative systems built to work together.
            Get a clear roadmap, launch in weeks, and scale without busywork.
          </p>

          {/* Dual rounded-xl CTAs */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <a
              href="tel:+919677331991"
              className="inline-flex cursor-pointer items-center justify-center rounded-xl bg-[#111318] px-5 py-3 text-[13.5px] font-semibold text-white shadow-[0_14px_28px_-10px_rgba(17,19,24,0.45)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2"
            >
              Book Strategy Call
            </a>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-1.5 rounded-xl bg-white px-5 py-3 text-[13.5px] font-semibold text-ink ring-1 ring-ui-200 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:ring-ui-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2"
            >
              See Pricing
              <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </motion.div>

        {/* 3-Card Fanned Showcase + Dark Floating Base Bar */}
        <div className="relative mx-auto mt-14 w-full [perspective:1400px]" {...handlers}>
          <motion.div
            style={{
              rotateX: reduce ? 0 : rotateX,
              rotateY: reduce ? 0 : rotateY,
              transformStyle: "preserve-3d",
            }}
            className="relative"
          >
            {/* Four fanned cards */}
            <div className="relative z-10 mx-auto grid max-w-[1060px] grid-cols-1 items-end gap-5 px-2 md:grid-cols-2 lg:grid-cols-4 lg:gap-0">
              {/* Left: Lavender Blueprint Card */}
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 26, rotate: -6 }}
                animate={{ opacity: 1, y: 0, rotate: -5 }}
                whileHover={reduce ? undefined : { y: -10, rotate: -2, scale: 1.03 }}
                transition={{ duration: 0.65, ease: EASE }}
                style={{ transform: reduce ? undefined : "translateZ(24px)" }}
                className="relative overflow-hidden rounded-[22px] bg-gradient-to-br from-[#B8A8F8] via-[#A491F4] to-[#8E77EE] p-5 text-white shadow-[0_26px_50px_-20px_rgba(109,40,217,0.4)] md:-mr-4 md:mb-4"
              >
                <div className="flex items-center justify-end">
                  <span className="flex size-6 items-center justify-center rounded-full bg-white/90 text-ink">
                    <Download className="size-3" />
                  </span>
                </div>

                {/* Mini video/blueprint preview */}
                <div className="relative mt-2 rounded-xl bg-white/95 p-3 text-ink shadow-md">
                  <div className="flex items-center justify-between text-[9px] font-semibold text-ui-500">
                    <span>AI Architecture</span>
                    <span>2:14</span>
                  </div>
                  <div className="my-3 flex items-center justify-center">
                    <span className="flex size-9 items-center justify-center rounded-full bg-brand-violet text-white shadow-md">
                      <Play className="size-3.5 fill-white" />
                    </span>
                  </div>
                  <div className="h-1.5 w-2/3 rounded-full bg-brand-100" />
                </div>

                <div className="mt-5 flex items-end justify-between gap-2">
                  <div>
                    <p className="text-[12px] font-semibold leading-tight">7-Pillar AI</p>
                    <p className="text-[12px] font-semibold leading-tight text-white/90">Growth Blueprint</p>
                  </div>
                  <span className="inline-flex items-center gap-0.5 text-[9.5px] font-semibold uppercase tracking-wider text-white/90">
                    Schedule <ChevronsRight className="size-3" />
                  </span>
                </div>
              </motion.div>

              {/* Center: Crisp White Readiness Score Card */}
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                whileHover={reduce ? undefined : { y: -10, scale: 1.03 }}
                transition={{ duration: 0.65, delay: 0.08, ease: EASE }}
                style={{ transform: reduce ? undefined : "translateZ(52px)" }}
                className="relative z-20 rounded-[24px] bg-white p-6 text-ink shadow-[0_32px_70px_-22px_rgba(11,26,58,0.28)] ring-1 ring-ui-200/80"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-[15px] font-semibold leading-tight text-ink">AI Growth</p>
                    <p className="flex items-center gap-1.5 text-[15px] font-semibold leading-tight text-ink">
                      <span className="inline-flex size-4 items-center justify-center rounded-full bg-ink text-white">
                        <Sparkles className="size-2.5" />
                      </span>
                      Score
                    </p>
                  </div>
                  <span className="flex size-6 items-center justify-center rounded-full bg-ui-100 text-ui-500">
                    <Download className="size-3" />
                  </span>
                </div>

                {/* Progress bar */}
                <div className="mt-5">
                  <div className="flex justify-between text-[9px] font-semibold text-ui-400">
                    <span>Start</span>
                    <span className="text-ink">85/100</span>
                  </div>
                  <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-ui-100">
                    <div className="h-full w-[85%] rounded-full bg-gradient-to-r from-[#C4B5FD] to-brand-violet" />
                  </div>
                </div>

                {/* Three mini metric tiles */}
                <div className="mt-5 grid grid-cols-3 gap-2">
                  <div className="rounded-xl bg-ui-50 p-2.5 text-center">
                    <p className="text-[8.5px] font-medium leading-tight text-ui-500">Web &amp; Speed</p>
                    <p className="mt-2.5 text-[12px] font-bold text-ink">94/100</p>
                  </div>
                  <div className="rounded-xl bg-ui-50 p-2.5 text-center">
                    <p className="text-[8.5px] font-medium leading-tight text-ui-500">AI Systems</p>
                    <p className="mt-2.5 text-[12px] font-bold text-ink">90/100</p>
                  </div>
                  <div className="flex flex-col justify-between rounded-xl bg-ui-50 p-2.5">
                    <p className="text-[8.5px] font-medium leading-tight text-ui-500">Roadmap</p>
                    <p className="mt-2 flex items-center gap-0.5 text-[9.5px] font-bold text-ink">
                      READ <ChevronsRight className="size-3" />
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Right: Vibrant Orange-Red Strategy Workshop Card */}
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 26, rotate: 6 }}
                animate={{ opacity: 1, y: 0, rotate: 5 }}
                whileHover={reduce ? undefined : { y: -10, rotate: 2, scale: 1.03 }}
                transition={{ duration: 0.65, delay: 0.14, ease: EASE }}
                style={{ transform: reduce ? undefined : "translateZ(24px)" }}
                className="relative overflow-hidden rounded-[22px] bg-gradient-to-br from-[#FF6436] via-[#F24B22] to-[#DE3914] p-5 text-white shadow-[0_26px_50px_-20px_rgba(234,88,12,0.45)] md:-ml-4 md:mb-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-[13px] font-semibold leading-tight">AI Strategy</p>
                    <p className="text-[13px] font-semibold leading-tight">Workshop</p>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-[9px] font-bold text-[#DE3914]">
                    <Calendar className="size-2.5" /> SELECT DATE
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-[1fr_auto] items-end gap-3">
                  <div>
                    <p className="text-[11px] font-medium leading-snug text-white/95">
                      Set appointment with our team
                    </p>
                    <div className="mt-2.5 flex gap-1.5">
                      <span className="rounded-md bg-white/20 px-2 py-1 text-[9px] font-semibold">14 Days</span>
                      <span className="rounded-md bg-white/20 px-2 py-1 text-[9px] font-semibold">Live</span>
                    </div>
                  </div>

                  {/* Mini calendar dots */}
                  <div className="grid grid-cols-4 gap-1">
                    {Array.from({ length: 12 }).map((_, idx) => (
                      <span
                        key={idx}
                        className={`flex size-4 items-center justify-center rounded-full text-[7.5px] font-bold ${
                          idx === 6 || idx === 9 ? "bg-white text-[#DE3914]" : "bg-white/25 text-white"
                        }`}
                      >
                        {idx + 10}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* 4th Card: Vibrant Sky-Cyan Website & Creative Launch Card */}
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 26, rotate: 7 }}
                animate={{ opacity: 1, y: 0, rotate: 6 }}
                whileHover={reduce ? undefined : { y: -10, rotate: 2, scale: 1.03 }}
                transition={{ duration: 0.65, delay: 0.2, ease: EASE }}
                style={{ transform: reduce ? undefined : "translateZ(18px)" }}
                className="relative overflow-hidden rounded-[22px] bg-gradient-to-br from-[#38BDF8] via-[#0EA5E9] to-[#0284C7] p-5 text-white shadow-[0_26px_50px_-20px_rgba(14,165,233,0.45)] lg:-ml-3 lg:mb-6"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-[13px] font-semibold leading-tight">Website &amp;</p>
                    <p className="text-[13px] font-semibold leading-tight">Creative System</p>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-[9px] font-bold text-[#0284C7]">
                    <Zap className="size-2.5" /> 99/100 CWV
                  </span>
                </div>

                <div className="mt-4 rounded-xl bg-white/95 p-3 text-ink shadow-md">
                  <div className="flex items-center justify-between text-[9.5px] font-semibold text-ui-500">
                    <span>Next.js Launch</span>
                    <span className="text-emerald-600">Live</span>
                  </div>
                  <div className="mt-2 flex items-center gap-2">
                    <span className="flex size-7 items-center justify-center rounded-lg bg-sky-50 text-brand-sky">
                      <Globe className="size-4" />
                    </span>
                    <div>
                      <p className="text-[11px] font-bold leading-none text-ink">Conversion UI</p>
                      <p className="mt-0.5 text-[9px] text-ui-500">Brand + CRM Connected</p>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between text-[9.5px] font-semibold uppercase tracking-wider text-white/90">
                  <span>14-Day Sprint</span>
                  <span className="inline-flex items-center gap-0.5">
                    Explore <ChevronsRight className="size-3" />
                  </span>
                </div>
              </motion.div>
            </div>

            {/* Dark Floating Base Bar */}
            <div className="relative z-0 -mt-8 rounded-[26px] bg-[#111318] px-6 pb-8 pt-14 text-center text-white shadow-[0_32px_70px_-24px_rgba(17,19,24,0.6)] sm:px-10 md:-mt-12 md:pt-18">
              <h2 className="text-[clamp(1.3rem,2.2vw,1.85rem)] font-semibold tracking-[-0.02em] text-white">
                Not Just an Agency. A Growth Engine.
              </h2>
              <p className="mx-auto mt-2.5 max-w-[38rem] text-[13px] leading-relaxed text-white/70 sm:text-[14px]">
                If you&apos;re scaling a business that already works — but behind the scenes, tools and leads are
                duct-taped together — our engineering and AI team builds the system that connects it all.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
