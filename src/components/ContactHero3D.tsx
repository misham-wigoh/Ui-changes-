"use client";

import { motion } from "framer-motion";
import { Check, Headphones, Mail, MapPin, MessageSquare, Phone, Sparkles } from "lucide-react";
import { useTilt } from "@/lib/useTilt";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function ContactHero3D() {
  const { rotateX, rotateY, handlers, reduce } = useTilt(6, { stiffness: 90, damping: 18 });

  return (
    <section className="relative isolate overflow-hidden bg-white px-4 pb-16 pt-28 font-hero text-ink sm:px-6 md:pb-20 md:pt-32 lg:px-7">
      {/* Soft ambient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-0 -z-10 size-[520px] rounded-full bg-[radial-gradient(circle,rgba(165,234,255,0.45),transparent_68%)] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 -z-10 size-[540px] rounded-full bg-[radial-gradient(circle,rgba(219,234,254,0.65),transparent_68%)] blur-3xl"
      />

      <div className="mx-auto grid max-w-[1400px] items-center gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10">
        {/* Left Column: Editorial Copy */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: EASE }}
          className="w-full"
        >
          {/* Top Pill */}
          <div className="inline-flex items-center gap-2.5 rounded-full border border-ink/10 bg-mist/90 p-1 pr-4 text-[12px] text-ink/80">
            <span className="rounded-full bg-brand-600 px-2.5 py-0.5 text-[10.5px] font-bold uppercase tracking-wider text-white">
              LIVE
            </span>
            <span>AiMT Support · Chennai &amp; Global</span>
          </div>

          {/* Headline */}
          <h1 className="mt-5 text-balance text-[clamp(2.75rem,5.4vw,4.75rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
            <span className="block text-brand-600">Let&apos;s Start a</span>
            <span className="block text-ink">Conversation</span>
            <span className="block text-ink">
              With{" "}
              <em className="font-hero-serif text-[1.08em] font-normal italic tracking-[-0.02em] text-brand-600">
                AiMT.
              </em>
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mt-5 text-[16px] leading-relaxed text-ink/70">
            Connect with our AI marketing experts and discover how we can accelerate your business growth with intelligent automation and data-driven strategies.
          </p>

          {/* Trust Checkmarks */}
          <ul className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-ink/75">
            <li className="flex items-center gap-1.5">
              <Check className="size-4 text-brand-600" strokeWidth={2.4} />
              <span>24h Response</span>
            </li>
            <li className="flex items-center gap-1.5">
              <Check className="size-4 text-brand-600" strokeWidth={2.4} />
              <span>Chennai &amp; Global</span>
            </li>
            <li className="flex items-center gap-1.5">
              <Check className="size-4 text-brand-600" strokeWidth={2.4} />
              <span>24/7 Support</span>
            </li>
          </ul>
        </motion.div>

        {/* Right Column: Interactive 3D Sculpted Bento Mosaic */}
        <div
          className="relative w-full [perspective:1400px]"
          {...handlers}
        >
          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, ease: EASE }}
            style={{
              rotateX: reduce ? 0 : rotateX,
              rotateY: reduce ? 0 : rotateY,
              transformStyle: "preserve-3d",
            }}
            className="relative grid grid-cols-4 gap-3 sm:gap-3.5"
          >
            {/* Row 1 */}
            {/* 1. 3D Glossy Sky/Brand Teardrop */}
            <div
              className="aspect-square rounded-bl-full rounded-br-[14px] rounded-tl-full rounded-tr-full shadow-[inset_0_8px_18px_rgba(255,255,255,0.65),0_18px_32px_-16px_rgba(37,99,235,0.45)]"
              style={{
                background:
                  "radial-gradient(circle at 30% 25%, #e0f2fe 0%, var(--color-marble-sky) 35%, var(--color-brand-600) 82%, #1d4ed8 100%)",
              }}
            />

            {/* 2. Light Glass Icon Tile */}
            <div className="flex aspect-square items-center justify-center rounded-[20px] border border-ink/8 bg-white shadow-[0_14px_30px_-18px_rgba(11,26,58,0.16)]">
              <Sparkles className="size-8 text-brand-600" strokeWidth={1.5} />
            </div>

            {/* 3. 3D Glossy Mint/Aqua Sphere */}
            <div
              className="aspect-square rounded-full shadow-[inset_0_8px_18px_rgba(255,255,255,0.7),0_18px_32px_-16px_rgba(34,211,238,0.45)]"
              style={{
                background:
                  "radial-gradient(circle at 30% 25%, #ecfeff 0%, var(--color-aqua-soft) 38%, var(--color-marble-mint) 82%, #059669 100%)",
              }}
            />

            {/* 4. Light Glass Tile */}
            <div className="flex aspect-square items-center justify-center rounded-[20px] border border-ink/8 bg-mist shadow-[0_14px_30px_-18px_rgba(11,26,58,0.14)]">
              <Headphones className="size-7 text-ink" strokeWidth={1.6} />
            </div>

            {/* Row 2 */}
            {/* 5. Light Metric Tile */}
            <div className="flex aspect-square flex-col justify-end rounded-[20px] rounded-tr-full border border-ink/8 bg-mist p-3.5 shadow-[0_14px_30px_-18px_rgba(11,26,58,0.14)]">
              <span className="text-[10px] font-medium text-ink/55">Support</span>
              <span className="text-[1.25rem] font-semibold tracking-tight text-ink tabular-nums">
                24/7
              </span>
            </div>

            {/* 6. 3D Glossy Violet Teardrop */}
            <div
              className="aspect-square rounded-bl-[14px] rounded-br-full rounded-tl-full rounded-tr-full shadow-[inset_0_8px_18px_rgba(255,255,255,0.65),0_18px_32px_-16px_rgba(124,58,237,0.42)]"
              style={{
                background:
                  "radial-gradient(circle at 30% 25%, #f5f3ff 0%, var(--color-marble-violet) 40%, var(--color-brand-violet) 85%, #4c1d95 100%)",
              }}
            />

            {/* 7. Light Circle-Inset Emblem Tile */}
            <div className="flex aspect-square items-center justify-center rounded-full border border-ink/8 bg-white shadow-[0_16px_34px_-18px_rgba(11,26,58,0.16)]">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-aqua via-brand-500 to-marble-violet text-white shadow-[0_10px_24px_-6px_rgba(37,99,235,0.45)]">
                <MessageSquare className="size-6" strokeWidth={1.8} />
              </span>
            </div>

            {/* 8. 3D Glossy Aqua Half-Pill */}
            <div
              className="aspect-square rounded-bl-[14px] rounded-br-full rounded-tl-[14px] rounded-tr-full shadow-[inset_0_8px_18px_rgba(255,255,255,0.7),0_18px_32px_-16px_rgba(34,211,238,0.45)]"
              style={{
                background:
                  "radial-gradient(circle at 30% 25%, #ecfeff 0%, var(--color-aqua-pale) 38%, var(--color-aqua) 80%, #0891b2 100%)",
              }}
            />

            {/* Row 3 */}
            {/* 9. 3D Glossy Emerald/Mint Circle */}
            <div
              className="aspect-square rounded-full shadow-[inset_0_8px_18px_rgba(255,255,255,0.6),0_18px_32px_-16px_rgba(16,185,129,0.4)]"
              style={{
                background:
                  "radial-gradient(circle at 30% 25%, #d1fae5 0%, var(--color-marble-mint) 42%, #059669 86%, #047857 100%)",
              }}
            />

            {/* 10. Light Icon Tile */}
            <div className="flex aspect-square items-center justify-center rounded-[20px] rounded-tl-full border border-ink/8 bg-white shadow-[0_14px_30px_-18px_rgba(11,26,58,0.16)]">
              <Phone className="size-7 text-brand-600" strokeWidth={1.6} />
            </div>

            {/* 11. Light Chart Tile */}
            <div className="flex aspect-square items-center justify-center rounded-[20px] border border-ink/8 bg-mist p-3 shadow-[0_14px_30px_-18px_rgba(11,26,58,0.14)]">
              <svg viewBox="0 0 80 40" className="h-10 w-full overflow-visible">
                <defs>
                  <linearGradient id="contact-spark" x1="0" x2="1" y1="0" y2="0">
                    <stop offset="0%" stopColor="var(--color-marble-mint)" />
                    <stop offset="55%" stopColor="var(--color-brand-cyan)" />
                    <stop offset="100%" stopColor="var(--color-brand-600)" />
                  </linearGradient>
                </defs>
                <path
                  d="M4 34 L22 26 L36 28 L52 16 L64 18 L76 6"
                  fill="none"
                  stroke="url(#contact-spark)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* 12. 3D Glossy Brand-Blue Teardrop */}
            <div
              className="aspect-square rounded-bl-full rounded-br-[14px] rounded-tl-full rounded-tr-full shadow-[inset_0_8px_18px_rgba(255,255,255,0.65),0_18px_32px_-16px_rgba(37,99,235,0.45)]"
              style={{
                background:
                  "radial-gradient(circle at 30% 25%, #dbeafe 0%, var(--color-brand-400) 38%, var(--color-brand-600) 82%, #1d4ed8 100%)",
              }}
            />

            {/* Floating 3D Glass Card 1 — Top Right */}
            <motion.div
              animate={reduce ? undefined : { y: [0, -6, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              style={{ transform: "translateZ(55px)" }}
              className="absolute -right-2 top-5 z-20 flex items-center gap-3 rounded-2xl border border-ink/10 bg-white/95 px-3.5 py-2.5 shadow-[0_20px_40px_-14px_rgba(11,26,58,0.2)] backdrop-blur-md sm:right-0"
            >
              <span className="flex size-8 items-center justify-center rounded-xl bg-gradient-to-br from-aqua to-marble-mint text-ink-deep">
                <MapPin className="size-4" strokeWidth={2.2} />
              </span>
              <div className="leading-tight">
                <span className="block text-[10.5px] text-ink/60">Client Rating</span>
                <span className="block text-[13px] font-semibold text-ink tabular-nums">
                  4.9 / 5.0 ↑
                </span>
              </div>
            </motion.div>

            {/* Floating 3D Glass Card 2 — Bottom Left */}
            <motion.div
              animate={reduce ? undefined : { y: [0, 6, 0] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
              style={{ transform: "translateZ(65px)" }}
              className="absolute -left-2 bottom-12 z-20 flex items-center gap-3 rounded-2xl border border-ink/10 bg-white/95 px-3.5 py-2.5 shadow-[0_20px_40px_-14px_rgba(11,26,58,0.2)] backdrop-blur-md sm:left-0"
            >
              <span className="flex size-8 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-aqua text-white">
                <Mail className="size-4" strokeWidth={2.2} />
              </span>
              <div className="leading-tight">
                <span className="block text-[10.5px] text-ink/60">Avg. Response</span>
                <span className="block text-[13px] font-semibold text-ink">
                  Under 24 Hours
                </span>
              </div>
            </motion.div>
          </motion.div>

          {/* Bottom-right subtle technical callout */}
          <div className="mt-5 flex items-center justify-end gap-2 text-[10.5px] font-medium uppercase tracking-[0.16em] text-ink/50">
            <span className="size-2 rounded-full bg-brand-600 shadow-[0_0_8px_var(--color-brand-600)]" />
            <span>Direct Channels · Chennai &amp; Global</span>
          </div>
        </div>
      </div>
    </section>
  );
}
