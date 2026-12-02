"use client";

import { useEffect, useState, type PointerEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { BadgeCheck, Quote, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion, useTilt } from "@/lib/useTilt";

const EASE = [0.16, 1, 0.3, 1] as const;

/** Authentic 4-color Google "G" mark for the Google Reviews widget. */
const GoogleG = ({ className = "size-5" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path
      fill="#4285F4"
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
    />
    <path
      fill="#34A853"
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
    />
    <path
      fill="#FBBC05"
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
    />
    <path
      fill="#EA4335"
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
    />
  </svg>
);

const StarRow = ({ size = "size-4" }: { size?: string }) => (
  <div className="flex items-center gap-0.5 text-[#FBBC05]" aria-label="5 out of 5 stars">
    {Array.from({ length: 5 }, (_, i) => (
      <Star key={i} className={cn(size, "fill-current")} aria-hidden="true" />
    ))}
  </div>
);

type StoryDef = {
  id: string;
  avatarGrad: string;
  timeAgo: string;
};

const STORIES: StoryDef[] = [
  {
    id: "healthcare",
    avatarGrad: "from-brand-600 to-brand-cyan",
    timeAgo: "2 weeks ago",
  },
  {
    id: "salons",
    avatarGrad: "from-brand-violet to-brand-blue",
    timeAgo: "1 month ago",
  },
  {
    id: "restaurants",
    avatarGrad: "from-brand-emerald to-brand-cyan",
    timeAgo: "3 weeks ago",
  },
  {
    id: "realestate",
    avatarGrad: "from-brand-blue to-brand-indigo",
    timeAgo: "1 month ago",
  },
  {
    id: "education",
    avatarGrad: "from-brand-amber to-brand-rose",
    timeAgo: "2 months ago",
  },
  {
    id: "retail",
    avatarGrad: "from-brand-cyan to-brand-emerald",
    timeAgo: "3 weeks ago",
  },
];

const LEFT_CARDS = [STORIES[0], STORIES[1]];
const RIGHT_CARDS = [STORIES[4], STORIES[5]];
const SPOTLIGHT_STORIES = [STORIES[2], STORIES[3], STORIES[0], STORIES[1], STORIES[4], STORIES[5]];

const splitLast = (s: string): [string, string] => {
  const i = s.lastIndexOf(" ");
  return i < 0 ? ["", s] : [s.slice(0, i + 1), s.slice(i + 1)];
};

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter((w) => w && !w.endsWith("."))
    .slice(-2)
    .map((w) => Array.from(w)[0])
    .join("");

const GoogleReviewCard = ({ story, index }: { story: StoryDef; index: number }) => {
  const t = useTranslations("industries");
  const reduce = usePrefersReducedMotion();
  const { rotateX, rotateY, handlers } = useTilt(4.5, { stiffness: 110, damping: 18 });
  const author = t(`categories.${story.id}.author`);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce) return;
    handlers.onPointerMove(e);
  };

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 40, rotateX: 12 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.85, ease: EASE, delay: index * 0.08 }}
      style={{ transformPerspective: 1200 }}
      className="h-full [perspective:1100px]"
    >
      <motion.article
        onPointerMove={onMove}
        onPointerLeave={handlers.onPointerLeave}
        style={{
          rotateX: reduce ? 0 : rotateX,
          rotateY: reduce ? 0 : rotateY,
          transformStyle: "preserve-3d",
        }}
        className="flex h-full flex-col justify-between rounded-[24px] border border-ui-200/90 bg-white p-6 shadow-[0_14px_34px_-18px_rgba(15,23,42,0.12)] transition-shadow duration-300 hover:shadow-[0_24px_50px_-20px_rgba(15,23,42,0.18)] md:p-7"
      >
        {/* Top reviewer header + Google badge */}
        <div style={{ transform: "translateZ(20px)" }}>
          <div className="flex items-start justify-between gap-3">
            <div className="flex min-w-0 items-center gap-3">
              <span
                className={cn(
                  "flex size-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-[12px] font-bold text-white shadow-xs",
                  story.avatarGrad
                )}
              >
                {initials(author)}
              </span>
              <div className="min-w-0 leading-tight">
                <p className="flex items-center gap-1 truncate text-[14.5px] font-semibold text-ui-950">
                  <span className="truncate">{author}</span>
                  <BadgeCheck className="size-4 shrink-0 text-[#1A73E8]" aria-hidden="true" />
                </p>
                <p className="mt-0.5 truncate text-[12.5px] text-ui-500">{t(`categories.${story.id}.company`)}</p>
              </div>
            </div>

            <span
              className="flex size-8 shrink-0 items-center justify-center rounded-full border border-ui-100 bg-ui-50"
              title="Posted on Google"
            >
              <GoogleG className="size-4" />
            </span>
          </div>

          {/* 5-star row + time */}
          <div className="mt-4 flex items-center gap-2.5">
            <StarRow size="size-4" />
            <span className="text-[12px] text-ui-400">{story.timeAgo}</span>
          </div>

          {/* Review text */}
          <blockquote className="mt-3 text-[15px] leading-relaxed text-ui-700">
            “{t(`categories.${story.id}.testimonial`)}”
          </blockquote>
        </div>
      </motion.article>
    </motion.div>
  );
};

const Testimonials3D = () => {
  const tt = useTranslations("testimonials");
  const ti = useTranslations("industries");
  const reduce = usePrefersReducedMotion();
  const [spotIdx, setSpotIdx] = useState(0);
  const { rotateX, rotateY, handlers } = useTilt(4, { stiffness: 100, damping: 18 });

  const [lead, accent] = splitLast(tt("title"));
  const activeStory = SPOTLIGHT_STORIES[spotIdx];
  const activeAuthor = ti(`categories.${activeStory.id}.author`);

  useEffect(() => {
    const id = window.setInterval(() => {
      setSpotIdx((i) => (i + 1) % SPOTLIGHT_STORIES.length);
    }, 6000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section className="relative isolate overflow-hidden bg-ui-50/60 px-4 py-16 font-hero text-ink md:px-7 md:py-24">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[55%] w-[65%] -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(56,189,248,0.12),transparent)] blur-3xl" />
      </div>

      <div className="mx-auto max-w-[1400px]">
        {/* Header + Google Reviews Aggregate Widget Badge */}
        <div className="mb-10 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between md:gap-12">
          <div>
            <h2 className="max-w-[13em] text-balance text-[clamp(2.1rem,4.4vw,4.5rem)] font-light leading-[1.03] tracking-[-0.035em] text-ink">
              {lead}
              {/^\p{Script=Latin}/u.test(accent) ? (
                <em className="font-hero-serif text-[1.12em] font-normal italic tracking-[-0.02em] text-brand-600">
                  {accent}
                </em>
              ) : (
                accent
              )}
            </h2>
            <p className="mt-4 max-w-[34rem] text-[15px] leading-relaxed text-ui-600">{tt("subtitle")}</p>
          </div>

          {/* Google Reviews Summary Pill */}
          <div className="inline-flex shrink-0 items-center gap-4 self-start rounded-2xl border border-ui-200/90 bg-white px-5 py-3.5 shadow-[0_10px_28px_-14px_rgba(15,23,42,0.12)] md:self-auto">
            <span className="flex size-10 items-center justify-center rounded-xl bg-ui-50 border border-ui-100">
              <GoogleG className="size-5" />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <span className="tabular-nums text-[20px] font-bold leading-none text-ui-950">4.9</span>
                <StarRow size="size-4" />
              </div>
              <p className="mt-1 text-[12.5px] font-medium text-ui-500">Google Reviews · Verified Clients</p>
            </div>
          </div>
        </div>

        {/* 3-Column Animated 3D Google Reviews Bento */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3 lg:items-stretch">
          {/* Left Column (2 Google Review cards) */}
          <div className="grid gap-5">
            {LEFT_CARDS.map((story, i) => (
              <GoogleReviewCard key={story.id} story={story} index={i} />
            ))}
          </div>

          {/* Center Column (Tall Featured 3D Google Review Spotlight + Controls) */}
          <div className="flex flex-col gap-4 [perspective:1200px]">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 48, rotateX: 10 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.1 }}
              onPointerMove={(e) => {
                if (!reduce) handlers.onPointerMove(e);
              }}
              onPointerLeave={handlers.onPointerLeave}
              style={{
                rotateX: reduce ? 0 : rotateX,
                rotateY: reduce ? 0 : rotateY,
                transformStyle: "preserve-3d",
              }}
              className="relative min-h-[26rem] flex-1 overflow-hidden rounded-[26px] bg-gradient-to-br from-night-950 via-brand-950 to-ui-950 shadow-[0_24px_60px_-20px_rgba(11,26,58,0.4)]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(65%_55%_at_80%_15%,rgba(56,189,248,0.22),transparent_70%),radial-gradient(50%_45%_at_15%_85%,rgba(37,99,235,0.18),transparent_70%)]"
              />
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeStory.id}
                  initial={reduce ? { opacity: 0 } : { opacity: 0, rotateY: 12, scale: 0.96 }}
                  animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, rotateY: -12, scale: 0.96 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="absolute inset-0 flex flex-col justify-between"
                >
                  {/* Top Google Review badge */}
                  <div className="relative z-10 flex items-center justify-between p-5 md:p-6">
                    <span className="inline-flex items-center gap-2 rounded-full bg-white/95 px-3 py-1.5 text-[12px] font-medium text-ui-900 shadow-sm backdrop-blur-sm">
                      <GoogleG className="size-3.5" />
                      Google Review
                    </span>
                    <span className="rounded-full bg-white/10 px-2.5 py-1 text-[11.5px] text-white/85 backdrop-blur-sm">
                      {activeStory.timeAgo}
                    </span>
                  </div>

                  {/* Bottom Review */}
                  <div className="relative z-10 p-6 text-white md:p-7" style={{ transform: "translateZ(24px)" }}>
                    <Quote className="mb-4 size-8 text-aqua/60" aria-hidden="true" />
                    <StarRow size="size-4" />
                    <blockquote className="mt-3 text-[16.5px] font-light leading-relaxed text-white/95">
                      “{ti(`categories.${activeStory.id}.testimonial`)}”
                    </blockquote>

                    <div className="mt-5 flex items-center gap-3">
                      <span
                        className={cn(
                          "flex size-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-[12px] font-bold text-white ring-2 ring-white/25",
                          activeStory.avatarGrad
                        )}
                      >
                        {initials(activeAuthor)}
                      </span>
                      <div className="min-w-0 leading-tight">
                        <p className="flex items-center gap-1.5 truncate text-[14px] font-semibold text-white">
                          <span className="truncate">{activeAuthor}</span>
                          <BadgeCheck className="size-4 shrink-0 text-[#60A5FA]" aria-hidden="true" />
                        </p>
                        <p className="mt-0.5 truncate text-[12.5px] text-white/75">
                          {ti(`categories.${activeStory.id}.company`)}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Right Column (2 Google Review cards) */}
          <div className="grid gap-5">
            {RIGHT_CARDS.map((story, i) => (
              <GoogleReviewCard key={story.id} story={story} index={i + 2} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials3D;
