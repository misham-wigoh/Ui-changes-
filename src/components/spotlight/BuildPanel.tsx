"use client";

import { useEffect, useRef, useState, type ComponentType } from "react";
import { motion, useInView } from "framer-motion";
import { Bot, Layers, LayoutGrid, Mail, MapPin, MessageCircle, Share2, Star, User, Users } from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion, useTilt } from "@/lib/useTilt";
import { AMBER, CYAN, EASE, GREEN, Globe, Panel, PanelTitle, RED, SKY, VIOLET } from "./shared";

type IconType = ComponentType<{ className?: string; strokeWidth?: number }>;

/** Floating icon badges around the customer record at different depths. */
const TILES: { icon: IconType; iconBg: string; pos: string; size: string; z: number; delay: number }[] = [
  { icon: Mail, iconBg: "bg-brand-rose", pos: "left-[3%] top-[8%]", size: "size-14 md:size-16", z: 70, delay: 0 },
  { icon: Star, iconBg: "bg-brand-amber", pos: "left-[30%] top-[-1%]", size: "size-12 md:size-14", z: 110, delay: 0.7 },
  { icon: MapPin, iconBg: "bg-brand-sky", pos: "right-[22%] top-[4%]", size: "size-14 md:size-16", z: 60, delay: 1.4 },
  { icon: Share2, iconBg: "bg-brand-violet", pos: "right-[2%] top-[22%]", size: "size-14 md:size-[4.5rem]", z: 100, delay: 0.3 },
  { icon: Bot, iconBg: "bg-brand-blue", pos: "left-[-2%] top-[46%]", size: "size-12 md:size-14", z: 120, delay: 1.1 },
  { icon: Users, iconBg: "bg-brand-emerald", pos: "right-[-1%] bottom-[22%]", size: "size-12 md:size-14", z: 80, delay: 1.8 },
];

const EVENTS = [
  { key: "item3", icon: Star, iconBg: "bg-brand-amber" },
  { key: "item1", icon: Bot, iconBg: "bg-brand-blue" },
  { key: "item2", icon: MessageCircle, iconBg: "bg-brand-green" },
] as const;

const Tile = ({ tile }: { tile: (typeof TILES)[number] }) => {
  const reduce = usePrefersReducedMotion();
  const Icon = tile.icon;
  return (
    <div className={cn("absolute", tile.pos)} style={{ transform: `translateZ(${tile.z}px)` }}>
      <motion.div
        className={cn(
          "flex items-center justify-center rounded-[18px] text-white shadow-[0_18px_34px_-12px_rgba(15,23,42,0.3)] ring-2 ring-white/80",
          tile.size,
          tile.iconBg
        )}
        animate={reduce ? undefined : { y: [0, -9, 0], rotate: [0, 2, 0] }}
        transition={{ duration: 5 + tile.delay, repeat: Infinity, ease: "easeInOut", delay: tile.delay }}
      >
        <Icon className="size-[50%]" strokeWidth={2.1} />
      </motion.div>
    </div>
  );
};

const RecordCard = ({ active }: { active: boolean }) => {
  const t = useTranslations("spotlight.build");
  const tp = useTranslations("platform.automation.items");
  const reduce = usePrefersReducedMotion();
  const [order, setOrder] = useState([0, 1, 2]);

  // A new event arrives every few seconds and the oldest drops away.
  useEffect(() => {
    if (reduce || !active) return;
    const id = window.setInterval(() => setOrder(([first, ...rest]) => [...rest, first]), 3200);
    return () => window.clearInterval(id);
  }, [active, reduce]);

  return (
    <div className="w-full rounded-2xl bg-white p-4 text-ink shadow-[0_40px_70px_-26px_rgba(0,0,0,0.85)] md:p-5">
      <div className="flex items-center gap-3">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-[13px] bg-brand-600 text-white shadow-sm" aria-hidden="true">
          <User className="size-5" strokeWidth={2.2} />
        </span>
        <div className="min-w-0">
          <p className="truncate text-[15px] font-semibold">{t("recordName")}</p>
          <p className="mt-1 flex gap-1.5">
            <span className="rounded-full bg-tone-blue-from px-2 py-0.5 text-[11px] text-brand-900">{t("tagLead")}</span>
            <span className="rounded-full bg-tone-amber-from px-2 py-0.5 text-[11px] text-tone-amber-ink">{t("tagReviewer")}</span>
          </p>
        </div>
      </div>

      <p className="mb-2 mt-4 text-[12px] font-medium text-ink/55">{t("activity")}</p>
      <ul className="flex flex-col gap-2">
        {order.map((i) => {
          const ev = EVENTS[i];
          const EvIcon = ev.icon;
          return (
            <motion.li
              key={ev.key}
              layout
              transition={{ type: "spring", stiffness: 260, damping: 28 }}
              className="flex items-center gap-3 rounded-xl bg-fog px-3 py-2.5"
            >
              <span
                className={cn("flex size-8 shrink-0 items-center justify-center rounded-[9px] text-white shadow-xs", ev.iconBg)}
                aria-hidden="true"
              >
                <EvIcon className="size-4" strokeWidth={2.2} />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-[13px] font-semibold">{tp(`${ev.key}.title`)}</span>
                <span className="block truncate text-[11px] text-ink/55">{tp(`${ev.key}.meta`)}</span>
              </span>
            </motion.li>
          );
        })}
      </ul>

      <div className="mt-4 flex items-center justify-between border-t border-ink/10 pt-3 text-[12px] text-ink/60">
        <span>{t("syncedTools")}</span>
        <span className="flex gap-1" aria-hidden="true">
          {[SKY, AMBER, VIOLET, RED, GREEN, CYAN].map((c) => (
            <span key={c} className="size-2.5 rounded-full" style={{ background: c }} />
          ))}
        </span>
      </div>
    </div>
  );
};

const Stat = ({ icon: Icon, value, label }: { icon: IconType; value: string; label: string }) => (
  <div className="border-t border-ui-200 pt-4">
    <p className="flex items-center gap-2 text-[12px] uppercase tracking-[0.14em] text-brand-600 font-medium">
      <Icon className="size-4" />
      {label}
    </p>
    <p className="mt-3 text-[clamp(3.4rem,6.6vw,6.8rem)] font-light leading-none tracking-[-0.05em] text-ink">{value}</p>
  </div>
);

const BuildPanel = () => {
  const t = useTranslations("spotlight.build");
  const ref = useRef<HTMLDivElement>(null);
  const active = useInView(ref, { amount: 0.25 });
  const reduce = usePrefersReducedMotion();
  const { rotateX, rotateY, handlers } = useTilt(5, { stiffness: 80, damping: 16 });

  return (
    <Panel
      background="linear-gradient(180deg, #ffffff 0%, var(--color-ui-50) 45%, var(--color-brand-50) 100%)"
      className="border border-ui-200/80 shadow-[0_20px_60px_-15px_rgba(37,99,235,0.08)] ring-0"
    >
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(50%_40%_at_80%_55%,rgba(56,189,248,0.12),transparent_70%)]" />

      {/* The curve of the earth along the bottom edge, in green */}
      <Globe variant="mint" band="9%" className="-z-10 top-[87%]" />

      <div ref={ref} className="px-6 pb-16 pt-12 md:px-10 md:pb-24 md:pt-16 lg:px-16">
        <PanelTitle className="mx-auto max-w-[14em] text-center text-ink">{t("title")}</PanelTitle>

        <div className="mt-12 grid items-center gap-12 md:mt-16 lg:grid-cols-[5fr_7fr] lg:gap-10">
          <div>
            <h3 className="text-[clamp(1.5rem,2.3vw,2.4rem)] font-light leading-tight tracking-[-0.02em] text-ink">{t("lead")}</h3>
            <div className="mt-8 grid max-w-[32rem] grid-cols-2 gap-6">
              <Stat icon={Layers} value="6" label={t("statTools")} />
              <Stat icon={LayoutGrid} value="100+" label={t("statDirectories")} />
            </div>
            <p className="mt-8 max-w-[30rem] text-[clamp(0.95rem,1.1vw,1.1rem)] font-light leading-relaxed text-ui-600">{t("quote")}</p>
          </div>

          {/* Floating tiles around the customer record */}
          <div className="[perspective:1400px]" {...handlers}>
            <motion.div
              style={{ rotateX: reduce ? 4 : rotateX, rotateY: reduce ? -4 : rotateY }}
              className="relative mx-auto min-h-[28rem] w-full max-w-[40rem] [transform-style:preserve-3d] md:min-h-[32rem]"
            >
              {TILES.map((tile, i) => (
                <Tile key={i} tile={tile} />
              ))}
              <motion.div
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.9, ease: EASE }}
                className="absolute inset-x-[7%] bottom-0 md:inset-x-[14%]"
                style={{ transform: "translateZ(20px)" }}
              >
                <RecordCard active={active} />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </Panel>
  );
};

export default BuildPanel;
