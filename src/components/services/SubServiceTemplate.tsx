"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDownLeft, ArrowUpRight, Code2, Lightbulb, Link2, PhoneCall, type LucideIcon } from "lucide-react";
import { usePrefersReducedMotion } from "@/lib/useTilt";
import { tone, type ToneName } from "@/lib/palette";
import { cn } from "@/lib/utils";
import { button } from "@/lib/buttonStyles";
import CrmFormModal from "@/components/CrmFormModal";
import ServiceDetailSections, { ServiceCta, ServiceLayers, type ServiceDetails } from "@/components/services/ServiceDetailSections";
import OurWorkPortfolio, { type OurWorkConfig } from "@/components/services/OurWorkPortfolio";

const EASE = [0.16, 1, 0.3, 1] as const;

export type SubServiceCapability = {
  id: string;
  title: string;
  description: string;
  features: string[];
  metricLabel: string;
  metricValue: string;
  icon: LucideIcon;
  accentBg: string;
};

export type SubServiceStatOrStep = {
  badge: string;
  title: string;
  description: string;
  icon: LucideIcon;
  accentBg: string;
};

export type SubServiceShowcaseItem = {
  category: string;
  title: string;
  description: string;
  tags: string[];
  metric: string;
  accentBg: string;
};

export type HeroPlatformKind = "wordpress" | "shopify" | "wix" | "squarespace" | "webflow" | "custom";

export type HeroPlatformItem = {
  label: string;
  kind: HeroPlatformKind;
};

export type PlatformQuestionItem = {
  title: string;
  description: string;
  cta: string;
  icons?: HeroPlatformKind[];
};

export type PlatformQuestionsConfig = {
  headingLead: string;
  headingAccent: string;
  intro: string;
  items: PlatformQuestionItem[];
};

export type SubServiceConfig = {
  /* Hero tone matching the navbar icon colour */
  heroTone?: ToneName;
  /* Section 1: Hero */
  heroBadgeTag: string;
  heroBadgeText: string;
  heroTitleLead: string;
  heroTitleAccent: string;
  heroDescription: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  heroPlatformsHeading?: string;
  heroPlatforms?: HeroPlatformItem[];
  heroCallSub?: string;
  heroTrustCount: string;
  heroTrustLabel: string;
  heroImage: string;
  heroImageAlt: string;
  heroCredentialTitle: string;
  heroCredentialSub: string;
  heroMetricLabel: string;
  heroMetricValue: string;
  heroMetricBg: string;
  heroIcon: LucideIcon;

  /* Section 2: About This Service */
  aboutTag: string;
  aboutTitleLead: string;
  aboutTitleAccent: string;
  aboutDescription: string;
  aboutBullets: [string, string, string];
  aboutStatValue: string;
  aboutStatLabel: string;
  aboutPrimaryCta: string;
  aboutSecondaryCta: string;

  /* Optional legacy fields kept for config compatibility */
  capabilitiesHeadingLead?: string;
  capabilitiesHeadingAccent?: string;
  capabilitiesDescription?: string;
  capabilities?: SubServiceCapability[];
  section3HeadingLead?: string;
  section3HeadingAccent?: string;
  section3Description?: string;
  section3Items?: SubServiceStatOrStep[];
  section3Pills?: string[];
  showcaseHeadingLead?: string;
  showcaseHeadingAccent?: string;
  showcaseDescription?: string;
  showcaseItems?: SubServiceShowcaseItem[];

  /* The four detail sections: core services, why this team, built-in features, easy steps */
  details: ServiceDetails;

  /* Optional portfolio showcase (used on the Website services subpage) */
  ourWork?: OurWorkConfig;

  /* Optional platform questions grid (used on the Website services subpage) */
  platformQuestions?: PlatformQuestionsConfig;

  /* Section 5: Conversion CTA */
  ctaTitle: string;
  ctaDescription: string;
  ctaButtonText: string;

  /* Optional CRM popup form config (when set, primary CTAs open the popup modal) */
  popupFormData?: string;
  popupEyebrow?: string;
  popupTitle?: string;
  popupSubtitle?: string;
};

/** One bento tile of the hero: rises into view, floats at its own depth, and lifts on hover. */
function Tile({
  className,
  children,
  delay,
  z,
  reduced,
}: {
  className?: string;
  children: React.ReactNode;
  delay: number;
  z: number;
  reduced: boolean;
}) {
  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 36 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay, ease: EASE }}
      style={{ transform: reduced ? undefined : `translateZ(${z}px)` }}
      className={cn("relative", className)}
    >
      <motion.div
        animate={reduced ? undefined : { y: [0, -6, 0] }}
        transition={{ duration: 5 + delay * 3, repeat: Infinity, ease: "easeInOut", delay }}
        className="size-full"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

/** A round button floating around the headline, at its own depth. */
function Orb({
  className,
  children,
  dark,
  outline,
  toneColors,
  delay,
  z,
  reduced,
}: {
  className: string;
  children: React.ReactNode;
  dark?: boolean;
  outline?: boolean;
  toneColors?: { stage: [string, string]; accent: string };
  delay: number;
  z: number;
  reduced: boolean;
}) {
  return (
    <div className={cn("absolute hidden md:block", className)} style={{ transform: reduced ? undefined : `translateZ(${z}px)` }} aria-hidden="true">
      <motion.span
        animate={reduced ? undefined : { y: [0, -9, 0], rotate: [0, 6, 0] }}
        transition={{ duration: 5.5 + delay * 2, repeat: Infinity, ease: "easeInOut", delay }}
        style={
          !dark && !outline && toneColors
            ? { background: `linear-gradient(145deg, ${toneColors.stage[0]}, ${toneColors.stage[1]})`, color: toneColors.accent }
            : undefined
        }
        className={cn(
          "flex items-center justify-center rounded-full",
          dark ? "size-12 bg-ink text-white" : outline ? "size-12 border border-ink/80 bg-white text-ink" : "size-14 bg-aqua-pale text-ink",
          "shadow-[0_18px_24px_-14px_rgba(7,20,46,0.35)] lg:size-16"
        )}
      >
        {children}
      </motion.span>
    </div>
  );
}

/** Crisp brand/platform marks for the optional hero platform strip. */
function PlatformBadgeIcon({ kind }: { kind: HeroPlatformKind }) {
  switch (kind) {
    case "wordpress":
      return (
        <span className="flex size-8 items-center justify-center rounded-lg bg-white text-ink shadow-xs ring-1 ring-ink/8">
          <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden="true">
            <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm-8.3 10c0-1.2.26-2.34.72-3.37l3.95 10.82A8.32 8.32 0 0 1 3.7 12Zm8.3 8.3c-.82 0-1.6-.12-2.35-.34l2.5-7.25 2.56 7c.02.04.04.08.07.12a8.26 8.26 0 0 1-2.78.47Zm1.14-12.19c.5-.03.95-.08.95-.08.45-.05.4-.71-.05-.68 0 0-1.35.1-2.22.1-.82 0-2.19-.1-2.19-.1-.45-.03-.5.66-.05.68 0 0 .42.05.87.08l1.29 3.53-1.81 5.44-3.02-8.97c.5-.03.95-.08.95-.08.45-.05.4-.71-.05-.68 0 0-1.35.1-2.22.1-.16 0-.34 0-.53-.01A8.3 8.3 0 0 1 18.8 7.45c-.04 0-.09-.01-.14-.01-.82 0-1.4.71-1.4 1.48 0 .69.4 1.27.82 1.96.32.55.69 1.27.69 2.3 0 .71-.27 1.54-.64 2.69l-.84 2.8-3.15-9.56Zm3.18 10.98 2.54-7.35c.47-1.18.63-2.13.63-2.97 0-.31-.02-.59-.06-.86a8.31 8.31 0 0 1-3.11 11.18Z" />
          </svg>
        </span>
      );
    case "shopify":
      return (
        <span className="flex size-8 items-center justify-center rounded-lg bg-white text-ink shadow-xs ring-1 ring-ink/8">
          <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden="true">
            <path d="M16.6 7.2 15.8 5.2a1.2 1.2 0 0 0-1.1-.7h-.3a2.4 2.4 0 0 0-4.8 0h-.3a1.2 1.2 0 0 0-1.1.7L7.4 7.2H5.8L4.5 19.3a1.2 1.2 0 0 0 1.2 1.3h12.6a1.2 1.2 0 0 0 1.2-1.3L18.2 7.2h-1.6Z" fill="#0B1A3A" />
            <path d="M10.4 7.2a1.6 1.6 0 0 1 3.2 0" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" />
            <text x="12" y="16.2" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#fff" fontFamily="sans-serif">S</text>
          </svg>
        </span>
      );
    case "wix":
      return (
        <span className="flex h-8 min-w-10 items-center justify-center rounded-lg bg-white px-1.5 text-[11px] font-black tracking-tight text-ink shadow-xs ring-1 ring-ink/8">
          WIX
        </span>
      );
    case "squarespace":
      return (
        <span className="flex size-8 items-center justify-center rounded-lg bg-white text-ink shadow-xs ring-1 ring-ink/8">
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15.5 7.5a3.5 3.5 0 0 0-5 0l-4 4a3.5 3.5 0 0 0 5 5l1.5-1.5" />
            <path d="M8.5 16.5a3.5 3.5 0 0 0 5 0l4-4a3.5 3.5 0 0 0-5-5L11 9" />
          </svg>
        </span>
      );
    case "webflow":
      return (
        <span className="flex size-8 items-center justify-center rounded-lg bg-white text-ink shadow-xs ring-1 ring-ink/8">
          <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden="true">
            <path d="M18.9 6.5 15.6 17.5h-3.1l-1.5-5.3-2.4 5.3H5.4L3 6.5h3.1l1.2 5.6L9.7 6.5h2.6l1.4 5.6 1.8-5.6h3.4Z" />
          </svg>
        </span>
      );
    case "custom":
    default:
      return (
        <span className="flex size-8 items-center justify-center rounded-lg bg-brand-50 text-brand-600 shadow-xs ring-1 ring-brand-200/70">
          <Code2 className="size-4.5" strokeWidth={2.2} />
        </span>
      );
  }
}

export default function SubServiceTemplate({ config }: { config: SubServiceConfig }) {
  const [popupOpen, setPopupOpen] = useState(false);
  const hasPopup = Boolean(config.popupFormData);
  const openPopup = () => setPopupOpen(true);

  const reduce = usePrefersReducedMotion();
  // The hero holds still under the pointer; only its own slow float moves.
  const isReduced = reduce;
  const heroTone = tone(config.heroTone ?? "sky");

  const HeroIcon = config.heroIcon;
  // "500+ businesses" reads as a big number and its label
  const [trustBig, ...trustWords] = config.heroTrustCount.split(" ");
  const trustRest = trustWords.join(" ");

  return (
    <div className="min-h-screen bg-white font-hero text-ink">
      {/* 1. Hero: a centred headline with floating round buttons, an intro and call to action, and a row of five tiles */}
      <section className="relative overflow-x-clip bg-white px-4 pb-14 pt-28 sm:px-6 sm:pt-32 md:pb-20 lg:px-8">
        <div className="mx-auto max-w-[1320px] [perspective:1600px]">
          <div className="relative [transform-style:preserve-3d]">
            {/* Floating round buttons around the headline */}
            <Orb className="left-[1%] top-0" z={60} delay={0.2} toneColors={heroTone} reduced={isReduced}>
              <HeroIcon className="size-6" strokeWidth={1.8} />
            </Orb>
            <Orb className="left-[7%] top-[5.5rem] lg:top-[6.5rem]" z={90} delay={0.6} dark reduced={isReduced}>
              <Link2 className="size-5" strokeWidth={2} />
            </Orb>
            <Orb className="right-[1%] top-1" z={70} delay={0.4} toneColors={heroTone} reduced={isReduced}>
              <Lightbulb className="size-6" strokeWidth={1.8} />
            </Orb>
            <Orb className="right-[7%] top-[6rem] lg:top-[7rem]" z={100} delay={0.8} outline reduced={isReduced}>
              <ArrowDownLeft className="size-5" strokeWidth={2} />
            </Orb>

            {/* Headline */}
            <h1 className="mx-auto max-w-[15em] text-balance text-center text-[clamp(2.3rem,5.3vw,4.9rem)] font-medium leading-[1.12] tracking-[-0.035em] text-ink [transform:translateZ(30px)]">
              {config.heroTitleLead}{" "}
              <span className="relative isolate inline-block px-[0.28em]">
                <motion.span
                  aria-hidden="true"
                  className="absolute inset-x-0 inset-y-[0.02em] -z-10 origin-left rounded-full"
                  style={{ backgroundColor: heroTone.stage[0] }}
                  initial={isReduced ? false : { scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.9, delay: 0.4, ease: EASE }}
                />
                {config.heroTitleAccent}
              </span>
            </h1>

            {/* Intro on the left, action on the right */}
            <div className="mt-7 flex flex-col items-center gap-6 text-center md:flex-row md:items-end md:justify-between md:text-left">
              <p className="max-w-[22rem] text-[14.5px] leading-relaxed text-ink/75">{config.heroDescription}</p>
              <div className="flex flex-col gap-3 sm:flex-row">
                {hasPopup ? (
                  <button type="button" onClick={openPopup} className={cn(button.primary, "cursor-pointer")}>
                    {config.heroPrimaryCta}
                    <ArrowUpRight className="size-[18px]" strokeWidth={2.2} aria-hidden="true" />
                  </button>
                ) : (
                  <a href="tel:+919677331991" className={button.primary}>
                    {config.heroPrimaryCta}
                    <ArrowUpRight className="size-[18px]" strokeWidth={2.2} aria-hidden="true" />
                  </a>
                )}
                <a href="#how-it-works" className={button.secondary}>
                  {config.heroSecondaryCta}
                </a>
              </div>
            </div>

            {/* Optional platforms strip (used on Website Services hero) */}
            {config.heroPlatforms && config.heroPlatforms.length > 0 && (
              <div className="mt-8">
                {config.heroPlatformsHeading && (
                  <p className="text-center text-[12.5px] font-medium tracking-[-0.01em] text-ui-500">
                    {config.heroPlatformsHeading}
                  </p>
                )}
                <div className="mx-auto mt-3.5 grid max-w-[920px] grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                  {config.heroPlatforms.map((platform) => (
                    <div
                      key={platform.label}
                      className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-ui-200/70 bg-ui-50/70 px-3 py-3.5 text-center shadow-[0_10px_24px_-18px_rgba(11,26,58,0.2)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-white"
                    >
                      <PlatformBadgeIcon kind={platform.kind} />
                      <span className="text-[12px] font-semibold tracking-[-0.01em] text-ink">
                        {platform.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* The five tiles */}
            <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:mt-12 lg:grid-cols-[0.72fr_1fr_1.05fr_1fr_0.72fr] lg:items-center [transform-style:preserve-3d]">
              {/* 1. Texture tile with the service icon */}
              <Tile className="order-5 h-[9.5rem] lg:order-none lg:h-[11.5rem]" delay={0.1} z={20} reduced={isReduced}>
                <div
                  className="relative size-full overflow-hidden rounded-[28px]"
                  style={{ background: `linear-gradient(145deg, ${heroTone.stage[0]}, ${heroTone.stage[1]})` }}
                >
                  <motion.span
                    aria-hidden="true"
                    className="absolute -left-6 top-2 size-32 rounded-full bg-white/50 blur-xl"
                    animate={isReduced ? undefined : { x: [0, 30, 0], y: [0, 14, 0] }}
                    transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
                  />
                  <motion.span
                    aria-hidden="true"
                    className="absolute -bottom-8 right-0 size-28 rounded-full bg-white/70 blur-xl"
                    animate={isReduced ? undefined : { x: [0, -26, 0], y: [0, -12, 0] }}
                    transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
                  />
                  <span className="absolute inset-0 flex items-center justify-center" style={{ color: heroTone.accent }}>
                    <HeroIcon className="size-14" strokeWidth={1.5} />
                  </span>
                </div>
              </Tile>

              {/* 2. Two stacked figures */}
              <div className="order-2 col-span-2 grid grid-cols-2 gap-3 sm:gap-4 lg:order-none lg:col-span-1 lg:h-[19rem] lg:grid-cols-1 lg:grid-rows-[0.85fr_1.15fr]">
                <Tile delay={0.2} z={35} reduced={isReduced}>
                  <div className="flex size-full flex-col justify-center rounded-[26px] bg-fog p-5 text-center">
                    <p className="text-[1.3rem] font-semibold leading-tight tracking-[-0.02em] text-ink">
                      <span className="font-extrabold">{trustBig}</span> {trustRest}
                    </p>
                    <p className="mx-auto mt-2 max-w-[13rem] text-[12.5px] leading-snug text-ink/70">{config.heroTrustLabel}</p>
                  </div>
                </Tile>
                <Tile delay={0.3} z={35} reduced={isReduced}>
                  <div
                    className="flex size-full flex-col justify-center rounded-[26px] p-5 text-center"
                    style={{ background: `linear-gradient(145deg, ${heroTone.stage[0]}, ${heroTone.stage[1]})` }}
                  >
                    <p className="text-[1.3rem] font-semibold leading-tight tracking-[-0.02em] text-ink">
                      <span className="font-extrabold">{config.heroMetricValue}</span> {config.heroMetricLabel}
                    </p>
                    <p className="mx-auto mt-2 max-w-[13rem] text-[12.5px] leading-snug text-ink/70">{config.heroBadgeText}</p>
                  </div>
                </Tile>
              </div>

              {/* 3. The tall photo tile */}
              <Tile className="order-1 col-span-2 h-[19rem] sm:h-[24rem] lg:order-none lg:col-span-1 lg:h-[25rem]" delay={0.15} z={55} reduced={isReduced}>
                <div className="relative size-full overflow-hidden rounded-[32px] bg-ui-100 shadow-[0_34px_50px_-26px_rgba(11,26,58,0.5)]">
                  <Image
                    src={config.heroImage}
                    alt={config.heroImageAlt}
                    fill
                    priority
                    sizes="(min-width: 1024px) 26vw, 95vw"
                    className="object-cover object-[62%_50%]"
                  />
                  <span className="absolute left-1/2 top-3 flex size-10 -translate-x-1/2 items-center justify-center rounded-full bg-white text-ink shadow-md">
                    <HeroIcon className="size-5" strokeWidth={2} />
                  </span>
                  <a
                    href="tel:+919677331991"
                    className="absolute inset-x-4 bottom-4 flex cursor-pointer items-center gap-3 rounded-2xl bg-white px-4 py-3 text-left shadow-[0_18px_28px_-14px_rgba(7,20,46,0.5)] transition-transform duration-200 hover:scale-[1.02]"
                  >
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-ink text-aqua">
                      <PhoneCall className="size-[18px]" />
                    </span>
                    <span className="leading-tight">
                      <span className="block text-[15px] font-bold text-ink">Free 20-min call</span>
                      <span className="block text-[12px] text-ui-500">{config.heroCallSub ?? "Next slot: Today"}</span>
                    </span>
                  </a>
                </div>
              </Tile>

              {/* 4. Tinted photo tile with tags and a link */}
              <Tile className="order-3 col-span-2 h-[16rem] sm:h-[19rem] lg:order-none lg:col-span-1" delay={0.25} z={35} reduced={isReduced}>
                <div className="relative size-full overflow-hidden rounded-[30px]" style={{ backgroundColor: heroTone.stage[0] }}>
                  <Image
                    src={config.heroImage}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 22vw, 95vw"
                    className="object-cover object-[18%_50%] opacity-60 mix-blend-multiply"
                  />
                  <div className="absolute inset-x-4 top-4 flex flex-wrap gap-2">
                    {config.details.skills.slice(0, 2).map((t) => (
                      <span key={t} className="rounded-full border border-white/80 bg-white/55 px-3 py-1 text-[12px] font-semibold text-ink backdrop-blur-sm">
                        {t}
                      </span>
                    ))}
                  </div>
                  {hasPopup ? (
                    <button
                      type="button"
                      onClick={openPopup}
                      className="absolute inset-x-4 bottom-4 flex cursor-pointer items-end justify-between gap-3 rounded-2xl bg-white px-4 py-3 text-left shadow-[0_18px_28px_-14px_rgba(7,20,46,0.45)] transition-transform duration-200 hover:scale-[1.02]"
                    >
                      <span className="text-[16px] font-semibold leading-snug text-ink">{config.ctaButtonText}</span>
                      <ArrowUpRight className="size-4 shrink-0 text-ink/60" />
                    </button>
                  ) : (
                    <a
                      href="tel:+919677331991"
                      className="absolute inset-x-4 bottom-4 flex cursor-pointer items-end justify-between gap-3 rounded-2xl bg-white px-4 py-3 text-left shadow-[0_18px_28px_-14px_rgba(7,20,46,0.45)] transition-transform duration-200 hover:scale-[1.02]"
                    >
                      <span className="text-[16px] font-semibold leading-snug text-ink">{config.ctaButtonText}</span>
                      <ArrowUpRight className="size-4 shrink-0 text-ink/60" />
                    </a>
                  )}
                </div>
              </Tile>

              {/* 5. Score tile with pulsing rings */}
              <Tile className="order-6 h-[9.5rem] lg:order-none lg:h-[11.5rem]" delay={0.35} z={20} reduced={isReduced}>
                <div
                  className="relative flex size-full items-center justify-center overflow-hidden rounded-[28px]"
                  style={{ backgroundColor: heroTone.stage[0] }}
                >
                  {[0, 1, 2].map((n) => (
                    <motion.span
                      key={n}
                      aria-hidden="true"
                      className="absolute rounded-full border-2 border-aqua/45"
                      style={{ width: `${55 + n * 38}%`, aspectRatio: "1" }}
                      animate={isReduced ? undefined : { scale: [1, 1.06, 1], opacity: [0.9, 0.5, 0.9] }}
                      transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut", delay: n * 0.5 }}
                    />
                  ))}
                  <span className="absolute right-3 top-3 flex size-6 items-center justify-center rounded-full bg-white/80 text-ink">
                    <ArrowUpRight className="size-3.5" />
                  </span>
                  <p className="relative px-3 text-center leading-tight text-ink">
                    <span className="block text-[1.15rem] font-extrabold tracking-[-0.02em]">{config.heroCredentialTitle}</span>
                    <span className="mt-1 block text-[12px] font-medium">{config.heroCredentialSub}</span>
                  </p>
                </div>
              </Tile>
            </div>
          </div>
        </div>
      </section>

      {/* Layered service cards that stack as the page scrolls */}
      <ServiceLayers details={config.details} onCtaClick={hasPopup ? openPopup : undefined} />

      {/* Our Work portfolio showcase (Website services only) */}
      {config.ourWork && (
        <OurWorkPortfolio config={config.ourWork} onCtaClick={hasPopup ? openPopup : undefined} />
      )}

      {/* Detail sections: core services, why this team, built-in features, easy steps */}
      <ServiceDetailSections
        details={config.details}
        statValue={config.aboutStatValue}
        statLabel={config.aboutStatLabel}
        onCtaClick={hasPopup ? openPopup : undefined}
      />

      {/* Platform questions grid (Website services only) */}
      {config.platformQuestions && (
        <section className="bg-white px-4 py-16 sm:px-6 md:py-24 lg:px-8">
          <div className="mx-auto max-w-[1320px]">
            <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-12">
              <h2 className="text-balance text-[clamp(2rem,3.6vw,3.1rem)] font-light leading-[1.06] tracking-[-0.03em] text-ink">
                {config.platformQuestions.headingLead}{" "}
                <em className="font-hero-serif text-[1.12em] font-normal italic tracking-[-0.02em] text-brand-600">
                  {config.platformQuestions.headingAccent}
                </em>
              </h2>
              <p className="max-w-[24rem] text-[15.5px] font-light leading-relaxed text-ui-600">
                {config.platformQuestions.intro}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {config.platformQuestions.items.map((item) => (
                <div
                  key={item.title}
                  className="flex flex-col justify-between rounded-[24px] bg-white p-7 shadow-[0_18px_40px_-28px_rgba(11,26,58,0.22)] ring-1 ring-ui-200/70"
                >
                  <div>
                    <div className="flex items-center gap-3">
                      {item.icons && item.icons.length > 0 && (
                        <div className="flex items-center gap-2">
                          {item.icons.map((kind) => (
                            <PlatformBadgeIcon key={kind} kind={kind} />
                          ))}
                        </div>
                      )}
                      <h3 className="text-[1.2rem] font-semibold tracking-[-0.02em] text-ink">
                        {item.title}
                      </h3>
                    </div>
                    <p className="mt-4 text-[14.5px] leading-relaxed text-ui-600">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6">
                    {hasPopup ? (
                      <button
                        type="button"
                        onClick={openPopup}
                        className="group inline-flex cursor-pointer items-center gap-1.5 border-b border-ink/40 pb-0.5 text-[13.5px] font-semibold text-ink transition-colors hover:border-brand-600 hover:text-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
                      >
                        <span>{item.cta}</span>
                        <ArrowUpRight className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </button>
                    ) : (
                      <Link
                        href="/contact#contact-form"
                        className="group inline-flex items-center gap-1.5 border-b border-ink/40 pb-0.5 text-[13.5px] font-semibold text-ink transition-colors hover:border-brand-600 hover:text-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
                      >
                        <span>{item.cta}</span>
                        <ArrowUpRight className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </Link>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Closing call to action */}
      <ServiceCta
        title={config.ctaTitle}
        description={config.ctaDescription}
        buttonText={config.ctaButtonText}
        onCtaClick={hasPopup ? openPopup : undefined}
      />

      {hasPopup && (
        <CrmFormModal
          isOpen={popupOpen}
          onClose={() => setPopupOpen(false)}
          formData={config.popupFormData}
          eyebrow={config.popupEyebrow}
          title={config.popupTitle}
          subtitle={config.popupSubtitle}
        />
      )}
    </div>
  );
}
