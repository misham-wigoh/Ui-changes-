"use client";

import { useEffect, useRef, useState, type ComponentType } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BarChart3, Bot, Check, MapPin, MessageCircle, Send, Share2, Star, Users, Zap } from "lucide-react";
import { useTranslations } from "next-intl";
import { button } from "@/lib/buttonStyles";
import { palette, tone } from "@/lib/palette";
import { usePrefersReducedMotion } from "@/lib/useTilt";
import { ballBackground } from "@/components/spotlight/shared";

/* ───────────────────────────── The sky ─────────────────────────────
   Soft clouds drawn on a canvas: each is many rotated, scaled copies of one radial "puff",
   stamped once into its own small canvas. They drift sideways and shift with scroll at
   different depths, so the sky has parallax. It only animates while on screen, and is drawn
   once for visitors who prefer reduced motion. Light palette: pale blue fading to white. */

/** The sky colours live in globals.css (--color-sky-top / --color-sky-bottom). */
const SKY_TOP = "var(--color-sky-top)";
const SKY_BOTTOM = "var(--color-sky-bottom)";

const rnd = (a: number, b: number) => Math.random() * (b - a) + a;

function makePuff() {
  const c = document.createElement("canvas");
  c.width = c.height = 70;
  const ctx = c.getContext("2d")!;
  const g = ctx.createRadialGradient(35, 35, 0, 35, 35, 35);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.45, "rgba(255,255,255,0.55)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 70, 70);
  return c;
}

function makeCloud(puff: HTMLCanvasElement) {
  const cv = document.createElement("canvas");
  const ctx = cv.getContext("2d")!;
  const W = (cv.width = Math.round(rnd(400, 700)));
  const H = (cv.height = Math.round(rnd(200, 260)));
  const w = puff.width;
  const h = puff.height;
  const hw = w / 2;
  const hh = h / 2;
  const max = 2.5;
  let n = Math.ceil(rnd(20, 90));
  while (n--) {
    const s = rnd(0.4, max);
    ctx.globalAlpha = Math.max(0, Math.random() - 0.2);
    ctx.translate(rnd(hw, W - w * max * 1.3), rnd(hh + hh / 4, H - h * max));
    ctx.scale(s, rnd(s - 0.3, s));
    ctx.translate(hw, hh);
    ctx.rotate(rnd(0, Math.PI / 2));
    ctx.drawImage(puff, -hw, -hh);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
  }
  return cv;
}

type Cloud = { img: HTMLCanvasElement; x: number; y: number; w: number; h: number; d: number; a: number; sp: number };

function startSky(canvas: HTMLCanvasElement, reduce: boolean) {
  const host = canvas.parentElement as HTMLElement;
  const ctx = canvas.getContext("2d")!;
  const puff = makePuff();
  // A canvas cannot read var(), so resolve the sky tokens once up front.
  const rootStyle = getComputedStyle(document.documentElement);
  const skyTop = rootStyle.getPropertyValue("--color-sky-top").trim() || "transparent";
  const skyBottom = rootStyle.getPropertyValue("--color-sky-bottom").trim() || "transparent";
  let W = 0;
  let H = 0;
  let dpr = 1;
  let clouds: Cloud[] = [];
  let y = 0;
  let visible = true;
  let raf = 0;
  const DAMP = 40;

  const build = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = host.clientWidth;
    H = host.clientHeight;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    const count = Math.max(14, Math.floor((W * H) / (360 * 210)));
    // Spread the clouds evenly: each new one takes the best of ten random candidates.
    const placed: [number, number][] = [];
    clouds = [];
    for (let i = 0; i < count; i++) {
      let best: [number, number] = [Math.random() * W, Math.random() * H];
      if (placed.length) {
        let bd = 0;
        for (let k = 0; k < 10; k++) {
          const c: [number, number] = [Math.random() * W, Math.random() * H];
          let m = Infinity;
          for (const p of placed) m = Math.min(m, (p[0] - c[0]) ** 2 + (p[1] - c[1]) ** 2);
          if (m > bd) {
            bd = m;
            best = c;
          }
        }
      }
      placed.push(best);
      const d = rnd(0.4, 1.2);
      const img = makeCloud(puff);
      clouds.push({ img, x: best[0], y: best[1], w: img.width, h: img.height, d, a: d < 0.8 ? 0.9 : Math.min(d + 0.08, 1), sp: d * rnd(0.2, 0.4) });
    }
    clouds.sort((a, b) => a.d - b.d);
  };

  const target = () => {
    const r = host.getBoundingClientRect();
    return Math.max(-H, Math.min(H * 2, -r.top));
  };

  const draw = () => {
    y += (-target() - y) / DAMP;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, skyTop);
    g.addColorStop(1, skyBottom);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
    for (const c of clouds) {
      ctx.save();
      ctx.globalAlpha = c.a;
      const cx = c.x + c.w / 2;
      const cy = c.y + c.h / 2;
      ctx.translate(cx, cy);
      ctx.scale(c.d, c.d);
      ctx.translate(0, y);
      ctx.translate(-cx, -cy);
      ctx.drawImage(c.img, c.x, c.y, c.w, c.h);
      if (!reduce) c.x = c.x * c.d > -c.w ? c.x - c.sp : W + c.w * 2;
      ctx.restore();
    }
  };

  const loop = () => {
    draw();
    raf = visible && !reduce ? requestAnimationFrame(loop) : 0;
  };

  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible && !raf) loop();
  });
  io.observe(host);

  let rt: number;
  const onResize = () => {
    window.clearTimeout(rt);
    rt = window.setTimeout(() => {
      build();
      y = -target();
      draw();
    }, 150);
  };
  window.addEventListener("resize", onResize);

  build();
  y = -target();
  loop();

  return () => {
    cancelAnimationFrame(raf);
    io.disconnect();
    window.clearTimeout(rt);
    window.removeEventListener("resize", onResize);
  };
}

/* ───────────────────────────── The phones ───────────────────────────── */

const Phone = ({ className, children }: { className: string; children: React.ReactNode }) => (
  <div
    className={`absolute h-[610px] w-[300px] rounded-[46px] bg-device-bezel p-3 shadow-[0_30px_60px_rgba(7,20,46,0.28),inset_0_0_0_2px_var(--color-device-bezel-edge)] ${className}`}
  >
    <div className="relative flex h-full w-full flex-col overflow-hidden rounded-[36px] bg-device-light text-ink">
      <span className="absolute left-1/2 top-2.5 z-[3] h-[26px] w-[90px] -translate-x-1/2 rounded-full bg-device-bezel" />
      <div className="flex justify-between px-[22px] pt-3.5 text-[12px] font-semibold">
        <span>9:41</span>
        <span className="flex items-center gap-1" aria-hidden="true">
          <i className="flex items-end gap-px">
            {[4, 6, 8, 10].map((h) => (
              <b key={h} className="w-[2px] rounded-[1px] bg-ink" style={{ height: h }} />
            ))}
          </i>
          <i className="h-[9px] w-[16px] rounded-[3px] border border-ink/60 p-px">
            <b className="block h-full w-3/4 rounded-[1.5px] bg-ink" />
          </i>
        </span>
      </div>
      {children}
    </div>
  </div>
);

const Bubble = ({ me, children }: { me?: boolean; children: React.ReactNode }) => (
  <motion.div
    layout
    initial={{ opacity: 0, y: 8, scale: 0.96 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    exit={{ opacity: 0, transition: { duration: 0.15 } }}
    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
    className={
      me
        ? "max-w-[84%] self-end rounded-2xl rounded-br-[4px] bg-ink px-3 py-2 text-white"
        : "max-w-[84%] self-start rounded-2xl rounded-bl-[4px] bg-white px-3 py-2 shadow-[0_2px_8px_rgba(0,0,0,0.06)]"
    }
  >
    {children}
  </motion.div>
);

const CHAT_STAGE_MS = [1000, 750, 1200, 950, 750, 1400, 3200];

const ACTIVITY_SLIDES = [
  {
    chipKey: "reviews" as const,
    title: "5-star review answered",
    meta: "Reviews",
    count: "48",
    bars: [40, 65, 50, 85, 70, 100, 60],
  },
  {
    chipKey: "conversations" as const,
    title: "New lead booked a call",
    meta: "Conversations",
    count: "54",
    bars: [55, 45, 75, 65, 95, 80, 85],
  },
  {
    chipKey: "localSeo" as const,
    title: "Listings synced (100+ sites)",
    meta: "Local SEO",
    count: "62",
    bars: [45, 70, 80, 60, 85, 90, 100],
  },
  {
    chipKey: "social" as const,
    title: "Friday post auto-scheduled",
    meta: "Social",
    count: "58",
    bars: [60, 55, 85, 95, 65, 75, 90],
  },
];

type FeatureBubbleItem = {
  label: string;
  subtitle: string;
  icon: ComponentType<{ className?: string; strokeWidth?: number }>;
  iconBg: string;
  subtitleColor: string;
  side: "left" | "right";
  positionClass: string;
  floatY: number;
  duration: number;
  delay: number;
};

const FEATURE_BUBBLES: FeatureBubbleItem[] = [
  {
    label: "Reviews",
    subtitle: "4.9★ Auto-Growth",
    icon: Star,
    iconBg: "bg-brand-amber",
    subtitleColor: "text-tone-amber",
    side: "left",
    positionClass: "left-6 top-[10%] xl:left-[11%]",
    floatY: -9,
    duration: 4.8,
    delay: 0.1,
  },
  {
    label: "AI Chatbot",
    subtitle: "24/7 Instant Replies",
    icon: Bot,
    iconBg: "bg-brand-blue",
    subtitleColor: "text-brand-emerald",
    side: "right",
    positionClass: "right-3 top-[17%] xl:right-[5%]",
    floatY: -11,
    duration: 5.2,
    delay: 0.25,
  },
  {
    label: "Local SEO",
    subtitle: "#1 Maps Ranking",
    icon: MapPin,
    iconBg: "bg-brand-sky",
    subtitleColor: "text-tone-sky",
    side: "left",
    positionClass: "left-3 top-[35%] xl:left-[4%]",
    floatY: -10,
    duration: 5.5,
    delay: 0.35,
  },
  {
    label: "Social",
    subtitle: "Auto-Scheduled",
    icon: Share2,
    iconBg: "bg-brand-violet",
    subtitleColor: "text-brand-violet",
    side: "right",
    positionClass: "right-6 top-[43%] xl:right-[10%]",
    floatY: -9,
    duration: 4.9,
    delay: 0.2,
  },
  {
    label: "Free CRM",
    subtitle: "Unified Pipeline",
    icon: Users,
    iconBg: "bg-brand-emerald",
    subtitleColor: "text-brand-emerald",
    side: "left",
    positionClass: "left-5 top-[52%] xl:left-[7%]",
    floatY: -12,
    duration: 5.8,
    delay: 0.45,
  },
  {
    label: "WhatsApp AI",
    subtitle: "Smart Campaigns",
    icon: MessageCircle,
    iconBg: "bg-brand-green",
    subtitleColor: "text-brand-green",
    side: "right",
    positionClass: "right-2 top-[63%] xl:right-[4%]",
    floatY: -10,
    duration: 5.4,
    delay: 0.3,
  },
  {
    label: "Analytics",
    subtitle: "Real-Time ROI",
    icon: BarChart3,
    iconBg: "bg-brand-indigo",
    subtitleColor: "text-brand-indigo",
    side: "left",
    positionClass: "left-2 top-[69%] xl:left-[2%]",
    floatY: -8,
    duration: 4.6,
    delay: 0.15,
  },
];

const FloatingIconBubble = ({ item, index, floating }: { item: FeatureBubbleItem; index: number; floating?: boolean }) => {
  const reduce = usePrefersReducedMotion();
  const Icon = item.icon;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.88, y: 14 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.2 + index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className={floating ? `pointer-events-auto absolute hidden xl:block ${item.positionClass}` : ""}
    >
      <motion.div
        animate={
          reduce
            ? undefined
            : {
              y: [0, item.floatY, 0],
              x: floating ? [0, item.side === "left" ? 4 : -4, 0] : 0,
            }
        }
        transition={{
          duration: item.duration,
          repeat: Infinity,
          ease: "easeInOut",
          delay: item.delay,
        }}
        whileHover={reduce ? undefined : { scale: 1.05, y: -3 }}
        className="flex items-center gap-3 rounded-full border border-ui-100 bg-white/95 py-2 pl-2.5 pr-4 shadow-[0_14px_34px_-10px_rgba(7,20,46,0.16),0_2px_8px_rgba(7,20,46,0.05)] backdrop-blur-md"
      >
        <span
          className={`flex size-10 shrink-0 items-center justify-center rounded-[12px] text-white shadow-sm ${item.iconBg}`}
          aria-hidden="true"
        >
          <Icon className="size-5" strokeWidth={2.1} />
        </span>
        <div className="flex flex-col text-left leading-tight">
          <span className="whitespace-nowrap text-[14px] font-bold tracking-[-0.01em] text-ink">
            {item.label}
          </span>
          <span className={`mt-0.5 whitespace-nowrap text-[12px] font-medium ${item.subtitleColor}`}>
            {item.subtitle}
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
};

const Hero = () => {
  const t = useTranslations();
  const skyRef = useRef<HTMLCanvasElement>(null);
  const reduce = usePrefersReducedMotion();
  const [chatStage, setChatStage] = useState(6);
  const [activityIdx, setActivityIdx] = useState(0);

  useEffect(() => {
    const canvas = skyRef.current;
    if (!canvas) return;
    return startSky(canvas, window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (reduce) {
      setChatStage(6);
      return;
    }
    const id = window.setTimeout(
      () => setChatStage((s) => (s >= CHAT_STAGE_MS.length - 1 ? 0 : s + 1)),
      CHAT_STAGE_MS[chatStage]
    );
    return () => window.clearTimeout(id);
  }, [chatStage, reduce]);

  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(
      () => setActivityIdx((i) => (i + 1) % ACTIVITY_SLIDES.length),
      2800
    );
    return () => window.clearInterval(id);
  }, [reduce]);

  const currentActivity = ACTIVITY_SLIDES[activityIdx];

  // The last word of the headline gets the italic serif accent used across the site.
  const second = `${t("hero.mainHeading.line2")} ${t("hero.mainHeading.ai")} ${t("hero.mainHeading.line3")}`.split(" ");
  const accent = second.pop();
  const chips: { key: "conversations" | "reviews" | "localSeo" | "social"; tone: Parameters<typeof tone>[0] }[] = [
    { key: "conversations", tone: "sky" },
    { key: "reviews", tone: "amber" },
    { key: "localSeo", tone: "blue" },
    { key: "social", tone: "violet" },
  ];

  return (
    <section id="home" className="relative font-hero text-ink">
      {/* Full bleed: the sky runs edge to edge and up behind the fixed header */}
      <div className="relative overflow-hidden">
        {/* The sky */}
        <div aria-hidden="true" className="absolute inset-0" style={{ background: `linear-gradient(180deg, ${SKY_TOP}, ${SKY_BOTTOM})` }}>
          <canvas ref={skyRef} className="absolute inset-0 block h-full w-full" />
        </div>

        {/* Floating animated icon bubbles on the left and right sides near the heading */}
        <div className="pointer-events-none absolute inset-0 z-[3] mx-auto max-w-[1260px]" aria-label="Platform capabilities">
          {FEATURE_BUBBLES.map((item, i) => (
            <FloatingIconBubble key={item.label} item={item} index={i} floating />
          ))}
        </div>

        <div className="relative z-[2] mx-auto flex max-w-[1220px] flex-col items-center gap-8 px-5 pt-28 md:gap-12 md:px-10 md:pt-[10.5rem] lg:pt-[12rem]">
          <div className="flex flex-col items-center gap-4 text-center">
            <h1
              className="hero-fade-up max-w-[15em] text-balance text-[clamp(2.4rem,5.4vw,5.2rem)] font-medium leading-[1.04] tracking-[-0.04em]"
              style={{ animationDelay: "0.2s" }}
            >
              {t("hero.mainHeading.line1")} {second.join(" ")}{" "}
              <em className="font-hero-serif text-[1.12em] font-normal italic tracking-[-0.02em] text-tone-blue">{accent}</em>
            </h1>

            <p className="hero-fade-up max-w-[34rem] text-[clamp(1.05rem,1.5vw,1.25rem)] text-ink/70" style={{ animationDelay: "0.4s" }}>
              {t("hero.tagline")}
            </p>

            <div className="hero-fade-up mt-1 flex flex-col gap-3 sm:flex-row sm:gap-4" style={{ animationDelay: "0.6s" }}>
              <a
                href="tel:+919677331991"
                className={button.primary}
              >
                <Zap className="size-[18px]" aria-hidden="true" />
                {t("hero.cta.getStarted")}
              </a>
              <button
                type="button"
                onClick={() => window.open("https://dashboard.aimarketingtechnology.com", "_blank")}
                className={button.secondary}
              >
                {t("hero.cta.signupFree")}
              </button>
            </div>

            {/* Compact animated icon bubbles for mobile/tablet/small laptop screens */}
            <div className="mt-2 flex flex-wrap items-center justify-center gap-2.5 xl:hidden">
              {FEATURE_BUBBLES.map((item, i) => (
                <FloatingIconBubble key={item.label} item={item} index={i} />
              ))}
            </div>
          </div>

          {/* Two phones peeking up from the bottom edge, cut off by it. The stage is a fixed
              800 × 520 and scales down on small screens. */}
          <div
            role="img"
            aria-label={t("spotlight.chat.alt")}
            className="hero-fade-up relative h-[240px] w-full overflow-hidden sm:h-[364px] lg:h-[520px]"
            style={{ animationDelay: "0.8s" }}
          >
            <div className="absolute left-1/2 top-0 h-[520px] w-[800px] -translate-x-1/2 origin-top scale-[0.45] sm:scale-[0.7] lg:scale-100">
              {/* Chat */}
              <Phone className="left-20 top-[30px] z-[2] -rotate-6">
                <div className="flex items-center gap-2.5 border-b border-ink/[0.07] px-4 pb-3 pt-[26px]">
                  <span className="size-[30px] shrink-0 rounded-full" style={{ background: ballBackground(palette.aqua) }} />
                  <div>
                    <p className="text-[13px] font-semibold">{t("spotlight.chat.agent")}</p>
                    <p className="flex items-center gap-1.5 text-[11px] text-device-online"><i className="size-1.5 rounded-full bg-device-online" />{t("spotlight.chat.online")}</p>
                  </div>
                </div>
                <div className="flex flex-1 flex-col gap-2 overflow-hidden p-3 pb-16 text-[11.5px] font-medium leading-snug">
                  <AnimatePresence initial={false}>
                    {chatStage >= 0 && <Bubble key="m1" me>{t("spotlight.chat.msg1")}</Bubble>}
                    {chatStage === 1 && (
                      <motion.div
                        key="t1"
                        layout
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="flex w-fit items-center gap-1 self-start rounded-2xl rounded-bl-[4px] bg-white px-3 py-2.5 shadow-[0_2px_8px_rgba(0,0,0,0.06)]"
                        aria-hidden="true"
                      >
                        {[0, 1, 2].map((i) => (
                          <i
                            key={i}
                            className="size-1.5 animate-pulse rounded-full bg-ink/40 motion-reduce:animate-none"
                            style={{ animationDelay: `${i * 0.2}s` }}
                          />
                        ))}
                      </motion.div>
                    )}
                    {chatStage >= 2 && <Bubble key="m2">{t("spotlight.chat.msg2")}</Bubble>}
                    {chatStage >= 3 && <Bubble key="m3" me>{t("spotlight.chat.msg3")}</Bubble>}
                    {chatStage === 4 && (
                      <motion.div
                        key="t2"
                        layout
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="flex w-fit items-center gap-1 self-start rounded-2xl rounded-bl-[4px] bg-white px-3 py-2.5 shadow-[0_2px_8px_rgba(0,0,0,0.06)]"
                        aria-hidden="true"
                      >
                        {[0, 1, 2].map((i) => (
                          <i
                            key={i}
                            className="size-1.5 animate-pulse rounded-full bg-ink/40 motion-reduce:animate-none"
                            style={{ animationDelay: `${i * 0.2}s` }}
                          />
                        ))}
                      </motion.div>
                    )}
                    {chatStage >= 5 && (
                      <motion.div
                        key="booked"
                        layout
                        initial={{ opacity: 0, y: 8, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="w-[88%] self-start rounded-2xl rounded-bl-[4px] border border-brand-200/80 bg-white p-2.5 shadow-[0_4px_12px_rgba(37,99,235,0.1)]"
                      >
                        <div className="flex items-center gap-2">
                          <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-emerald text-white">
                            <Check className="size-3" strokeWidth={3} />
                          </span>
                          <span className="text-[11.5px] font-bold text-ink">{t("spotlight.chat.booked")}</span>
                        </div>
                        <p className="mt-1 pl-7 text-[10.5px] font-medium text-brand-blue">{t("spotlight.chat.bookedWhen")}</p>
                        <p className="pl-7 text-[10px] text-ink/55">{t("spotlight.chat.service")}</p>
                      </motion.div>
                    )}
                    {chatStage >= 6 && <Bubble key="m4" me>Awesome, thank you!</Bubble>}
                  </AnimatePresence>
                </div>
                <div className="m-2.5 flex items-center justify-between rounded-[20px] bg-white py-2 pl-3 pr-2 text-[12px] text-ink/40 shadow-[0_2px_10px_rgba(0,0,0,0.08)]">
                  {t("spotlight.chat.input")}
                  <span className="flex size-[26px] items-center justify-center rounded-full bg-aqua text-ink-deep">
                    <Send className="size-3" />
                  </span>
                </div>
              </Phone>

              {/* Home */}
              <Phone className="right-20 top-[60px] rotate-6">
                <div className="flex flex-col gap-3 px-4 pb-4 pt-[30px]">
                  <div>
                    <p className="text-[12px] text-ink/55">{t("meetAimt.phone.greeting")}</p>
                    <p className="font-hero-serif text-[2.2rem] italic leading-none">{t("meetAimt.phone.title")}</p>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {chips.map((c) => {
                      const isActive = c.key === currentActivity.chipKey;
                      return (
                        <span
                          key={c.key}
                          className={`flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-[11px] transition-all duration-300 ${
                            isActive
                              ? "bg-ink text-white shadow-[0_4px_10px_rgba(7,20,46,0.2)] scale-[1.03]"
                              : "bg-white text-ink shadow-[0_2px_6px_rgba(0,0,0,0.06)]"
                          }`}
                        >
                          <i className="size-1.5 rounded-full" style={{ backgroundColor: tone(c.tone).accent }} />
                          {t(`products.items.${c.key}.title`)}
                        </span>
                      );
                    })}
                  </div>
                  <div className="rounded-2xl bg-tone-blue p-3 text-[12px] leading-snug text-white">
                    <p className="font-semibold">{t("meetAimt.phone.week")}</p>
                    <p className="mt-0.5 text-[1.6rem] font-semibold leading-none">{currentActivity.count}</p>
                    <div className="mt-2.5 flex h-[54px] items-end gap-[5px]" aria-hidden="true">
                      {currentActivity.bars.map((h, i) => (
                        <motion.i
                          key={i}
                          animate={{ height: `${h}%` }}
                          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                          className="flex-1 rounded bg-white/75"
                        />
                      ))}
                    </div>
                  </div>
                  <div className="overflow-hidden rounded-2xl bg-ink p-3 text-[12px] leading-snug text-white">
                    <p className="font-semibold">{t("meetAimt.phone.handled")}</p>
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div
                        key={currentActivity.chipKey}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <p className="mt-1 truncate text-white/90">{currentActivity.title}</p>
                        <p className="flex items-center gap-1 text-white/60">
                          {currentActivity.meta}
                          <Check className="size-3 text-marble-mint" strokeWidth={3} />
                        </p>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </Phone>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
