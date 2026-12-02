"use client";

import { type ReactNode, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Heart,
  MessageCircle,
  Send,
  Sparkles,
  Star,
  type LucideIcon,
} from "lucide-react";
import Faq from "@/components/Faq";
import { ServiceCta } from "@/components/services/ServiceDetailSections";
import { tone, type ToneName } from "@/lib/palette";
import { usePrefersReducedMotion, useTilt } from "@/lib/useTilt";
import { cn } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1] as const;
const TONES: ToneName[] = ["blue", "violet", "amber", "teal", "rose", "sky"];

export type IndustryProblem = {
  icon: LucideIcon;
  problem: string;
  description: string;
  solution: string;
};

export type IndustryBenefit = {
  icon: LucideIcon;
  headline: string;
  description: string;
};

export type IndustryFaqItem = {
  question: string;
  answer: string;
};

export type IndustryConfig = {
  badge: string;
  titleLead: string;
  titleAccent: string;
  subtitle: string;
  heroImage: string;
  heroImageAlt: string;
  heroStatLeft: { label: string; value: string };
  heroStatRight: { value: string; unit: string; sub: string; pill: string };
  heroSocialCount: string;
  problemsHeading: { lead: string; accent: string };
  problemsIntro: string;
  problems: IndustryProblem[];
  benefitsHeading: { lead: string; accent: string };
  benefitsIntro: string;
  benefits: IndustryBenefit[];
  faqs: IndustryFaqItem[];
  ctaTitle: string;
  ctaDescription: string;
  ctaButtonText: string;
};

function TiltCard({ className, children, range = 5 }: { className?: string; children: ReactNode; range?: number }) {
  const { rotateX, rotateY, handlers, reduce } = useTilt(range, { stiffness: 100, damping: 20 });
  return (
    <div className="h-full [perspective:1100px]" {...handlers}>
      <motion.div
        style={{ rotateX: reduce ? 0 : rotateX, rotateY: reduce ? 0 : rotateY, transformStyle: "preserve-3d" }}
        className={cn("relative h-full", className)}
      >
        {children}
      </motion.div>
    </div>
  );
}

function IndustryHero({ c }: { c: IndustryConfig }) {
  const { rotateX, rotateY, handlers, reduce } = useTilt(4.5, { stiffness: 110, damping: 22 });

  const channels = ["Google Business", "WhatsApp AI", "Voice Receptionist", "5-Star Reviews", "Smart CRM", "Local SEO"];

  return (
    <section className="relative isolate overflow-hidden bg-white px-4 pb-10 pt-28 font-hero text-ink sm:px-6 sm:pt-32 lg:px-8">
      <div className="mx-auto max-w-[1200px]">
        {/* Centered headline + subtitle + dual pill CTAs */}
        <div className="mx-auto max-w-[48rem] text-center">
          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: EASE }}
            className="text-balance text-[clamp(2.4rem,5.2vw,4.5rem)] font-medium leading-[1.06] tracking-[-0.035em] text-ink"
          >
            {c.titleLead}{" "}
            <em className="font-hero-serif text-[1.1em] font-normal italic tracking-[-0.02em] text-brand-600">
              {c.titleAccent}
            </em>
          </motion.h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease: EASE }}
            className="mx-auto mt-5 max-w-[36rem] text-[15.5px] leading-relaxed text-ui-600 sm:text-[17px]"
          >
            {c.subtitle}
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease: EASE }}
            className="mt-7 flex flex-wrap items-center justify-center gap-3.5"
          >
            <a
              href="#product-cta"
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-ink px-6 py-3 text-[14px] font-semibold text-white shadow-[0_14px_28px_-12px_rgba(11,26,58,0.45)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2"
            >
              Get Started Free
              <ArrowRight className="size-4" />
            </a>
            <Link
              href="/pricing"
              className="inline-flex items-center justify-center rounded-full border border-ui-300 bg-white px-6 py-3 text-[14px] font-semibold text-ink transition-colors duration-200 hover:border-ink hover:bg-ui-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2"
            >
              See Pricing
            </Link>
          </motion.div>
        </div>

        {/* Interactive 3D Hero Stage */}
        <div className="relative mx-auto mt-12 max-w-[980px] [perspective:1400px]" {...handlers}>
          {/* Subtle concentric arcs + warm/sky aura */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 bottom-0 -z-10 h-[85%] rounded-t-full bg-gradient-to-t from-amber-100/55 via-sky-bottom/45 to-transparent blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 bottom-0 -z-10 h-[310px] w-[540px] -translate-x-1/2 rounded-t-full border border-ui-200/70"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 bottom-0 -z-10 h-[370px] w-[680px] -translate-x-1/2 rounded-t-full border border-ui-200/45"
          />

          <motion.div
            style={{
              rotateX: reduce ? 0 : rotateX,
              rotateY: reduce ? 0 : rotateY,
              transformStyle: "preserve-3d",
            }}
            className="relative flex min-h-[340px] items-end justify-center pt-6 sm:min-h-[390px]"
          >
            {/* 1. Top-left mini photo card */}
            <motion.div
              whileHover={reduce ? undefined : { scale: 1.07, y: -6, rotate: -2 }}
              transition={{ type: "spring", stiffness: 280, damping: 20 }}
              style={{ transform: reduce ? undefined : "translateZ(48px)" }}
              className="absolute left-[4%] top-4 hidden w-36 overflow-hidden rounded-2xl bg-white p-1.5 shadow-[0_20px_40px_-18px_rgba(11,26,58,0.25)] ring-1 ring-ui-200/70 md:block lg:left-[8%]"
            >
              <div className="relative h-28 overflow-hidden rounded-xl bg-ui-100">
                <Image src={c.heroImage} alt="" fill sizes="144px" className="object-cover" />
                <span className="absolute left-2 top-2 rounded-full bg-white/90 px-2 py-0.5 text-[9.5px] font-semibold text-ink shadow-xs">
                  24/7 AI
                </span>
              </div>
            </motion.div>

            {/* 2. Middle-left 5-star pill */}
            <motion.div
              whileHover={reduce ? undefined : { scale: 1.08, y: -4 }}
              transition={{ type: "spring", stiffness: 300, damping: 18 }}
              style={{ transform: reduce ? undefined : "translateZ(68px)" }}
              className="absolute left-[14%] top-[10.5rem] hidden items-center gap-1 rounded-full bg-[#F5D0FE] px-3.5 py-2 shadow-[0_14px_28px_-14px_rgba(168,85,247,0.45)] md:flex lg:left-[18%]"
            >
              {[0, 1, 2, 3, 4].map((idx) => (
                <Star key={idx} className="size-3.5 fill-ink text-ink" />
              ))}
            </motion.div>

            {/* 3. Bottom-left warm yellow metric card */}
            <motion.div
              whileHover={reduce ? undefined : { scale: 1.06, y: -6 }}
              transition={{ type: "spring", stiffness: 280, damping: 20 }}
              style={{ transform: reduce ? undefined : "translateZ(54px)" }}
              className="absolute bottom-8 left-[2%] hidden items-center gap-3.5 rounded-2xl bg-[#FDE68A] px-4 py-3.5 shadow-[0_20px_40px_-18px_rgba(217,119,6,0.35)] md:flex lg:left-[4%]"
            >
              <div className="flex items-end gap-1" aria-hidden="true">
                <span className="h-3.5 w-1.5 rounded-full bg-ink" />
                <span className="h-6 w-1.5 rounded-full bg-ink" />
                <span className="h-4.5 w-1.5 rounded-full bg-ink" />
                <span className="h-7 w-1.5 rounded-full bg-ink" />
              </div>
              <div>
                <p className="text-[10.5px] font-medium text-ink/75">{c.heroStatLeft.label}</p>
                <p className="text-[1.35rem] font-bold leading-none tracking-tight text-ink">{c.heroStatLeft.value}</p>
              </div>
            </motion.div>

            {/* Center iPhone frame */}
            <motion.div
              whileHover={reduce ? undefined : { y: -6 }}
              transition={{ type: "spring", stiffness: 240, damping: 22 }}
              style={{ transform: reduce ? undefined : "translateZ(30px)" }}
              className="relative z-10 w-[260px] rounded-t-[36px] bg-ink p-2 pb-0 shadow-[0_30px_70px_-24px_rgba(11,26,58,0.45)] sm:w-[290px]"
            >
              <div className="relative h-[300px] overflow-hidden rounded-t-[28px] bg-ui-100 sm:h-[330px]">
                <Image
                  src={c.heroImage}
                  alt={c.heroImageAlt}
                  fill
                  priority
                  sizes="290px"
                  className="object-cover"
                />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-ink/35 via-transparent to-ink/25" />
                <div className="relative z-10 flex items-center justify-between px-3.5 pt-3.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-semibold text-ink backdrop-blur-sm">
                    <Sparkles className="size-3 text-brand-600" />
                    {c.badge}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-rose-500 px-2.5 py-0.5 text-[10px] font-semibold text-white">
                    <span className="size-1.5 rounded-full bg-white" />
                    Live
                  </span>
                </div>
              </div>
            </motion.div>

            {/* 4. Top-right mint green stat card */}
            <motion.div
              whileHover={reduce ? undefined : { scale: 1.06, y: -6, rotate: 2 }}
              transition={{ type: "spring", stiffness: 280, damping: 20 }}
              style={{ transform: reduce ? undefined : "translateZ(58px)" }}
              className="absolute right-[4%] top-6 hidden w-56 rounded-2xl bg-[#BBF7D0] p-4 shadow-[0_22px_44px_-18px_rgba(22,163,74,0.3)] md:block lg:right-[7%]"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-[1.8rem] font-bold leading-none tracking-tight text-ink">
                    {c.heroStatRight.value}{" "}
                    <span className="text-[13px] font-semibold text-ink/80">{c.heroStatRight.unit}</span>
                  </p>
                  <p className="mt-1 text-[11px] font-medium text-ink/75">{c.heroStatRight.sub}</p>
                  <span className="mt-2.5 inline-block rounded-full bg-white/90 px-2.5 py-0.5 text-[10.5px] font-semibold text-ink">
                    {c.heroStatRight.pill}
                  </span>
                </div>
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/80 text-emerald-700 shadow-xs">
                  <BarChart3 className="size-5" />
                </span>
              </div>
            </motion.div>

            {/* 5. Bottom-right white engagement card */}
            <motion.div
              whileHover={reduce ? undefined : { scale: 1.06, y: -6 }}
              transition={{ type: "spring", stiffness: 280, damping: 20 }}
              style={{ transform: reduce ? undefined : "translateZ(46px)" }}
              className="absolute bottom-6 right-[2%] hidden w-48 rounded-2xl bg-white p-2.5 shadow-[0_22px_44px_-18px_rgba(11,26,58,0.28)] ring-1 ring-ui-200/70 md:block lg:right-[4%]"
            >
              <div className="relative h-24 overflow-hidden rounded-xl bg-ui-100">
                <Image src={c.heroImage} alt="" fill sizes="192px" className="object-cover object-top" />
                <span className="absolute bottom-2 left-2 rounded-lg bg-ink/90 px-2 py-0.5 text-[10px] font-bold text-white">
                  {c.heroSocialCount}
                </span>
              </div>
              <div className="mt-2 flex items-center justify-between px-1 text-ui-400">
                <div className="flex items-center gap-2">
                  <Heart className="size-3.5 fill-rose-500 text-rose-500" />
                  <MessageCircle className="size-3.5" />
                </div>
                <Send className="size-3.5" />
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom channel strip */}
        <div className="mt-8 border-t border-ui-200/70 pt-6">
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[13px] font-semibold tracking-wide text-ui-400">
            {channels.map((ch) => (
              <span key={ch}>{ch}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function IndustryTemplate({ config: c }: { config: IndustryConfig }) {
  const [activeProblem, setActiveProblem] = useState(0);
  const reduce = usePrefersReducedMotion();

  const currentProblem = c.problems[activeProblem] ?? c.problems[0];
  const currentTone = tone(TONES[activeProblem % TONES.length]);
  const CurrentIcon = currentProblem.icon;

  return (
    <div className="min-h-screen bg-white font-hero text-ink">
      <IndustryHero c={c} />

      {/* Problems -> AI Solutions (Interactive Split 3D Stage) */}
      <section className="px-4 py-14 sm:px-6 md:py-24 lg:px-8">
        <div className="mx-auto max-w-[1320px]">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <h2 className="max-w-[16em] text-balance text-[clamp(2rem,3.6vw,3.2rem)] font-light leading-[1.06] tracking-[-0.03em] text-ink">
              {c.problemsHeading.lead}{" "}
              <em className="font-hero-serif text-[1.12em] font-normal italic tracking-[-0.02em] text-brand-600">
                {c.problemsHeading.accent}
              </em>
            </h2>
            <p className="max-w-[28rem] text-[15.5px] leading-relaxed text-ui-600">{c.problemsIntro}</p>
          </div>

          <div className="mt-12 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left: Interactive 01 / 02 / 03 challenge list */}
            <div className="space-y-3 lg:col-span-5">
              {c.problems.map((item, i) => {
                const Icon = item.icon;
                const t = tone(TONES[i % TONES.length]);
                const isActive = activeProblem === i;
                return (
                  <button
                    key={item.problem}
                    type="button"
                    onClick={() => setActiveProblem(i)}
                    className={cn(
                      "group flex w-full cursor-pointer items-start gap-4 rounded-[22px] p-5 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600",
                      isActive
                        ? "bg-white shadow-[0_22px_48px_-22px_rgba(11,26,58,0.18)] ring-1 ring-brand-200/80"
                        : "bg-ui-50/60 hover:bg-ui-50"
                    )}
                  >
                    <span
                      className="flex size-11 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105"
                      style={{ background: `linear-gradient(145deg, ${t.stage[0]}, ${t.stage[1]})`, color: t.accent }}
                    >
                      <Icon className="size-5" strokeWidth={1.9} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-bold tracking-widest text-ui-400">
                          0{i + 1}
                        </span>
                        {isActive && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2.5 py-0.5 text-[10.5px] font-semibold text-brand-600">
                            Active
                          </span>
                        )}
                      </div>
                      <h3 className="mt-1 text-[1.05rem] font-semibold leading-snug tracking-[-0.015em] text-ink">
                        {item.problem}
                      </h3>
                      <p className="mt-1.5 text-[13.5px] leading-relaxed text-ui-500">{item.description}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right: Animated 3D AI Solution Stage */}
            <div className="lg:col-span-7">
              <TiltCard
                range={6}
                className="relative overflow-hidden rounded-[32px] p-6 ring-1 ring-brand-100/90 shadow-[0_30px_70px_-30px_rgba(37,99,235,0.2)] sm:p-9"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 -z-10 transition-colors duration-500"
                  style={{
                    background: `linear-gradient(145deg, ${currentTone.stage[0]} 0%, #FFFFFF 55%, #EFF6FF 100%)`,
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 -z-10 size-64 rounded-full bg-sky-top/30 blur-3xl"
                />

                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentProblem.problem}
                    initial={reduce ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? undefined : { opacity: 0, y: -10 }}
                    transition={{ duration: 0.35, ease: EASE }}
                    className="relative flex flex-col justify-between gap-8 [transform-style:preserve-3d]"
                  >
                    {/* Top bar */}
                    <div
                      className="flex flex-wrap items-center justify-between gap-3"
                      style={{ transform: reduce ? undefined : "translateZ(24px)" }}
                    >
                      <span className="inline-flex items-center gap-2 rounded-full bg-white/95 px-3.5 py-1.5 text-[12px] font-semibold text-ink shadow-xs">
                        <CheckCircle2 className="size-4 text-brand-600" />
                        AiMT AI Solution
                      </span>
                      <span
                        className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11.5px] font-semibold"
                        style={{ backgroundColor: currentTone.stage[0], color: currentTone.accent }}
                      >
                        <CurrentIcon className="size-3.5" />
                        {c.badge}
                      </span>
                    </div>

                    {/* Central floating solution card */}
                    <div
                      className="grid grid-cols-1 items-center gap-6 rounded-[24px] bg-white/95 p-6 shadow-[0_22px_48px_-24px_rgba(11,26,58,0.22)] ring-1 ring-white sm:grid-cols-[1fr_auto] sm:p-7"
                      style={{ transform: reduce ? undefined : "translateZ(42px)" }}
                    >
                      <div>
                        <p className="text-[12px] font-semibold uppercase tracking-wider text-brand-600">
                          Solved automatically
                        </p>
                        <p className="mt-2.5 text-[clamp(1.15rem,1.8vw,1.45rem)] font-medium leading-snug tracking-[-0.02em] text-ink">
                          {currentProblem.solution}
                        </p>
                        <a
                          href="tel:+919677331991"
                          className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[13px] font-semibold text-white shadow-sm transition-transform duration-200 hover:-translate-y-0.5 hover:bg-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
                        >
                          See it live for {c.badge}
                          <ArrowRight className="size-3.5" />
                        </a>
                      </div>

                      <div className="relative h-36 w-full overflow-hidden rounded-2xl bg-ui-100 sm:h-40 sm:w-36">
                        <Image
                          src={c.heroImage}
                          alt={c.heroImageAlt}
                          fill
                          sizes="160px"
                          className="object-cover"
                        />
                      </div>
                    </div>

                    {/* Bottom metric strip */}
                    <div
                      className="grid grid-cols-2 gap-4"
                      style={{ transform: reduce ? undefined : "translateZ(28px)" }}
                    >
                      <div className="rounded-2xl bg-white/85 px-4 py-3 ring-1 ring-ui-200/60 backdrop-blur-sm">
                        <p className="text-[11px] font-medium text-ui-500">{c.heroStatLeft.label}</p>
                        <p className="mt-0.5 text-[1.3rem] font-bold tracking-tight text-ink">{c.heroStatLeft.value}</p>
                      </div>
                      <div className="rounded-2xl bg-white/85 px-4 py-3 ring-1 ring-ui-200/60 backdrop-blur-sm">
                        <p className="text-[11px] font-medium text-ui-500">{c.heroStatRight.sub}</p>
                        <p className="mt-0.5 text-[1.3rem] font-bold tracking-tight text-brand-600">
                          {c.heroStatRight.value} {c.heroStatRight.unit}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </TiltCard>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Bento */}
      <section className="bg-white px-4 py-14 sm:px-6 md:py-24 lg:px-8">
        <div className="mx-auto max-w-[1320px]">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <h2 className="max-w-[16em] text-balance text-[clamp(2rem,3.6vw,3.2rem)] font-light leading-[1.06] tracking-[-0.03em] text-ink">
              {c.benefitsHeading.lead}{" "}
              <em className="font-hero-serif text-[1.12em] font-normal italic tracking-[-0.02em] text-brand-600">
                {c.benefitsHeading.accent}
              </em>
            </h2>
            <p className="max-w-[28rem] text-[15.5px] leading-relaxed text-ui-600">{c.benefitsIntro}</p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
            {/* 0. Featured wide spotlight card */}
            {c.benefits[0] && (() => {
              const b = c.benefits[0];
              const Icon = b.icon;
              const t = tone("blue");
              return (
                <motion.div
                  initial={reduce ? false : { opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.65, ease: EASE }}
                  className="md:col-span-2 lg:col-span-7"
                >
                  <TiltCard
                    range={5}
                    className="group grid h-full grid-cols-1 items-center gap-6 overflow-hidden rounded-[28px] bg-gradient-to-br from-[#EFF6FF] via-white to-[#ECFEFF] p-7 ring-1 ring-brand-100/90 shadow-[0_22px_50px_-26px_rgba(37,99,235,0.2)] sm:grid-cols-[1.15fr_0.85fr] sm:p-8"
                  >
                    <div style={{ transform: reduce ? undefined : "translateZ(24px)" }}>
                      <span
                        className="inline-flex size-12 items-center justify-center rounded-2xl shadow-xs"
                        style={{ background: `linear-gradient(145deg, ${t.stage[0]}, ${t.stage[1]})`, color: t.accent }}
                      >
                        <Icon className="size-5" strokeWidth={1.9} />
                      </span>
                      <h3 className="mt-5 text-[1.35rem] font-semibold tracking-[-0.02em] text-ink">{b.headline}</h3>
                      <p className="mt-2.5 text-[14.5px] leading-relaxed text-ui-600">{b.description}</p>
                    </div>

                    <div
                      className="relative h-48 overflow-hidden rounded-2xl bg-ui-100 shadow-md sm:h-56"
                      style={{ transform: reduce ? undefined : "translateZ(36px)" }}
                    >
                      <Image
                        src={c.heroImage}
                        alt={c.heroImageAlt}
                        fill
                        sizes="(min-width: 1024px) 25vw, 100vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-ink shadow-sm">
                        <Sparkles className="size-3 text-brand-600" />
                        Tailored for {c.badge}
                      </span>
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })()}

            {/* 1. Multilingual / channel card */}
            {c.benefits[1] && (() => {
              const b = c.benefits[1];
              const Icon = b.icon;
              const t = tone("violet");
              return (
                <motion.div
                  initial={reduce ? false : { opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.65, ease: EASE, delay: 0.06 }}
                  className="lg:col-span-5"
                >
                  <TiltCard
                    range={6}
                    className="flex h-full flex-col justify-between rounded-[28px] bg-gradient-to-br from-[#F5F3FF] via-white to-[#EEF2FF] p-7 ring-1 ring-violet-200/70 shadow-[0_22px_50px_-26px_rgba(124,58,237,0.18)] sm:p-8"
                  >
                    <div style={{ transform: reduce ? undefined : "translateZ(22px)" }}>
                      <span
                        className="inline-flex size-12 items-center justify-center rounded-2xl shadow-xs"
                        style={{ background: `linear-gradient(145deg, ${t.stage[0]}, ${t.stage[1]})`, color: t.accent }}
                      >
                        <Icon className="size-5" strokeWidth={1.9} />
                      </span>
                      <h3 className="mt-5 text-[1.25rem] font-semibold tracking-[-0.015em] text-ink">{b.headline}</h3>
                      <p className="mt-2 text-[14px] leading-relaxed text-ui-600">{b.description}</p>
                    </div>

                    <div
                      className="mt-6 flex flex-wrap gap-2"
                      style={{ transform: reduce ? undefined : "translateZ(30px)" }}
                    >
                      {["English", "Hindi", "Tamil", "WhatsApp", "Voice"].map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-white px-3 py-1 text-[12px] font-medium text-ink shadow-xs ring-1 ring-violet-200/70"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })()}

            {/* 2, 3, 4. Three distinct pastel 3D cards */}
            {c.benefits.slice(2, 5).map((b, idx) => {
              const Icon = b.icon;
              const paletteMap: { toneName: ToneName; bg: string; ring: string; chip: string }[] = [
                { toneName: "amber", bg: "from-[#FFFBEB] via-white to-[#FEF3C7]/45", ring: "ring-amber-200/70", chip: "Live metrics" },
                { toneName: "teal", bg: "from-[#ECFDF5] via-white to-[#D1FAE5]/45", ring: "ring-emerald-200/70", chip: "24h go-live" },
                { toneName: "rose", bg: "from-[#FFF1F2] via-white to-[#FFE4E6]/45", ring: "ring-rose-200/70", chip: "From ₹299/mo" },
              ];
              const style = paletteMap[idx % paletteMap.length];
              const t = tone(style.toneName);
              return (
                <motion.div
                  key={b.headline}
                  initial={reduce ? false : { opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.65, ease: EASE, delay: 0.08 + idx * 0.06 }}
                  className="lg:col-span-4"
                >
                  <TiltCard
                    range={6}
                    className={cn(
                      "flex h-full flex-col justify-between rounded-[26px] bg-gradient-to-br p-6 ring-1 shadow-[0_20px_44px_-24px_rgba(11,26,58,0.16)] sm:p-7",
                      style.bg,
                      style.ring
                    )}
                  >
                    <div>
                      <div
                        className="flex items-center justify-between gap-3"
                        style={{ transform: reduce ? undefined : "translateZ(26px)" }}
                      >
                        <span
                          className="inline-flex size-11 items-center justify-center rounded-xl shadow-xs"
                          style={{ background: `linear-gradient(145deg, ${t.stage[0]}, ${t.stage[1]})`, color: t.accent }}
                        >
                          <Icon className="size-5" strokeWidth={1.9} />
                        </span>
                        <span
                          className="rounded-full bg-white px-3 py-1 text-[11px] font-semibold shadow-xs"
                          style={{ color: t.accent }}
                        >
                          {style.chip}
                        </span>
                      </div>

                      <h3
                        className="mt-5 text-[1.15rem] font-semibold tracking-[-0.015em] text-ink"
                        style={{ transform: reduce ? undefined : "translateZ(20px)" }}
                      >
                        {b.headline}
                      </h3>
                      <p
                        className="mt-2 text-[14px] leading-relaxed text-ui-600"
                        style={{ transform: reduce ? undefined : "translateZ(12px)" }}
                      >
                        {b.description}
                      </p>
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}

            {/* 5. Full-width Dedicated Support strip */}
            {c.benefits[5] && (() => {
              const b = c.benefits[5];
              const Icon = b.icon;
              const t = tone("sky");
              return (
                <motion.div
                  initial={reduce ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.65, ease: EASE, delay: 0.16 }}
                  className="md:col-span-2 lg:col-span-12"
                >
                  <TiltCard
                    range={3}
                    className="flex flex-col items-start justify-between gap-6 rounded-[26px] bg-gradient-to-r from-[#F0F7FF] via-white to-[#F5F3FF] p-6 ring-1 ring-brand-100/90 shadow-[0_20px_44px_-26px_rgba(37,99,235,0.16)] sm:flex-row sm:items-center sm:px-8 sm:py-7"
                  >
                    <div
                      className="flex items-start gap-4 sm:items-center"
                      style={{ transform: reduce ? undefined : "translateZ(20px)" }}
                    >
                      <span
                        className="inline-flex size-12 shrink-0 items-center justify-center rounded-2xl shadow-xs"
                        style={{ background: `linear-gradient(145deg, ${t.stage[0]}, ${t.stage[1]})`, color: t.accent }}
                      >
                        <Icon className="size-5" strokeWidth={1.9} />
                      </span>
                      <div>
                        <h3 className="text-[1.15rem] font-semibold tracking-[-0.015em] text-ink">{b.headline}</h3>
                        <p className="mt-1 text-[14px] leading-relaxed text-ui-600">{b.description}</p>
                      </div>
                    </div>

                    <a
                      href="tel:+919677331991"
                      style={{ transform: reduce ? undefined : "translateZ(26px)" }}
                      className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[13.5px] font-semibold text-ink ring-1 ring-ui-200 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:ring-brand-300 hover:text-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
                    >
                      Talk to our team
                      <ArrowRight className="size-4" />
                    </a>
                  </TiltCard>
                </motion.div>
              );
            })()}
          </div>
        </div>
      </section>

      <Faq items={c.faqs} />

      <ServiceCta
        title={c.ctaTitle}
        description={c.ctaDescription}
        buttonText={c.ctaButtonText}
      />
    </div>
  );
}
