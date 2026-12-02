"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import * as Dialog from "@radix-ui/react-dialog";
import { motion } from "framer-motion";
import { ArrowRight, Play, X, type LucideIcon } from "lucide-react";
import { usePrefersReducedMotion } from "@/lib/useTilt";
import { tone, type ToneName } from "@/lib/palette";
import { button } from "@/lib/buttonStyles";
import { cn } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1] as const;

/** One of the four small cards floating in the corners: a label card with a thumbnail tile on it. */
export type HeroChip = { label: string; icon: LucideIcon; tone: ToneName };

export type ProductHeroConfig = {
  /** The tile at the top centre, where the rays start */
  icon: LucideIcon;
  /** Two-line headline: the first line in ink, the second in the brand gradient */
  titleLead: string;
  titleAccent: string;
  description: string;
  /** Optional "4M+ trusted users" row with avatar badges */
  trust?: string;
  primaryCta: string;
  /** The small line under the button */
  note: string;
  /** Optional demo video, opened from a "Watch demo" link */
  demoVideo?: string;
  /** Four cards in the corners: top-left, top-right, middle-left, middle-right */
  chips: [HeroChip, HeroChip, HeroChip, HeroChip];
  /** The app window at the bottom left */
  editor: {
    tabs: string[];
    badge: string;
    caption: string;
    icon: LucideIcon;
    tone: ToneName;
    listTabs: [string, string];
    rows: { label: string; value: string }[];
  };
  /** The photo card at the bottom right */
  card: {
    image: string;
    alt: string;
    tag: string;
    stats: [{ value: string; label: string }, { value: string; label: string }];
    fields: [string, string, string];
  };
  /** Five tiles floating along the bottom */
  apps: { icon: LucideIcon; tone: ToneName; label: string }[];
};

const AVATARS: { letter: string; tone: ToneName }[] = [
  { letter: "A", tone: "rose" },
  { letter: "M", tone: "amber" },
  { letter: "R", tone: "teal" },
  { letter: "S", tone: "sky" },
  { letter: "K", tone: "violet" },
];

const TILE_SHADOW = "shadow-[0_18px_34px_-14px_rgba(11,26,58,0.28)]";

/** A bar that stands in for a line of text inside the mock-ups. */
const Skeleton = ({ className }: { className?: string }) => (
  <span aria-hidden="true" className={cn("block h-1.5 rounded-full bg-ui-200/80", className)} />
);

/** A gradient tile with an icon, the thumbnail of a floating chip or an app. */
const IconTile = ({ icon: Icon, toneName, className }: { icon: LucideIcon; toneName: ToneName; className?: string }) => {
  const t = tone(toneName);
  return (
    <span
      className={cn("flex items-center justify-center", className)}
      style={{ background: `linear-gradient(145deg, ${t.stage[0]}, ${t.stage[1]})`, color: t.accent }}
    >
      <Icon className="size-1/2" strokeWidth={1.8} />
    </span>
  );
};

/** The label card with a thumbnail tile overlapping it, floating at its own depth. */
function FloatChip({
  chip,
  className,
  z,
  delay,
  reduced,
  flip,
}: {
  chip: HeroChip;
  className: string;
  z: number;
  delay: number;
  reduced: boolean;
  flip?: boolean;
}) {
  return (
    <div className={cn("absolute hidden md:block", className)} style={{ transform: reduced ? undefined : `translateZ(${z}px)` }} aria-hidden="true">
      <motion.div
        initial={reduced ? false : { opacity: 0, y: 24, scale: 0.92 }}
        animate={reduced ? { opacity: 1 } : { opacity: 1, y: [0, -8, 0], scale: 1 }}
        transition={{
          opacity: { duration: 0.7, delay: 0.5 + delay, ease: EASE },
          scale: { duration: 0.7, delay: 0.5 + delay, ease: EASE },
          y: { duration: 5.5 + delay * 2, repeat: Infinity, ease: "easeInOut", delay: 1 + delay },
        }}
        className={cn("relative flex items-end", flip && "flex-row-reverse")}
      >
        <span className={cn("block w-[7.2rem] rounded-xl border border-ui-200/70 bg-white/95 px-3.5 py-3", TILE_SHADOW)}>
          <span className="block text-[11px] font-semibold text-ink">{chip.label}</span>
          <Skeleton className="mt-2.5 w-full" />
          <Skeleton className="mt-1.5 w-2/3" />
        </span>
        <IconTile
          icon={chip.icon}
          toneName={chip.tone}
          className={cn("relative z-10 size-14 rounded-xl border-2 border-white", TILE_SHADOW, flip ? "-mr-4 -mb-3" : "-ml-4 -mb-3")}
        />
      </motion.div>
    </div>
  );
}

/** The app window and the list card in front of it, bottom left. */
function EditorMock({ c, reduced }: { c: ProductHeroConfig["editor"]; reduced: boolean }) {
  const t = tone(c.tone);
  const Icon = c.icon;
  return (
    <div className="relative h-[19rem] w-[34rem]">
      {/* The window */}
      <div className={cn("absolute left-0 top-0 w-[22rem] -rotate-[7deg] rounded-2xl border border-ui-200/70 bg-white p-3", TILE_SHADOW)}>
        <div className="flex items-center gap-1.5">
          {c.tabs.map((tab) => (
            <span key={tab} className="rounded-md border border-ui-200 px-2 py-1 text-[9px] font-medium text-ui-500">
              {tab}
            </span>
          ))}
          <span className="ml-auto rounded-md bg-ink px-2.5 py-1 text-[9px] font-semibold text-white">{c.badge}</span>
        </div>
        <div className="mt-3 flex items-center justify-center rounded-xl py-5" style={{ background: `linear-gradient(145deg, ${t.stage[0]}, ${t.stage[1]})` }}>
          <span className="relative flex h-28 w-20 flex-col items-center justify-center gap-2 rounded-xl bg-ink text-white shadow-[0_14px_24px_-10px_rgba(11,26,58,0.6)]">
            <Icon className="size-6 text-aqua" strokeWidth={1.8} />
            <span className="px-1.5 text-center text-[8px] font-bold leading-tight tracking-wide">{c.caption}</span>
          </span>
        </div>
        <div className="relative mt-3 h-1.5 rounded-full bg-ui-100">
          <motion.span
            className="absolute inset-y-0 left-0 w-1/3 rounded-full bg-tone-blue"
            animate={reduced ? undefined : { x: ["0%", "200%", "0%"] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </div>

      {/* The list card, turned toward the viewer */}
      <div className={cn("absolute bottom-0 left-[8.5rem] w-[20rem] -rotate-[13deg] rounded-2xl border border-ui-200/70 bg-white p-4", TILE_SHADOW)}>
        <div className="flex gap-6 border-b border-ui-200 text-[12px]">
          <span className="-mb-px border-b-2 border-ink pb-2 font-semibold text-ink">{c.listTabs[0]}</span>
          <span className="pb-2 text-ui-400">{c.listTabs[1]}</span>
        </div>
        {c.rows.map((r) => (
          <div key={r.label} className="mt-2.5 flex items-center justify-between gap-3 rounded-full border border-ui-200 bg-ui-50 px-3.5 py-2 text-[11px]">
            <span className="text-ui-500">{r.label}</span>
            <span className="font-medium text-ink">{r.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** The photo card with its field list behind it, bottom right. */
function CardMock({ c }: { c: ProductHeroConfig["card"] }) {
  return (
    <div className="relative h-[24rem] w-[34rem]">
      {/* The fields panel behind */}
      <div className={cn("absolute right-0 top-14 w-[19rem] rotate-[6deg] rounded-2xl border border-ui-200/70 bg-white p-5", TILE_SHADOW)}>
        {c.fields.map((f) => (
          <div key={f} className="mb-4 last:mb-0">
            <p className="text-[10px] font-semibold text-ui-500">{f}</p>
            <Skeleton className="mt-2 w-full" />
            <Skeleton className="mt-1.5 w-3/4" />
          </div>
        ))}
      </div>

      {/* The photo card */}
      <div className={cn("absolute left-2 top-0 w-[15rem] rotate-[-6deg] rounded-2xl border border-ui-200/70 bg-white p-2", TILE_SHADOW)}>
        <div className="relative h-[17rem] overflow-hidden rounded-xl bg-ui-100">
          <Image src={c.image} alt={c.alt} fill sizes="240px" className="object-cover object-top" />
          <span className="absolute bottom-2 left-2 rounded-md bg-ink/85 px-2 py-1 text-[9px] font-semibold text-white backdrop-blur-sm">{c.tag}</span>
        </div>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {c.stats.map((s, i) => (
            <div key={s.label} className="rounded-lg border border-ui-200 px-2.5 py-2 text-center">
              <p className="text-[15px] font-bold leading-none" style={{ color: tone(i === 0 ? "teal" : "amber").accent }}>
                {s.value}
              </p>
              <p className="mt-1 text-[8px] font-medium leading-tight text-ui-500">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Dotted rays that run out of the logo tile and flow outward. */
function Rays({ reduced }: { reduced: boolean }) {
  // Four diagonal arms and two horizontal ones, all starting at the centre of the tile.
  const arms = ["M600 400 L120 20", "M600 400 L1080 20", "M600 400 L60 760", "M600 400 L1140 760", "M600 400 L0 400", "M600 400 L1200 400"];
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 800"
      className="pointer-events-none absolute left-1/2 top-1/2 h-[800px] w-[1200px] max-w-none -translate-x-1/2 -translate-y-1/2 [mask-image:radial-gradient(ellipse_50%_46%_at_50%_50%,#000_30%,transparent_100%)]"
    >
      {arms.map((d, i) => (
        <motion.path
          key={d}
          d={d}
          fill="none"
          stroke="var(--color-tone-blue)"
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray="0 14"
          opacity={i < 2 ? 0.55 : 0.4}
          animate={reduced ? undefined : { strokeDashoffset: [0, -28] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "linear" }}
        />
      ))}
    </svg>
  );
}

export function VideoDialog({ src, open, onOpenChange }: { src: string; open: boolean; onOpenChange: (open: boolean) => void }) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[100] bg-ink-night/80 backdrop-blur-sm" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-[101] w-[min(92vw,960px)] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl bg-ink-night shadow-2xl outline-none">
          <Dialog.Title className="sr-only">Product demo video</Dialog.Title>
          <Dialog.Description className="sr-only">A short walkthrough of the product.</Dialog.Description>
          <Dialog.Close
            aria-label="Close video"
            className="absolute right-3 top-3 z-10 flex size-9 cursor-pointer items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm transition-colors hover:bg-white/30"
          >
            <X className="size-5" />
          </Dialog.Close>
          <video className="aspect-video w-full" controls autoPlay playsInline>
            <source src={src} type="video/mp4" />
          </video>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

/**
 * The hero of every product page and of the products overview: a light dotted stage, a logo tile
 * with rays, floating UI cards at different depths that follow the pointer, a two-tone headline,
 * a trust row, one call to action and a row of floating app tiles.
 */
export default function ProductHero({ config: c, children }: { config: ProductHeroConfig; children?: ReactNode }) {
  const reduce = usePrefersReducedMotion();
  const [videoOpen, setVideoOpen] = useState(false);
  const Logo = c.icon;

  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-b from-white via-sky-bottom/35 to-white pb-14 pt-28 font-hero text-ink sm:pt-32 lg:pb-16">
      {/* Animated sky-blue center gradient */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-12 -z-10 flex justify-center overflow-visible">
        <motion.div
          animate={
            reduce
              ? undefined
              : {
                  x: [-45, 45, -45],
                  y: [-18, 22, -18],
                  scale: [0.94, 1.12, 0.94],
                }
          }
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="h-[460px] w-[620px] rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle at 45% 45%, color-mix(in srgb, var(--color-orb-sky) 36%, transparent), color-mix(in srgb, var(--color-sky-top) 28%, transparent) 55%, transparent 78%)",
          }}
        />
        <motion.div
          animate={
            reduce
              ? undefined
              : {
                  x: [40, -40, 40],
                  y: [16, -20, 16],
                  scale: [1.06, 0.92, 1.06],
                }
          }
          transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-10 h-[380px] w-[520px] rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(circle at 55% 50%, color-mix(in srgb, var(--color-aqua-soft) 32%, transparent), color-mix(in srgb, var(--color-brand-sky) 20%, transparent) 58%, transparent 80%)",
          }}
        />
      </div>

      {/* The floating cards, each at its own depth */}
      <div className="pointer-events-none absolute inset-0 [perspective:1500px]">
        <div className="relative size-full [transform-style:preserve-3d]">
          <FloatChip chip={c.chips[0]} className="left-[5%] top-[8.5rem]" z={60} delay={0} reduced={reduce} />
          <FloatChip chip={c.chips[1]} className="right-[5%] top-[7.5rem]" z={80} delay={0.2} reduced={reduce} flip />
          <FloatChip chip={c.chips[2]} className="left-[3%] top-[27rem] hidden lg:block" z={90} delay={0.4} reduced={reduce} />
          <FloatChip chip={c.chips[3]} className="right-[3%] top-[26rem] hidden lg:block" z={70} delay={0.6} reduced={reduce} flip />

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: EASE }}
            style={{ transform: reduce ? undefined : "translateZ(50px)" }}
            className="absolute bottom-6 left-5 hidden origin-bottom-left lg:block lg:scale-[0.6] xl:scale-[0.72] min-[1400px]:scale-[0.82] min-[1536px]:scale-[0.9]"
            aria-hidden="true"
          >
            <EditorMock c={c.editor} reduced={reduce} />
          </motion.div>
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.65, ease: EASE }}
            style={{ transform: reduce ? undefined : "translateZ(70px)" }}
            className="absolute bottom-6 right-5 hidden origin-bottom-right lg:block lg:scale-[0.6] xl:scale-[0.72] min-[1400px]:scale-[0.82] min-[1536px]:scale-[0.9]"
            aria-hidden="true"
          >
            <CardMock c={c.card} />
          </motion.div>
        </div>
      </div>

      <div className="relative mx-auto flex max-w-[1100px] flex-col items-center px-4 text-center sm:px-6">
        {/* Logo tile with rays */}
        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.8, y: -12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="relative"
        >
          <Rays reduced={reduce} />
          <motion.span
            animate={reduce ? undefined : { y: [0, -6, 0] }}
            whileHover={
              reduce
                ? undefined
                : {
                    scale: 1.09,
                    y: -8,
                    rotate: -4,
                    boxShadow: "0 28px 60px -14px rgba(14, 165, 233, 0.45)",
                  }
            }
            whileTap={reduce ? undefined : { scale: 0.97 }}
            transition={{
              y: { duration: 4.8, repeat: Infinity, ease: "easeInOut" },
              scale: { type: "spring", stiffness: 320, damping: 18 },
              rotate: { type: "spring", stiffness: 320, damping: 18 },
              boxShadow: { duration: 0.25 },
            }}
            className="relative flex size-24 cursor-pointer items-center justify-center rounded-[1.4rem] border border-ui-200/60 bg-white text-ink shadow-[0_24px_50px_-16px_rgba(11,26,58,0.3)] transition-colors hover:border-brand-sky/50 hover:text-brand-sky"
          >
            <Logo className="size-11" strokeWidth={1.8} />
          </motion.span>
        </motion.div>

        <motion.h1
          initial={reduce ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
          className="mt-12 max-w-[15em] text-balance text-[clamp(2.4rem,5.4vw,5.2rem)] font-medium leading-[1.04] tracking-[-0.04em] sm:mt-14"
        >
          {c.titleLead}{" "}
          <em className="font-hero-serif text-[1.12em] font-normal italic tracking-[-0.02em] text-tone-blue">{c.titleAccent}</em>
        </motion.h1>

        <motion.p
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: EASE }}
          className="mt-6 max-w-[34rem] text-[clamp(1rem,1.3vw,1.15rem)] leading-relaxed text-ui-600"
        >
          {c.description}
        </motion.p>

        {c.trust && (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.28, ease: EASE }}
            className="mt-9 flex items-center gap-3 text-[15px] font-medium text-ui-600"
          >
            <span className="flex">
              {AVATARS.map((a) => {
                const t = tone(a.tone);
                return (
                  <span
                    key={a.letter}
                    aria-hidden="true"
                    className="-ml-2 flex size-8 items-center justify-center rounded-full text-[12px] font-bold ring-2 ring-white first:ml-0"
                    style={{ background: `linear-gradient(145deg, ${t.stage[0]}, ${t.stage[1]})`, color: t.accent }}
                  >
                    {a.letter}
                  </span>
                );
              })}
            </span>
            {c.trust}
          </motion.div>
        )}

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.36, ease: EASE }}
          className={cn(c.trust ? "mt-7" : "mt-9", "flex flex-col items-center")}
        >
          <a href="#product-cta" className={button.primary}>
            {c.primaryCta}
            <ArrowRight className="size-[18px]" strokeWidth={2.2} aria-hidden="true" />
          </a>
          <p className="mt-5 text-[14px] font-medium text-ink">{c.note}</p>
          {c.demoVideo && (
            <button
              type="button"
              onClick={() => setVideoOpen(true)}
              className="mt-3 inline-flex cursor-pointer items-center gap-2 rounded-full px-3 py-1.5 text-[14px] font-medium text-ink transition-colors hover:bg-mist focus-visible:outline focus-visible:outline-2 focus-visible:outline-ink"
            >
              <span className="flex size-6 items-center justify-center rounded-full bg-ink text-white">
                <Play className="size-3 fill-white" />
              </span>
              Watch demo
            </button>
          )}
        </motion.div>

        {children}

        {/* App tiles along the bottom */}
        <div className="mt-12 flex items-end justify-center gap-3 sm:gap-5" aria-label="Works with">
          {c.apps.map((a, i) => (
            <motion.span
              key={a.label}
              title={a.label}
              initial={reduce ? false : { opacity: 0, y: 40 }}
              animate={reduce ? { opacity: 1 } : { opacity: 1, y: [0, i % 2 ? 8 : -8, 0] }}
              transition={{
                opacity: { duration: 0.6, delay: 0.6 + i * 0.08 },
                y: { duration: 4.6 + i * 0.5, repeat: Infinity, ease: "easeInOut", delay: 1 + i * 0.2 },
              }}
              style={{ rotate: [-12, 8, -5, 11, -9][i % 5], marginBottom: [0, 18, 6, 22, 2][i % 5] }}
              className={cn("flex size-[3.4rem] items-center justify-center rounded-2xl border border-ui-200/60 bg-white sm:size-[4.2rem]", TILE_SHADOW)}
            >
              <a.icon className="size-1/2" style={{ color: tone(a.tone).accent }} strokeWidth={1.9} aria-label={a.label} />
            </motion.span>
          ))}
        </div>
      </div>

      {c.demoVideo && <VideoDialog src={c.demoVideo} open={videoOpen} onOpenChange={setVideoOpen} />}
    </section>
  );
}
