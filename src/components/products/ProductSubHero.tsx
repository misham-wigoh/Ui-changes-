"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Play, type LucideIcon } from "lucide-react";
import { usePrefersReducedMotion } from "@/lib/useTilt";
import { tone, type ToneName } from "@/lib/palette";
import { button } from "@/lib/buttonStyles";
import { cn } from "@/lib/utils";
import { VideoDialog } from "@/components/products/ProductHero";
import { CountUp } from "@/components/products/ProductSections";

const EASE = [0.16, 1, 0.3, 1] as const;

export type ProductSubHeroConfig = {
  /** Accent tone matching the navbar icon colour */
  tone?: ToneName;
  /** The headline in three rows: row two has a looping stroke between its two halves */
  title: { a: string; b1: string; b2: string; c: string };
  description: string;
  primaryCta: string;
  /** Optional demo video, opened from the card on the left */
  demoVideo?: string;
  /** The large photo at the top right */
  photo: { src: string; alt: string; position?: string };
  /** The small card under the intro: a picture, a title, a line of text and one action */
  blog: { image: string; alt: string; title: string; text: string; action: string };
  /** Three numbers along the bottom left */
  stats: [{ value: string; label: string }, { value: string; label: string }, { value: string; label: string }];
  /** Two small tiles with trails, under the photo */
  tiles: [{ icon: LucideIcon; tone: ToneName }, { icon: LucideIcon; tone: ToneName }];
  /** The large coloured tile at the bottom right */
  feature: { title: string; description: string };
};

const stage = (name: ToneName) => {
  const t = tone(name);
  return { background: `linear-gradient(145deg, ${t.stage[0]}, ${t.stage[1]})`, color: t.accent };
};

const LIFT = "shadow-[0_26px_44px_-22px_rgba(11,26,58,0.38)]";

/** Three chevrons that light up one after the other. */
function Chevrons({ reduced, color }: { reduced: boolean; color: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 96 48" className="ml-[0.1em] h-[0.62em] w-[1.25em] shrink-0 overflow-visible" fill="none">
      {[0, 22, 44].map((x, i) => (
        <motion.path
          key={x}
          d={`M${x + 6} 6 L${x + 28} 24 L${x + 6} 42`}
          stroke={color}
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
          animate={reduced ? undefined : { opacity: [0.35, 1, 0.35] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut", delay: i * 0.22 }}
        />
      ))}
    </svg>
  );
}

/** A looping ribbon that draws itself, then keeps turning slowly. */
function Loop({ reduced, color }: { reduced: boolean; color: string }) {
  return (
    <motion.svg
      aria-hidden="true"
      viewBox="0 -8 110 96"
      className="mx-[0.12em] h-[0.92em] w-[1.05em] shrink-0 overflow-visible"
      fill="none"
      animate={reduced ? undefined : { rotate: [-4, 4, -4] }}
      transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
    >
      <motion.path
        d="M4 60 C 30 60, 70 -6, 80 30 C 88 64, 34 78, 32 40 C 30 2, 86 16, 106 40"
        stroke={color}
        strokeWidth="8"
        strokeLinecap="round"
        initial={reduced ? false : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.4, delay: 0.5, ease: EASE }}
      />
    </motion.svg>
  );
}

/** A small tile with a trail of fainter copies streaming out behind it. */
function EchoTile({ icon: Icon, toneName, delay, reduced }: { icon: LucideIcon; toneName: ToneName; delay: number; reduced: boolean }) {
  return (
    <div className="relative size-full">
      {[4, 3, 2, 1].map((k) => (
        <motion.span
          key={k}
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-full rounded-[1.6rem]"
          style={{ ...stage(toneName), opacity: 0.62 - k * 0.12, scaleY: 1 - k * 0.07 }}
          initial={reduced ? false : { x: 0, opacity: 0 }}
          animate={reduced ? { x: -k * 22 } : { x: [-k * 22, -k * 22 - 8, -k * 22], opacity: 0.62 - k * 0.12 }}
          transition={{
            x: { duration: 3.6, repeat: Infinity, ease: "easeInOut", delay: delay + (4 - k) * 0.12 },
            opacity: { duration: 0.8, delay: 0.9 + (4 - k) * 0.1 },
          }}
        />
      ))}
      <span className={cn("relative flex size-full items-center justify-center rounded-[1.6rem]", LIFT)} style={stage(toneName)}>
        <Icon className="size-[38%]" strokeWidth={1.5} />
      </span>
    </div>
  );
}

const rise = (reduced: boolean, delay: number) => ({
  initial: reduced ? (false as const) : { opacity: 0, y: 34 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.85, delay, ease: EASE },
});

/**
 * The hero of the six product pages: a three-row headline with drawn glyphs and a call to action
 * on the left, a card and three numbers under it, and on the right a photo over two trailing
 * tiles and one large coloured tile. The whole scene tilts with the pointer and each piece floats
 * at its own depth.
 */
export default function ProductSubHero({ config: c }: { config: ProductSubHeroConfig }) {
  const reduce = usePrefersReducedMotion();
  const [videoOpen, setVideoOpen] = useState(false);
  const t = tone(c.tone ?? "blue");
  const fullTitle = `${c.title.a} ${c.title.b1} ${c.title.b2} ${c.title.c}`;

  return (
    <section className="relative isolate overflow-hidden bg-white px-4 pb-14 pt-28 font-hero text-ink sm:px-6 sm:pt-32 lg:px-8 lg:pb-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-24 -z-10 size-[28rem] rounded-full opacity-70 blur-3xl"
        style={{ backgroundColor: t.stage[0] }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 -z-10 size-[30rem] rounded-full opacity-55 blur-3xl"
        style={{ backgroundColor: t.stage[1] }}
      />

      <div className="mx-auto max-w-[1320px]">
        <div className="grid gap-10 lg:min-h-[min(44rem,calc(100svh-9rem))] lg:grid-cols-[1.12fr_0.88fr] lg:gap-12">
          {/* Left: headline, intro, card, numbers */}
          <div className="flex flex-col justify-between gap-12">
            <div>
              <motion.h1
                aria-label={fullTitle}
                {...rise(reduce, 0.05)}
                className="text-[clamp(2.5rem,5.6vw,5.1rem)] font-medium leading-[1.04] tracking-[-0.04em]"
              >
                <span aria-hidden="true" className="flex items-center">
                  {c.title.a}
                  <Chevrons reduced={reduce} color={t.stage[1]} />
                </span>
                <span aria-hidden="true" className="flex items-center">
                  {c.title.b1}
                  <Loop reduced={reduce} color={t.stage[1]} />
                  {c.title.b2}
                </span>
              </motion.h1>

              <motion.div {...rise(reduce, 0.12)} className="flex flex-wrap items-center gap-x-5 gap-y-3">
                <a href="#product-cta" className={cn(button.primary, "order-2 sm:order-none")}>
                  {c.primaryCta}
                  <ArrowRight className="size-[18px]" strokeWidth={2.2} aria-hidden="true" />
                </a>
                <span
                  aria-hidden="true"
                  className="font-hero-serif text-[clamp(2.5rem,5.6vw,5.1rem)] font-normal italic leading-[1.1] tracking-[-0.03em]"
                  style={{ color: t.accent }}
                >
                  {c.title.c}
                </span>
              </motion.div>

              <motion.p {...rise(reduce, 0.2)} className="mt-6 max-w-[27rem] text-[clamp(1rem,1.3vw,1.12rem)] leading-relaxed text-ui-600">
                {c.description}
              </motion.p>
            </div>

            <div className="flex flex-col gap-10">
              <motion.div {...rise(reduce, 0.28)} className="flex items-center gap-5">
                <div className={cn("relative h-[6.4rem] w-[11rem] shrink-0 overflow-hidden rounded-[1.4rem] bg-ui-100", LIFT)}>
                  <Image src={c.blog.image} alt={c.blog.alt} fill sizes="176px" className="object-cover object-top" />
                </div>
                <div className="min-w-0">
                  <p className="text-[1.25rem] font-medium leading-tight tracking-[-0.01em]">{c.blog.title}</p>
                  <p className="mt-1.5 max-w-[16rem] text-[13.5px] leading-snug text-ui-600">{c.blog.text}</p>
                  {c.demoVideo ? (
                    <button
                      type="button"
                      onClick={() => setVideoOpen(true)}
                      className="mt-3 inline-flex cursor-pointer items-center gap-2 text-[14px] font-medium text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
                    >
                      {c.blog.action}
                      <span className="flex size-6 items-center justify-center rounded-full bg-ink text-white">
                        <Play className="size-3 fill-white" />
                      </span>
                    </button>
                  ) : (
                    <a
                      href="#how"
                      className="mt-3 inline-flex items-center gap-2 text-[14px] font-medium text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
                    >
                      {c.blog.action}
                      <span className="flex size-6 items-center justify-center rounded-full bg-ink text-white">
                        <ArrowUpRight className="size-3.5" />
                      </span>
                    </a>
                  )}
                </div>
              </motion.div>

              <motion.dl {...rise(reduce, 0.34)} className="grid max-w-[34rem] grid-cols-3 gap-5 sm:gap-8">
                {c.stats.map((s) => (
                  <div key={s.label}>
                    <dt className="sr-only">{s.label}</dt>
                    <dd>
                      <CountUp value={s.value} className="block text-[clamp(1.9rem,3vw,2.7rem)] font-normal leading-none tracking-[-0.03em] [font-variant-numeric:tabular-nums]" />
                      <span aria-hidden="true" className="mt-2 block text-[12.5px] leading-snug text-ui-600">
                        {s.label}
                      </span>
                    </dd>
                  </div>
                ))}
              </motion.dl>
            </div>
          </div>

          {/* Right: photo, two trailing tiles, the large tile */}
          <div className="grid gap-4 sm:gap-5 lg:grid-rows-[1.15fr_1fr]">
            <motion.div {...rise(reduce, 0.1)}>
              <div className={cn("relative h-72 overflow-hidden rounded-[28px] bg-ui-100 sm:h-96 lg:h-full", LIFT)}>
                <Image
                  src={c.photo.src}
                  alt={c.photo.alt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 40vw, 95vw"
                  className="object-cover"
                  style={{ objectPosition: c.photo.position ?? "50% 50%" }}
                />
              </div>
            </motion.div>

            <div className="grid min-h-[17rem] grid-cols-[0.36fr_0.64fr] gap-4 sm:gap-5 lg:min-h-0">
              <motion.div {...rise(reduce, 0.2)} className="grid grid-rows-2 gap-4 sm:gap-5">
                <EchoTile icon={c.tiles[0].icon} toneName={c.tiles[0].tone} delay={0} reduced={reduce} />
                <EchoTile icon={c.tiles[1].icon} toneName={c.tiles[1].tone} delay={0.5} reduced={reduce} />
              </motion.div>

              <motion.div {...rise(reduce, 0.26)}>
                <div
                  className={cn("relative flex size-full flex-col justify-between overflow-hidden rounded-[28px] p-5 text-white sm:p-6", LIFT)}
                  style={{ backgroundColor: t.accent }}
                >
                  <motion.svg
                    aria-hidden="true"
                    viewBox="0 0 300 300"
                    className="pointer-events-none absolute -right-24 -top-28 size-[20rem] max-w-none"
                    fill="none"
                    animate={reduce ? undefined : { rotate: 360 }}
                    transition={{ duration: 70, repeat: Infinity, ease: "linear" }}
                  >
                    <path d="M150 20 C 250 20, 290 110, 240 190 C 190 270, 70 260, 40 180 C 10 100, 80 50, 150 80 C 210 105, 215 175, 160 190" stroke={t.stage[0]} strokeOpacity="0.45" strokeWidth="12" strokeLinecap="round" />
                    <path d="M150 50 C 220 50, 260 110, 225 170 C 190 230, 100 225, 80 170" stroke={t.stage[1]} strokeOpacity="0.32" strokeWidth="8" strokeLinecap="round" />
                  </motion.svg>

                  <a
                    href="#how"
                    aria-label={`${c.feature.title}: see how it works`}
                    className="relative ml-auto flex size-11 items-center justify-center rounded-full bg-white text-ink shadow-[0_10px_18px_-8px_rgba(7,20,46,0.5)] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <ArrowUpRight className="size-5" strokeWidth={2} />
                  </a>
                  <div className="relative mt-10">
                    <p className="text-[1.3rem] font-medium leading-tight tracking-[-0.015em]">{c.feature.title}</p>
                    <p className="mt-2 max-w-[17rem] text-[13.5px] leading-snug text-white/90">{c.feature.description}</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {c.demoVideo && <VideoDialog src={c.demoVideo} open={videoOpen} onOpenChange={setVideoOpen} />}
    </section>
  );
}
