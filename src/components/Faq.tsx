"use client";

import { useEffect, useId, useState, type ComponentProps } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useAnimationControls } from "framer-motion";
import { ChevronDown, MessageSquare, Sparkles, ArrowRight, HelpCircle } from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { button } from "@/lib/buttonStyles";
import { usePrefersReducedMotion, useTilt } from "@/lib/useTilt";

const EASE = [0.16, 1, 0.3, 1] as const;

const KEYS = ["what", "industries", "crm", "privacy", "start"] as const;

/* ---------- Typing Dots indicator ---------- */

const TypingDots = ({ animated }: { animated: boolean }) => (
  <span aria-hidden="true" className="flex items-center gap-1.5">
    {[0, 1, 2].map((i) => (
      <motion.span
        key={i}
        className="block size-1.5 rounded-full bg-white"
        animate={animated ? { y: [0, -4, 0], opacity: [0.45, 1, 0.45] } : { opacity: 0.8 }}
        transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut", delay: i * 0.16 }}
      />
    ))}
  </span>
);

/* ---------- Left 3D Showcase Card ---------- */

const HelpCard = ({ question, activeIndex }: { question: string; activeIndex: number }) => {
  const t = useTranslations("faq");
  const { rotateX, rotateY, handlers, reduce } = useTilt(8, { stiffness: 90, damping: 15 });
  const pulse = useAnimationControls();

  useEffect(() => {
    if (reduce) return;
    pulse.start({
      scale: [1, 1.08, 1],
      transition: { duration: 0.75, ease: EASE },
    });
  }, [activeIndex, reduce, pulse]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, rotateY: 6 }}
      whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, ease: EASE }}
      style={{ transformPerspective: 1400 }}
      {...handlers}
      className="relative isolate flex min-h-[420px] flex-col justify-between overflow-hidden rounded-[28px] border border-brand-100/90 bg-white/95 p-5 shadow-[0_20px_60px_-15px_rgba(37,99,235,0.12)] backdrop-blur-xl sm:min-h-[480px] sm:rounded-[32px] md:p-8 lg:min-h-0"
    >
      {/* Background ambient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -right-20 -top-20 size-72 rounded-full bg-aqua/15 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 size-72 rounded-full bg-brand-500/12 blur-3xl" />
        <div className="absolute left-1/2 top-1/2 size-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.08),transparent_70%)] blur-2xl" />
      </div>

      {/* Top Badge */}
      <div className="relative z-10 flex items-center justify-between">
        <span className="inline-flex items-center gap-2 rounded-full border border-brand-200/80 bg-brand-50/90 px-3.5 py-1.5 text-xs font-semibold text-brand-700 shadow-xs">
          <Sparkles className="size-3.5 text-brand-600" />
          <span>Interactive AI Help</span>
        </span>
        <span className="flex items-center gap-1.5 tabular-nums text-[11px] font-medium text-ui-500">
          <span className="size-2 rounded-full bg-brand-emerald animate-pulse" />
          Live Assistant
        </span>
      </div>

      {/* 3D Animated Core Stage */}
      <div className="relative my-6 flex-1 [perspective:1000px] min-h-[260px]" aria-hidden="true">
        <motion.div
          className="absolute inset-0 flex items-center justify-center [transform-style:preserve-3d]"
          style={{ rotateX: reduce ? 6 : rotateX, rotateY: reduce ? -6 : rotateY }}
        >
          {/* Orbital Ring 1: Tilted Ellipse */}
          <div className="absolute size-[clamp(13rem,23vw,21rem)] [transform:rotateX(72deg)_rotateZ(-20deg)]">
            <motion.div
              className="h-full w-full rounded-full border-[1.8px] border-dashed border-brand-700/75 drop-shadow-[0_2px_6px_rgba(29,78,216,0.2)]"
              animate={reduce ? undefined : { rotate: 360 }}
              transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
            >
              <span className="absolute left-1/2 top-0 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-brand-700 to-brand-cyan ring-2 ring-white shadow-[0_0_14px_rgba(29,78,216,0.8)]" />
            </motion.div>
          </div>

          {/* Orbital Ring 2: Counter-Rotating Ring */}
          <div className="absolute size-[clamp(11rem,18vw,16rem)] [transform:rotateX(60deg)_rotateZ(35deg)]">
            <motion.div
              className="h-full w-full rounded-full border-[1.5px] border-brand-900/55 drop-shadow-[0_2px_4px_rgba(11,26,58,0.18)]"
              animate={reduce ? undefined : { rotate: -360 }}
              transition={{ duration: 32, repeat: Infinity, ease: "linear" }}
            >
              <span className="absolute right-0 top-1/2 size-3 -translate-y-1/2 translate-x-1/2 rounded-full bg-brand-600 ring-2 ring-white shadow-[0_0_10px_rgba(37,99,235,0.8)]" />
            </motion.div>
          </div>

          {/* Central 3D AI Orb */}
          <motion.div animate={pulse} className="relative">
            <motion.div
              className="size-[clamp(9rem,15vw,13.5rem)] rounded-full"
              animate={reduce ? undefined : { y: [0, -9, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
              style={{
                background:
                  "radial-gradient(circle at 35% 26%, #ffffff 0%, var(--color-aqua-mist) 16%, var(--color-orb-sky) 38%, var(--color-brand-600) 68%, var(--color-orb-deep) 100%)",
                boxShadow:
                  "0 32px 60px -18px rgba(37,99,235,0.45), inset -12px -18px 30px rgba(15,23,42,0.4), inset 8px 12px 24px rgba(255,255,255,0.75)",
              }}
            />
          </motion.div>

          {/* 3D Floating Question Bubble */}
          <div
            className="absolute left-0 top-[18%] max-w-[85%] md:left-[2%]"
            style={{ transform: "translateZ(75px)" }}
          >
            <motion.div
              animate={reduce ? undefined : { y: [0, -6, 0] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={question}
                  initial={{ opacity: 0, y: 12, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.98 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="rounded-2xl border border-brand-200/90 bg-white/95 p-3.5 shadow-[0_16px_32px_-12px_rgba(37,99,235,0.18)] backdrop-blur-md md:p-4"
                >
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="size-2 rounded-full bg-brand-600" />
                    <span className="tabular-nums text-[10px] font-semibold uppercase tracking-wider text-brand-600">
                      Query #{String(activeIndex + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="text-[13px] font-medium leading-snug text-ink md:text-sm">
                    {question}
                  </p>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>

          {/* 3D Floating Typing Response Badge */}
          <div
            className="absolute bottom-[10%] right-[6%]"
            style={{ transform: "translateZ(105px)" }}
          >
            <motion.div
              className="flex items-center gap-2 rounded-full bg-ui-950 px-4 py-2.5 shadow-[0_16px_30px_-10px_rgba(15,23,42,0.6)] ring-1 ring-white/20"
              animate={reduce ? undefined : { y: [0, 5, 0] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 0.7 }}
            >
              <MessageSquare className="size-3.5 text-aqua" />
              <TypingDots animated={!reduce} />
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Bottom CTA Block */}
      <div className="relative z-10 pt-4 border-t border-ui-100">
        <h3 className="text-[clamp(1.25rem,1.7vw,1.6rem)] font-semibold leading-tight text-ink">
          {t("side.title")}
        </h3>
        <p className="mt-2 text-[clamp(0.9rem,1vw,1rem)] font-light leading-relaxed text-ui-600">
          {t("side.desc")}
        </p>
        <Link
          href="/contact#contact-form"
          className={cn("group mt-5 w-full", button.primary)}
        >
          <span>{t("side.cta")}</span>
          <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
      </div>
    </motion.div>
  );
};

/* ---------- Right Column: 3D Accordion Items ---------- */

interface AccordionItemProps {
  id: string;
  index: number;
  question: string;
  answer: string;
  open: boolean;
  onToggle: () => void;
}

const AccordionItem = ({
  id,
  index,
  question,
  answer,
  open,
  onToggle,
}: AccordionItemProps) => {
  const { rotateX, rotateY, handlers, reduce } = useTilt(2.2);
  const buttonId = `${id}-button`;
  const panelId = `${id}-panel`;

  return (
    <motion.li
      initial={{ opacity: 0, y: 24, rotateX: 8 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7, ease: EASE, delay: index * 0.07 }}
      style={{ transformPerspective: 1400 }}
    >
      <motion.div
        {...handlers}
        style={{ rotateX, rotateY, transformPerspective: 1200 }}
        whileHover={reduce ? undefined : { y: -2 }}
        transition={{ type: "spring", stiffness: 280, damping: 24 }}
        className={cn(
          "group rounded-2xl transition-all duration-300",
          open
            ? "border border-brand-400 bg-gradient-to-br from-white via-brand-50/25 to-brand-cyan-pale/15 shadow-[0_16px_36px_-12px_rgba(37,99,235,0.14)]"
            : "border border-ui-200/80 bg-white shadow-[0_2px_12px_rgba(15,23,42,0.03)] hover:border-brand-300/80 hover:shadow-[0_10px_24px_rgba(37,99,235,0.08)]"
        )}
      >
        <h3>
          <button
            id={buttonId}
            type="button"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={onToggle}
            className="flex w-full cursor-pointer items-center justify-between gap-4 rounded-2xl p-5 text-left outline-none focus-visible:ring-2 focus-visible:ring-brand-600 md:p-6"
          >
            <div className="flex items-center gap-3.5">
              {/* Number Badge */}
              <span
                className={cn(
                  "flex size-8 shrink-0 items-center justify-center rounded-lg tabular-nums text-xs font-semibold transition-all duration-300",
                  open
                    ? "bg-brand-600 text-white shadow-xs"
                    : "bg-ui-100 text-ui-600 group-hover:bg-brand-50 group-hover:text-brand-600"
                )}
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="text-[clamp(1.02rem,1.35vw,1.25rem)] font-medium leading-snug tracking-[-0.01em] text-ink transition-colors group-hover:text-brand-600">
                {question}
              </span>
            </div>

            {/* Toggle Arrow */}
            <span
              className={cn(
                "flex size-9 shrink-0 items-center justify-center rounded-full transition-all duration-300",
                open
                  ? "bg-brand-600 text-white shadow-xs"
                  : "bg-ui-100 text-ui-500 group-hover:bg-brand-50 group-hover:text-brand-600"
              )}
            >
              <ChevronDown
                aria-hidden="true"
                className={cn(
                  "size-4 transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]",
                  open && "rotate-180"
                )}
              />
            </span>
          </button>
        </h3>

        {/* Collapsible Answer */}
        <div
          id={panelId}
          role="region"
          aria-labelledby={buttonId}
          inert={!open}
          className={cn(
            "grid transition-[grid-template-rows,opacity] duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]",
            open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          )}
        >
          <div className="overflow-hidden">
            <div className="border-t border-ui-100/90 px-5 pb-6 pt-4 md:px-6">
              <p className="max-w-[64ch] text-[clamp(0.92rem,1.05vw,1.05rem)] font-light leading-relaxed text-ui-600 sm:pl-11">
                {answer}
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.li>
  );
};

/* ---------- Main FAQ Component ---------- */

export type FaqItem = {
  question: string;
  answer: string;
};

export type FaqProps = {
  items?: FaqItem[];
  title?: string;
  titleHighlight?: string;
  subtitle?: string;
};

const Faq = ({ items, title, titleHighlight, subtitle }: FaqProps) => {
  const t = useTranslations("faq");
  const uid = useId();
  const [active, setActive] = useState<number | null>(0);
  const [shown, setShown] = useState(0);

  const resolvedItems: FaqItem[] =
    items && items.length > 0
      ? items
      : KEYS.map((key) => ({
          question: t(`items.${key}.question`),
          answer: t(`items.${key}.answer`),
        }));

  const safeShown = Math.min(shown, resolvedItems.length - 1);

  const toggle = (i: number) => {
    setActive((prev) => (prev === i ? null : i));
    setShown(i);
  };

  return (
    <section
      id="faq"
      className="relative isolate scroll-mt-24 overflow-hidden bg-gradient-to-b from-white via-ui-50/50 to-white px-4 py-16 font-hero text-ink md:px-7 md:py-24"
    >
      {/* Background ambient lighting */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute right-[10%] top-1/4 size-[480px] rounded-full bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.1),transparent_70%)] blur-3xl" />
        <div className="absolute -left-20 bottom-1/4 size-[480px] rounded-full bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.08),transparent_70%)] blur-3xl" />
      </div>

      <div className="mx-auto max-w-[1400px]">
        {/* Section Header */}
        <div className="mb-12 text-center md:mb-16">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50/90 px-3.5 py-1.5 tabular-nums text-xs font-semibold text-brand-700 shadow-2xs mb-4">
            <HelpCircle className="size-3.5 text-brand-600" />
            Clear Answers
          </span>
          <h2 className="text-balance text-[clamp(2.1rem,4.2vw,4.4rem)] font-light leading-[1.05] tracking-[-0.03em] text-ink">
            {title ?? t("title")}{" "}
            <em className="font-hero-serif text-[1.12em] font-normal italic tracking-[-0.02em] text-brand-600">
              {titleHighlight ?? t("titleHighlight")}
            </em>
          </h2>
          <p className="mx-auto mt-4 max-w-[34rem] text-[clamp(1rem,1.2vw,1.2rem)] font-light leading-relaxed text-ui-600">
            {subtitle ?? t("subtitle")}
          </p>
        </div>

        {/* 2-Column Grid: Left 3D Showcase Card + Right Accordion List */}
        <div className="grid gap-6 lg:grid-cols-[5fr_7fr] lg:items-stretch lg:gap-8">
          <HelpCard
            question={resolvedItems[safeShown]?.question ?? ""}
            activeIndex={safeShown}
          />

          <ul className="flex flex-col gap-3.5">
            {resolvedItems.map((item, i) => (
              <AccordionItem
                key={`${uid}-${i}`}
                id={`${uid}-${i}`}
                index={i}
                question={item.question}
                answer={item.answer}
                open={active === i}
                onToggle={() => toggle(i)}
              />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Faq;
