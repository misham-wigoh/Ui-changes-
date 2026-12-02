"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Check, Globe, MapPin, Star } from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/lib/useTilt";
import { CYAN, EASE, Panel, PanelTitle, ballBackground } from "./shared";
import { DOTS_PATH, HOME, MAP_VIEWBOX, PLACES, toPercent, toXY } from "./worldMap";

// Each language shows the same call to action in its own script.
const LANGS = [
  { code: "EN", name: "English", book: "Book now" },
  { code: "DE", name: "Deutsch", book: "Jetzt buchen" },
  { code: "HI", name: "हिन्दी", book: "अभी बुक करें" },
  { code: "TA", name: "தமிழ்", book: "இப்போது முன்பதிவு" },
] as const;

const LIST_KEYS = ["search", "maps", "reviews", "social", "directories", "voice"] as const;

/* ---------- Map ---------- */

const arc = (to: { lon: number; lat: number }) => {
  const a = toXY(HOME.lon, HOME.lat);
  const b = toXY(to.lon, to.lat);
  const cx = (a.x + b.x) / 2;
  const cy = Math.min(a.y, b.y) - Math.abs(a.x - b.x) * 0.22 - 6;
  return `M${a.x} ${a.y} Q${cx} ${cy} ${b.x} ${b.y}`;
};

const Pin = ({ lon, lat, home, delay }: { lon: number; lat: number; home?: boolean; delay: number }) => {
  const reduce = usePrefersReducedMotion();
  const { left, top } = toPercent(lon, lat);
  return (
    <span className="absolute" style={{ left: `${left}%`, top: `${top}%`, transform: "translate(-50%,-50%)" }}>
      <span className={cn("relative block rounded-full bg-aqua", home ? "size-3" : "size-2")}>
        {!reduce && (
          <motion.span
            className="absolute inset-0 rounded-full border border-aqua"
            animate={{ scale: [1, home ? 5 : 4], opacity: [0.8, 0] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeOut", delay }}
          />
        )}
      </span>
    </span>
  );
};

const WorldMap = () => {
  const reduce = usePrefersReducedMotion();
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 -right-[25%] w-[150%] [mask-image:linear-gradient(to_bottom,transparent_8%,#000_50%)] lg:right-0 lg:w-[74%] lg:[mask-image:linear-gradient(to_right,transparent,#000_30%)]"
    >
      <div className="absolute right-0 top-1/2 w-full -translate-y-1/2" style={{ aspectRatio: "360 / 138" }}>
        <svg viewBox={MAP_VIEWBOX} className="absolute inset-0 size-full" fill="none">
          <path d={DOTS_PATH} className="stroke-marble-sky" strokeOpacity="0.38" strokeWidth="1.25" strokeLinecap="round" />
          {PLACES.map((p, i) => (
            <motion.path
              key={i}
              d={arc(p)}
              stroke={CYAN}
              strokeWidth="0.6"
              strokeLinecap="round"
              strokeOpacity="0.85"
              initial={reduce ? false : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.6, ease: EASE, delay: 0.4 + i * 0.25 }}
            />
          ))}
        </svg>
        <Pin lon={HOME.lon} lat={HOME.lat} home delay={0} />
        {PLACES.map((p, i) => (
          <Pin key={i} lon={p.lon} lat={p.lat} delay={0.5 + i * 0.4} />
        ))}
      </div>
    </div>
  );
};

/* ---------- Cards ---------- */

const ListingCard = ({ className, active }: { className?: string; active: boolean }) => {
  const t = useTranslations("spotlight.reach");
  const reduce = usePrefersReducedMotion();
  const [done, setDone] = useState<number>(LIST_KEYS.length);

  // Entries tick over to "synced" one after another, hold, then start again.
  useEffect(() => {
    if (reduce || !active) return;
    const id = window.setTimeout(() => setDone((n) => (n >= LIST_KEYS.length + 2 ? 0 : n + 1)), done >= LIST_KEYS.length ? 1400 : 650);
    return () => window.clearTimeout(id);
  }, [done, active, reduce]);

  return (
    <div className={cn("w-[min(100%,16rem)] rounded-2xl bg-white p-4 text-ink shadow-[0_30px_50px_-22px_rgba(0,0,0,0.75)]", className)}>
      <p className="mb-3 text-[13px] font-semibold">{t("listTitle")}</p>
      <ul className="flex flex-col gap-2.5">
        {LIST_KEYS.map((key, i) => {
          const on = i < done;
          return (
            <li key={key} className="flex items-center justify-between gap-3 text-[13px]">
              <span className="flex items-center gap-2.5">
                <span
                  className={cn(
                    "flex size-5 items-center justify-center rounded-full transition-colors duration-300",
                    on ? "bg-marble-mint text-mint-ink" : "bg-ink/10 text-transparent"
                  )}
                >
                  <Check className="size-3" strokeWidth={3.2} />
                </span>
                {t(`items.${key}`)}
              </span>
              <span
                className={cn(
                  "rounded-full px-2 py-0.5 text-[11px] transition-colors duration-300",
                  on ? "bg-success-soft text-success-ink" : "bg-mist text-ink/40"
                )}
              >
                {on ? t("synced") : "···"}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

const ProfileCard = ({ lang }: { lang: number }) => {
  const t = useTranslations("spotlight.reach");
  return (
    <div className="relative w-[min(100%,15.5rem)] shrink-0 rounded-2xl bg-white p-3 text-ink shadow-[0_34px_56px_-22px_rgba(0,0,0,0.8)]">
      <div
        className="relative flex aspect-[4/3] items-end overflow-hidden rounded-xl p-3"
        style={{ background: "linear-gradient(145deg,var(--color-brand-navy) 0%,var(--color-aqua) 100%)" }}
      >
        <span className="absolute right-3 top-3 size-12 rounded-full opacity-90" style={{ background: ballBackground("var(--color-tone-amber-to)") }} />
        <span className="absolute -bottom-6 -left-4 size-24 rounded-full bg-white/15" />
        <span className="relative flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-medium">
          <MapPin className="size-3 text-brand-navy" />
          {t("open")}
        </span>
      </div>
      <div className="px-1 pb-1 pt-3">
        <p className="text-[15px] font-semibold">{t("business")}</p>
        <p className="mt-0.5 flex items-center gap-1 text-[12px] text-ink/60">
          {[0, 1, 2, 3, 4].map((i) => (
            <Star key={i} className="size-3 fill-marble-amber text-marble-amber" />
          ))}
          <span className="ml-1">{t("category")}</span>
        </p>
        <motion.div
          key={lang}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: EASE }}
          className="mt-3 flex h-11 items-center justify-center rounded-lg bg-ink text-[14px] font-medium text-white"
        >
          {LANGS[lang].book}
        </motion.div>
      </div>

      {/* The language the visitor is seeing it in */}
      <motion.div
        key={`pill-${lang}`}
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4, ease: EASE }}
        className="absolute -right-6 top-[38%] flex items-center gap-2 rounded-full bg-white py-1.5 pl-1.5 pr-4 text-[13px] font-medium shadow-[0_14px_26px_-12px_rgba(0,0,0,0.7)] ring-1 ring-ink/10"
      >
        <span className="flex size-7 items-center justify-center rounded-full bg-ink text-white">
          <Globe className="size-4" />
        </span>
        {LANGS[lang].name}
      </motion.div>
    </div>
  );
};

/* ---------- Panel ---------- */

const ReachPanel = () => {
  const t = useTranslations("spotlight.reach");
  const reduce = usePrefersReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const [lang, setLang] = useState(0);

  useEffect(() => {
    if (reduce || !inView) return;
    const id = window.setInterval(() => setLang((l) => (l + 1) % LANGS.length), 2800);
    return () => window.clearInterval(id);
  }, [inView, reduce]);

  return (
    <Panel
      background="linear-gradient(135deg, #ffffff 0%, var(--color-ui-50) 45%, var(--color-brand-50) 100%)"
      className="border border-ui-200/80 shadow-[0_20px_60px_-15px_rgba(37,99,235,0.08)] ring-0"
    >
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(45%_55%_at_25%_30%,rgba(56,189,248,0.12),transparent_70%)]" />
      <WorldMap />

      <div ref={ref} className="relative z-10 flex min-h-[44rem] flex-col gap-10 px-6 py-8 md:px-10 md:py-12 lg:min-h-[40rem] lg:px-14">
        <PanelTitle className="max-w-[16em] text-[clamp(1.9rem,3.6vw,3.6rem)] text-ink">{t("title")}</PanelTitle>

        <div className="flex items-start gap-4 md:gap-8">
          {/* Language tiles */}
          <ul className="flex shrink-0 flex-col gap-3" role="list">
            {LANGS.map((l, i) => (
              <li key={l.code}>
                <button
                  type="button"
                  onClick={() => setLang(i)}
                  aria-pressed={lang === i}
                  aria-label={l.name}
                  className={cn(
                    "flex size-14 cursor-pointer items-center justify-center rounded-2xl text-[14px] font-semibold tracking-wide transition-all duration-300 outline-none focus-visible:ring-2 focus-visible:ring-brand-600 md:size-16",
                    lang === i
                      ? "scale-105 bg-brand-600 text-white shadow-md shadow-brand-500/20"
                      : "bg-ui-100 text-ui-700 ring-1 ring-ui-200 hover:bg-ui-200/70"
                  )}
                >
                  {l.code}
                </button>
              </li>
            ))}
          </ul>

          <ProfileCard lang={lang} />

          <ListingCard active={inView} className="hidden lg:absolute lg:bottom-10 lg:right-[7%] lg:block" />
        </div>

        <ListingCard active={inView} className="lg:hidden" />

        <div className="mt-auto max-w-[34rem]">
          <h3 className="text-[clamp(1.2rem,1.5vw,1.5rem)] font-medium text-ink">{t("subtitle")}</h3>
          <p className="mt-3 text-[clamp(0.95rem,1.1vw,1.1rem)] font-light leading-relaxed text-ui-600">{t("desc")}</p>
        </div>
      </div>
    </Panel>
  );
};

export default ReachPanel;
