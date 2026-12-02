"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import {
  ArrowRight,
  Building,
  ChefHat,
  GraduationCap,
  Scissors,
  ShoppingBag,
  Star,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1] as const;

type Industry = { id: string; slug: string; icon: LucideIcon; image: string; position: string };

const INDUSTRIES: Industry[] = [
  { id: "healthcare", slug: "metropolitan-medical-center", icon: Stethoscope, image: "/images/industry_section/healthcare.jpg", position: "50% 40%" },
  { id: "salons", slug: "bliss-beauty-spa", icon: Scissors, image: "/images/industry_section/salon.jpg", position: "50% 40%" },
  { id: "restaurants", slug: "artisan-bistro-chain", icon: ChefHat, image: "/images/industry_section/restaurant.jpg", position: "50% 50%" },
  { id: "realestate", slug: "premier-real-estate-group", icon: Building, image: "/images/industry_section/realestate.jpg", position: "50% 50%" },
  { id: "education", slug: "global-learning-institute", icon: GraduationCap, image: "/images/industry_section/education.jpg", position: "50% 40%" },
  { id: "retail", slug: "trendmart-retail", icon: ShoppingBag, image: "/images/industry_section/ecommerce.jpg", position: "62% 45%" },
];

const pad = (n: number) => String(n).padStart(2, "0");

/** Splits the last word off a heading so it can be set in the serif italic used across the site. */
const splitLast = (s: string): [string, string] => {
  const i = s.lastIndexOf(" ");
  return i < 0 ? ["", s] : [s.slice(0, i + 1), s.slice(i + 1)];
};

const Industries = () => {
  const t = useTranslations("industries");
  const [active, setActive] = useState(0);
  const current = INDUSTRIES[active];
  const [lead, accent] = splitLast(t("title"));

  const stats = Object.values(t.raw(`categories.${current.id}.stats`) as Record<string, string>);

  return (
    <section className="relative isolate overflow-hidden bg-ui-50/70 border-t border-ui-200/60 px-4 py-16 font-hero text-ink md:px-7 md:py-24">
      {/* Backdrop glow */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute -left-[10%] top-0 h-[60%] w-[50%] bg-[radial-gradient(closest-side,rgba(56,189,248,0.15),transparent)] blur-2xl" />
        <div className="absolute -right-[10%] bottom-0 h-[60%] w-[50%] bg-[radial-gradient(closest-side,rgba(99,102,241,0.12),transparent)] blur-2xl" />
      </div>

      <div className="mx-auto max-w-[1400px]">
        {/* Heading */}
        <div className="mb-10 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between md:gap-12">
          <h2 className="max-w-[14em] text-balance text-[clamp(2.1rem,4.4vw,4.6rem)] font-light leading-[1.03] tracking-[-0.035em] text-ink">
            {lead}
            {/^\p{Script=Latin}/u.test(accent) ? (
              <em className="font-hero-serif text-[1.12em] font-normal italic tracking-[-0.02em] text-brand-600">{accent}</em>
            ) : (
              accent
            )}
          </h2>
          <div className="max-w-[24rem]">
            <p className="tabular-nums text-[12px] text-ui-500">
              <span className="text-[1.6rem] font-medium leading-none text-brand-600">{pad(INDUSTRIES.length)}</span>{" "}
              {t("counter")}
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-ui-600">{t("description")}</p>
          </div>
        </div>

        {/* Featured case study */}
        <div className="overflow-hidden rounded-[28px] bg-white border border-ui-200/80 shadow-[0_12px_40px_rgba(15,23,42,0.06)] md:rounded-[36px]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={current.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.18 } }}
              transition={{ duration: 0.5, ease: EASE }}
              className="grid lg:grid-cols-[1.15fr_1fr]"
            >
              <div className="order-2 flex flex-col justify-center gap-8 p-6 md:p-10 lg:order-1 lg:p-12">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5 text-[13px] font-medium text-brand-700">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 tabular-nums">
                      <current.icon className="size-3.5" aria-hidden="true" />
                      {t(`categories.${current.id}.name`)}
                    </span>
                    <span className="text-ui-400">·</span>
                    <span className="text-ui-600">{t(`categories.${current.id}.company`)}</span>
                  </div>

                  <h3 className="mt-4 text-balance text-[clamp(1.35rem,2.1vw,2.1rem)] font-medium leading-[1.2] tracking-[-0.02em] text-ui-950">
                    {t(`categories.${current.id}.caseTitle`)}
                  </h3>

                  <div className="mt-6 grid gap-5 border-y border-ui-200/70 py-5 sm:grid-cols-2">
                    <div>
                      <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-ui-500">
                        {t("challengeLabel")}
                      </p>
                      <p className="mt-1.5 text-[14px] leading-relaxed text-ui-700">
                        {t(`categories.${current.id}.challenge`)}
                      </p>
                    </div>
                    <div>
                      <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-brand-700">
                        {t("solutionLabel")}
                      </p>
                      <p className="mt-1.5 text-[14px] leading-relaxed text-ui-700">
                        {t(`categories.${current.id}.solution`)}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6">
                    <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-ui-500">
                      {t("resultsLabel")}
                    </p>
                    <ul className="mt-2.5 flex flex-wrap gap-2.5">
                      {stats.map((s, i) => (
                        <li
                          key={s}
                          className="inline-flex items-center gap-2 rounded-full border border-ui-200 bg-ui-50 px-4 py-1.5 tabular-nums text-[14px] font-medium text-ui-800"
                        >
                          {i === 0 && <Star className="size-3.5 fill-marble-amber text-marble-amber" aria-hidden="true" />}
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={`/case-studies/${current.slug}`}
                    className="group mt-6 inline-flex items-center gap-2 text-[14.5px] font-semibold text-brand-700 transition-colors hover:text-brand-800"
                  >
                    Read Case Study
                    <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>

              <div className="relative order-1 min-h-[17rem] md:min-h-[24rem] lg:order-2 lg:min-h-[28rem]">
                <motion.div
                  initial={{ scale: 1.08 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 1.4, ease: EASE }}
                  className="absolute inset-0"
                >
                  <Image
                    src={current.image}
                    alt={`${t(`categories.${current.id}.company`)} — ${t(`categories.${current.id}.name`)}`}
                    fill
                    sizes="(min-width: 1024px) 46vw, 100vw"
                    className="object-cover"
                    style={{ objectPosition: current.position }}
                  />
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-t from-ui-950/55 via-transparent to-ui-950/15 lg:bg-gradient-to-r lg:from-ui-950/30 lg:via-transparent lg:to-transparent" />
                <span className="absolute left-5 top-5 inline-flex items-center gap-2.5 rounded-full bg-white/95 py-1.5 pl-2.5 pr-4 tabular-nums text-[13px] font-medium text-ink shadow-md backdrop-blur md:left-7 md:top-7">
                  <span className="flex size-6 items-center justify-center rounded-full bg-gradient-to-r from-brand-600 to-brand-cyan text-[11px] font-bold text-white">
                    {pad(active + 1)}
                  </span>
                  {t(`categories.${current.id}.company`)}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Case study selector */}
        <div role="tablist" aria-label={t("title")} className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4">
          {INDUSTRIES.map((ind, i) => {
            const on = i === active;
            return (
              <button
                key={ind.id}
                role="tab"
                aria-selected={on}
                type="button"
                onClick={() => setActive(i)}
                className={cn(
                  "group relative aspect-[4/3] cursor-pointer overflow-hidden rounded-2xl text-left outline-none ring-offset-2 ring-offset-white transition-all duration-300 focus-visible:ring-2 focus-visible:ring-brand-600",
                  on ? "ring-2 ring-brand-600 shadow-md scale-[1.02]" : "opacity-80 hover:opacity-100 hover:shadow-sm"
                )}
              >
                <Image
                  src={ind.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 16vw, 50vw"
                  className={cn("object-cover transition-transform duration-700 ease-out group-hover:scale-110", on && "scale-105")}
                  style={{ objectPosition: ind.position }}
                />
                <span className="absolute inset-0 bg-gradient-to-t from-ui-950/90 via-ui-950/40 to-transparent" />
                <span className="absolute left-3 top-3 tabular-nums text-[11px] text-white/80">{pad(i + 1)}</span>
                <ind.icon
                  className={cn("absolute right-3 top-3 size-4 transition-colors", on ? "text-aqua" : "text-white/70")}
                  aria-hidden="true"
                />
                <span className="absolute inset-x-3 bottom-3">
                  <span className="block truncate text-[13px] font-semibold leading-tight text-white md:text-[14px]">
                    {t(`categories.${ind.id}.company`)}
                  </span>
                  <span className="mt-0.5 block truncate text-[11px] text-white/75">
                    {t(`categories.${ind.id}.name`)}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Industries;
