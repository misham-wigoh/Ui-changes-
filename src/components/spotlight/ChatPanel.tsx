"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useInView } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  CalendarCheck,
  Check,
  CheckCheck,
  MessageSquare,
  MoreVertical,
  Paperclip,
  Phone,
  SendHorizontal,
  Smartphone,
  Star,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { button } from "@/lib/buttonStyles";
import { usePrefersReducedMotion, useTilt } from "@/lib/useTilt";
import { CYAN, EASE, Panel, PanelTitle, ballBackground } from "./shared";

/** How long each stage of the sample conversation stays before the next one. */
const STAGE_MS = [1300, 1000, 1700, 1100, 950, 4400];
const LAST_STAGE = STAGE_MS.length - 1;

/** Clock times in the visitor's language, fixed so server and browser render the same text. */
function useClock() {
  const locale = useLocale();
  const fmt = new Intl.DateTimeFormat(locale, { hour: "numeric", minute: "2-digit", timeZone: "UTC" });
  return (h: number, m: number) => fmt.format(new Date(Date.UTC(2024, 0, 1, h, m)));
}

const AgentDot = () => (
  <span className="mb-4 size-6 shrink-0 rounded-full" style={{ background: ballBackground(CYAN) }} />
);

const Bubble = ({ me, time, children }: { me?: boolean; time?: string; children: ReactNode }) => (
  <motion.div
    layout
    initial={{ opacity: 0, y: 14, scale: 0.96 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    exit={{ opacity: 0, transition: { duration: 0.2 } }}
    transition={{ duration: 0.4, ease: EASE }}
    className={cn("flex items-end gap-2", me && "justify-end")}
  >
    {!me && <AgentDot />}
    <div className="max-w-[78%]">
      <div
        className={cn(
          "rounded-2xl px-3.5 py-2.5 text-[13px] leading-snug",
          me
            ? "rounded-br-md bg-gradient-to-br from-night-500 to-ink text-white shadow-[0_8px_16px_-10px_rgba(11,26,58,0.7)]"
            : "rounded-bl-md bg-white text-ink shadow-[0_6px_14px_-10px_rgba(11,26,58,0.5)] ring-1 ring-ink/[0.06]"
        )}
      >
        {children}
      </div>
      {time && (
        <p className={cn("mt-1 flex items-center gap-1 px-1 text-[9.5px] text-ink/45", me && "justify-end")}>
          {time}
          {me && <CheckCheck className="size-3 text-aqua-ink" />}
        </p>
      )}
    </div>
  </motion.div>
);

const Typing = () => (
  <motion.div
    layout
    initial={{ opacity: 0, y: 14, scale: 0.96 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    exit={{ opacity: 0, transition: { duration: 0.2 } }}
    transition={{ duration: 0.4, ease: EASE }}
    className="flex items-end gap-2"
  >
    <span className="size-6 shrink-0 rounded-full" style={{ background: ballBackground(CYAN) }} />
    <span
      className="flex items-center gap-1 rounded-2xl rounded-bl-md bg-white px-3.5 py-3 shadow-[0_6px_14px_-10px_rgba(11,26,58,0.5)] ring-1 ring-ink/[0.06]"
      aria-hidden="true"
    >
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="block size-1.5 rounded-full bg-ink/60"
          animate={{ y: [0, -3, 0], opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 1, repeat: Infinity, ease: "easeInOut", delay: i * 0.15 }}
        />
      ))}
    </span>
  </motion.div>
);

const ChannelChip = ({
  icon: Icon,
  label,
  className,
  delay,
}: {
  icon: typeof MessageSquare;
  label: string;
  className: string;
  delay: number;
}) => {
  const reduce = usePrefersReducedMotion();
  return (
    <motion.div
      className={cn("absolute z-20 hidden items-center gap-2 rounded-full bg-white/95 border border-brand-100 px-3.5 py-2 text-[13px] font-medium text-ui-800 shadow-[0_10px_25px_-8px_rgba(37,99,235,0.15)] backdrop-blur-md sm:flex", className)}
      animate={reduce ? undefined : { y: [0, -7, 0] }}
      transition={{ duration: 5 + delay, repeat: Infinity, ease: "easeInOut", delay }}
    >
      <Icon className="size-4 text-brand-600" />
      {label}
    </motion.div>
  );
};

const Phone3D = ({ active }: { active: boolean }) => {
  const t = useTranslations("spotlight.chat");
  const tr = useTranslations("spotlight.reach");
  const clock = useClock();
  const reduce = usePrefersReducedMotion();
  const { rotateX, rotateY, handlers } = useTilt(9, { stiffness: 90, damping: 15 });
  const [stage, setStage] = useState(0);

  // Plays the sample conversation in a loop while the panel is on screen. With reduced motion it
  // simply shows the finished conversation.
  useEffect(() => {
    if (reduce) {
      setStage(LAST_STAGE);
      return;
    }
    if (!active) return;
    const id = window.setTimeout(() => setStage((s) => (s === LAST_STAGE ? 0 : s + 1)), STAGE_MS[stage]);
    return () => window.clearTimeout(id);
  }, [stage, active, reduce]);

  return (
    <div className="relative mx-auto w-full max-w-[26rem] [perspective:1400px]" {...handlers}>
      {/* Rings behind the phone */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="absolute rounded-full border border-brand-400/25"
            style={{ width: `${70 + i * 28}%`, aspectRatio: "1 / 1" }}
            animate={reduce ? undefined : { scale: [1, 1.05, 1], opacity: [0.7, 1, 0.7] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: i * 0.8 }}
          />
        ))}
      </div>

      <ChannelChip icon={MessageSquare} label={t("channels.web")} className="left-0 top-[16%]" delay={0} />
      <ChannelChip icon={Phone} label={t("channels.voice")} className="right-0 top-[40%]" delay={0.9} />
      <ChannelChip icon={Smartphone} label={t("channels.messages")} className="bottom-[14%] left-[2%]" delay={1.6} />

      <motion.div
        style={{ rotateX: reduce ? 4 : rotateX, rotateY: reduce ? -6 : rotateY }}
        className="relative mx-auto aspect-[9/18] w-[min(100%,19rem)] rounded-[2.6rem] bg-ui-950 p-2 shadow-[0_30px_70px_-20px_rgba(15,23,42,0.25)] ring-1 ring-ui-900/10 [transform-style:preserve-3d]"
      >
        <div role="img" aria-label={t("alt")} className="flex h-full flex-col overflow-hidden rounded-[2.1rem] bg-white">
          {/* Status bar */}
          <div className="relative flex items-center justify-between px-6 pt-3 text-[10px] font-semibold text-ink" aria-hidden="true">
            <span>9:41</span>
            <span className="absolute left-1/2 top-2 h-[15px] w-[60px] -translate-x-1/2 rounded-full bg-night-800" />
            <span className="flex items-center gap-1">
              <span className="flex items-end gap-px">
                {[4, 6, 8, 10].map((h) => (
                  <span key={h} className="w-[2px] rounded-[1px] bg-ink" style={{ height: h }} />
                ))}
              </span>
              <span className="h-[9px] w-[16px] rounded-[3px] border border-ink/60 p-px">
                <span className="block h-full w-3/4 rounded-[1.5px] bg-ink" />
              </span>
            </span>
          </div>

          {/* Header */}
          <div className="flex items-center gap-3 border-b border-ink/10 px-4 pb-3 pt-3">
            <span className="relative shrink-0">
              <span className="block size-9 rounded-full" style={{ background: ballBackground(CYAN) }} />
              <span className="absolute -bottom-px -right-px size-3 rounded-full bg-marble-mint ring-2 ring-white" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="flex items-center gap-1 truncate text-[13px] font-semibold text-ink">
                {t("agent")}
                <BadgeCheck className="size-3.5 shrink-0 fill-aqua text-white" />
              </p>
              <p className="text-[11px] text-ink/60">{t("online")} · {t("replies")}</p>
            </div>
            <Phone className="size-4 text-ink/45" aria-hidden="true" />
            <MoreVertical className="size-4 text-ink/45" aria-hidden="true" />
          </div>

          {/* Conversation */}
          <div
            className="flex flex-1 flex-col justify-end gap-2.5 overflow-hidden bg-gradient-to-b from-ui-50 to-mist-deep px-3 pb-3 pt-3 [mask-image:linear-gradient(to_bottom,transparent,#000_16%)]"
            aria-hidden="true"
          >
            {/* Business intro */}
            <motion.div
              layout="position"
              className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-[0_10px_20px_-14px_rgba(11,26,58,0.55)] ring-1 ring-ink/[0.06]"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-marble-pink to-marble-violet text-[13px] font-bold text-white">
                SS
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[12.5px] font-semibold text-ink">{tr("business")}</span>
                <span className="block truncate text-[10.5px] text-ink/55">{tr("category")}</span>
                <span className="mt-0.5 flex items-center gap-1 text-[10.5px] text-ink/70">
                  <Star className="size-3 fill-marble-amber text-marble-amber" />
                  <span className="font-semibold">4.9</span>
                  <span className="text-ink/45">· {t("reviews")}</span>
                </span>
              </span>
            </motion.div>

            <motion.p layout="position" className="mx-auto rounded-full bg-ink/[0.07] px-2.5 py-0.5 text-[10px] text-ink/55">
              {t("today")}
            </motion.p>

            <motion.div layout="position" className="flex flex-col gap-2">
              <div className="flex items-end gap-2">
                <AgentDot />
                <div className="max-w-[78%]">
                  <div className="rounded-2xl rounded-bl-md bg-white px-3.5 py-2.5 text-[13px] leading-snug text-ink shadow-[0_6px_14px_-10px_rgba(11,26,58,0.5)] ring-1 ring-ink/[0.06]">
                    {t("greeting")}
                  </div>
                  <p className="mt-1 px-1 text-[9.5px] text-ink/45">{clock(17, 27)}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5 pl-8">
                {(["chipBook", "chipPrices", "chipHours"] as const).map((k) => (
                  <span
                    key={k}
                    className="rounded-full border border-aqua-ink/40 bg-white/70 px-2.5 py-1 text-[11px] font-medium text-aqua-deep"
                  >
                    {t(k)}
                  </span>
                ))}
              </div>
            </motion.div>

            <AnimatePresence mode="popLayout" initial={false}>
              <Bubble key="m1" me time={clock(17, 28)}>{t("msg1")}</Bubble>
              {stage === 1 && <Typing key="t1" />}
              {stage >= 2 && <Bubble key="a1" time={clock(17, 28)}>{t("msg2")}</Bubble>}
              {stage >= 3 && <Bubble key="m2" me time={clock(17, 29)}>{t("msg3")}</Bubble>}
              {stage === 4 && <Typing key="t2" />}
              {stage >= 5 && (
                <motion.div
                  key="booked"
                  layout
                  initial={{ opacity: 0, y: 14, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, transition: { duration: 0.2 } }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="rounded-2xl bg-white p-3 shadow-[0_12px_22px_-12px_rgba(7,20,46,0.5)] ring-1 ring-ink/10"
                >
                  <div className="flex items-center gap-3">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-aqua text-ink-deep">
                      <CalendarCheck className="size-5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[13px] font-semibold text-ink">{t("booked")}</span>
                      <span className="block text-[12px] text-ink/60">{t("bookedWhen")}</span>
                    </span>
                    <span className="flex size-6 items-center justify-center rounded-full bg-marble-mint text-mint-ink">
                      <Check className="size-3.5" strokeWidth={3.2} />
                    </span>
                  </div>
                  <div className="mt-2.5 flex items-center justify-between rounded-xl bg-mist px-3 py-2 text-[11.5px] text-ink/75">
                    <span>{t("service")}</span>
                    <span className="font-semibold text-aqua-deep">{t("addCal")}</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Input */}
          <div className="flex items-center gap-2 border-t border-ink/[0.06] bg-white px-3 pb-4 pt-2.5" aria-hidden="true">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-mist text-ink/50">
              <Paperclip className="size-4" />
            </span>
            <div className="flex-1 rounded-full bg-mist px-4 py-2.5 text-[12px] text-ink/45">{t("input")}</div>
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-aqua text-ink-deep">
              <SendHorizontal className="size-4" />
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const ChatPanel = () => {
  const t = useTranslations("spotlight.chat");
  const ref = useRef<HTMLDivElement>(null);
  const active = useInView(ref, { amount: 0.3 });

  return (
    <Panel
      background="linear-gradient(135deg, #ffffff 0%, var(--color-ui-50) 45%, var(--color-brand-50) 100%)"
      className="border border-brand-100 shadow-[0_20px_60px_-15px_rgba(37,99,235,0.08)] ring-0"
    >
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(50%_55%_at_78%_45%,rgba(56,189,248,0.16),transparent_70%)]" />
      <div className="absolute -left-20 -bottom-20 h-72 w-72 rounded-full bg-brand-500/10 blur-3xl pointer-events-none" />
      <div ref={ref} className="grid items-center gap-12 px-6 py-12 md:px-10 md:py-16 lg:grid-cols-[1fr_1fr] lg:gap-8 lg:px-16 lg:py-20">
        <div className="max-w-[34rem]">
          <PanelTitle className="text-ink">{t("title")}</PanelTitle>
          <p className="mt-6 text-[clamp(1rem,1.2vw,1.2rem)] font-light leading-relaxed text-ui-600">{t("desc")}</p>
          <Link
            href="/products/conversations"
            className={cn("group mt-8", button.primary)}
          >
            {t("cta")}
            <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <Phone3D active={active} />
      </div>
    </Panel>
  );
};

export default ChatPanel;
