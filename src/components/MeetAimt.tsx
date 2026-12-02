"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { BarChart3, Check, Star } from "lucide-react";
import { useTranslations } from "next-intl";
import { usePrefersReducedMotion, useTilt } from "@/lib/useTilt";
import { palette, tint } from "@/lib/palette";

const AMBER = palette.amber;
const VIOLET = palette.violet;
const GREEN = palette.mint;

/* ---------- Tablet Dashboard Screen ---------- */

const TabletDashboardScreen = () => {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-[2.4cqw] bg-white">
      <Image
        src="/images/meet-aimt-dashboard.jpg"
        alt="AiMT CRM Contacts Dashboard"
        fill
        sizes="(min-width: 1024px) 40rem, 92vw"
        className="object-cover"
      />
    </div>
  );
};

/* ---------- Floating notification cards ---------- */

const FloatCard = ({
  className,
  icon,
  color,
  title,
  sub,
  drift,
  duration,
}: {
  className: string;
  icon: ReactNode;
  color: string;
  title: string;
  sub: string;
  drift: number;
  duration: number;
}) => {
  const reduce = usePrefersReducedMotion();
  return (
    <motion.div
      aria-hidden="true"
      animate={reduce ? undefined : { y: [0, drift, 0] }}
      transition={{ duration, repeat: Infinity, ease: "easeInOut" }}
      className={`absolute z-10 flex w-[35cqw] min-w-[9.5rem] items-center gap-[1.8cqw] rounded-[2cqw] border border-brand-100/90 bg-white/95 p-[1.5cqw] pr-[2.2cqw] shadow-[0_1.5cqw_4cqw_rgba(37,99,235,0.16)] backdrop-blur-md ${className}`}
    >
      <span
        className="flex size-[5.2cqw] min-h-7 min-w-7 shrink-0 items-center justify-center rounded-[1.4cqw]"
        style={{ backgroundColor: tint(color, 12), color }}
      >
        {icon}
      </span>
      <span className="min-w-0">
        <span className="block truncate text-[2cqw] font-semibold leading-tight text-ui-900 max-sm:text-[11px]">{title}</span>
        <span className="mt-[0.3cqw] block truncate text-[1.6cqw] leading-snug text-ui-500 max-sm:text-[9.5px]">{sub}</span>
      </span>
    </motion.div>
  );
};

/* ---------- Section ---------- */

const MeetAimt = () => {
  const t = useTranslations("meetAimt");
  const th = useTranslations("hero");
  const { rotateX, rotateY, handlers, reduce } = useTilt(6, { stiffness: 80, damping: 16 });

  return (
    <section className="relative isolate overflow-x-clip bg-white font-hero text-ui-900">
      {/* Backdrop: the ambient glow the tablet sits in */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-[80%] w-[60%] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,rgba(56,189,248,0.22),rgba(37,99,235,0.08)_55%,transparent)] blur-3xl" />
      </div>

      <div className="mx-auto grid min-h-[100svh] max-w-[1440px] items-center justify-center gap-12 px-5 py-20 md:px-8 lg:grid-cols-[auto_auto_minmax(0,28rem)] lg:gap-8 xl:gap-12 lg:py-24">
        {/* Name */}
        <h2 className="min-w-0 [overflow-wrap:anywhere] text-[clamp(4rem,18vw,7.5rem)] font-bold leading-[0.84] tracking-[-0.065em] text-ink lg:justify-self-end lg:text-[clamp(3.6rem,6.4vw,7.4rem)]">
          <span className="block text-ui-400 font-light">{t("lead")}</span>
          <span className="mt-3 block">
            <video
              src="/videos/aimt-logo.webm"
              autoPlay
              loop
              muted
              playsInline
              aria-label="AiMT"
              className="h-[1.05em] w-auto object-contain"
            />
          </span>
        </h2>

        {/* Tablet Dashboard */}
        <div className="mx-auto [perspective:1600px]" {...handlers}>
          <motion.div
            aria-hidden="true"
            style={{ rotateX: reduce ? 0 : rotateX, rotateY: reduce ? -4 : rotateY, rotate: -1.5 }}
            className="relative w-[min(92vw,34rem)] md:w-[min(86vw,40rem)] lg:w-[clamp(26rem,38vw,40rem)] [container-type:inline-size]"
          >
            <FloatCard
              className="-top-[8cqw] left-[2cqw] hidden sm:flex lg:-left-[4cqw]"
              icon={<Check className="size-[3cqw]" strokeWidth={2.6} />}
              color={GREEN}
              title={t("cards.call.title")}
              sub={t("cards.call.sub")}
              drift={-6}
              duration={5.5}
            />
            <FloatCard
              className="-bottom-[7cqw] left-[6cqw] hidden sm:flex lg:left-[8cqw]"
              icon={<Star className="size-[3cqw]" fill="currentColor" />}
              color={AMBER}
              title={t("phone.rows.review.title")}
              sub={t("phone.rows.review.meta")}
              drift={6}
              duration={5.9}
            />
            <FloatCard
              className="-bottom-[6cqw] -right-[2cqw] hidden sm:flex lg:-right-[3cqw]"
              icon={<BarChart3 className="size-[3cqw]" />}
              color={VIOLET}
              title={t("cards.post.title")}
              sub={t("cards.post.sub")}
              drift={7}
              duration={6.5}
            />

            {/* Landscape Tablet Bezel */}
            <div className="relative aspect-[16/10] rounded-[3.6cqw] bg-gradient-to-b from-device-frame-from via-device-frame-via to-device-frame-to p-[1.5cqw] shadow-[0_4cqw_10cqw_-2cqw_rgba(15,23,42,0.4),0_0_0_1px_rgba(255,255,255,0.12)_inset]">
              {/* Top camera dot */}
              <span className="absolute left-1/2 top-[0.65cqw] size-[0.55cqw] -translate-x-1/2 rounded-full bg-white/25" />
              <TabletDashboardScreen />
            </div>
          </motion.div>
        </div>

        {/* Pitch */}
        <div className="max-w-[30rem] lg:justify-self-start">
          <p className="inline-flex items-center gap-2.5 rounded-full border border-brand-200 bg-brand-50/80 px-4 py-2 tabular-nums text-[13px] font-medium text-brand-700">
            <span className="size-2 rounded-full bg-brand-600" />
            {t("eyebrow")}
          </p>
          <p className="mt-6 text-[clamp(1.1rem,1.55vw,1.7rem)] font-light leading-[1.3] tracking-[-0.01em] text-ui-600">
            {t("intro")}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
            <a
              href="tel:+919677331991"
              className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-[10px] bg-ink px-6 text-[16px] font-medium text-white shadow-[0_16px_40px_rgba(7,20,46,0.12)] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              {th("cta.getStarted")}
            </a>
            <button
              type="button"
              onClick={() => window.open("https://dashboard.aimarketingtechnology.com", "_blank")}
              className="inline-flex min-h-[52px] cursor-pointer items-center justify-center rounded-[8px] border-2 border-brand-600 bg-white/80 px-7 text-[17px] font-medium text-brand-600 transition-all duration-200 hover:bg-brand-50 hover:border-brand-700 hover:text-brand-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 shadow-sm"
            >
              {th("cta.signupFree")}
            </button>
          </div>

          <p className="mt-6 text-sm text-ui-400">{t("trust")}</p>
        </div>
      </div>
    </section>
  );
};

export default MeetAimt;
