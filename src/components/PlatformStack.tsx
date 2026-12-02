"use client";

import { useEffect, useState, type ComponentType, type PointerEvent, type ReactNode } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";
import { Bot, Mail, MapPin, MessageCircle, MessageSquare, Share2, Star, Users } from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { usePrefersReducedMotion } from "@/lib/useTilt";
import { Globe } from "@/components/spotlight/shared";

const EASE = [0.16, 1, 0.3, 1] as const;

/** Rounded-square solid colored icon badge matching the Hero & HowItWorks sections. */
const IconBadge = ({
  icon: Icon,
  iconBg,
  size = 40,
  className,
}: {
  icon: ComponentType<{ className?: string; strokeWidth?: number }>;
  iconBg: string;
  size?: number;
  className?: string;
}) => (
  <span
    className={cn("flex shrink-0 items-center justify-center rounded-[12px] text-white shadow-sm", iconBg, className)}
    style={{ width: size, height: size }}
    aria-hidden="true"
  >
    <Icon className="size-[52%]" strokeWidth={2.2} />
  </span>
);

/** Scroll-in wrapper: cards tip up out of the page in 3D. */
const Card = ({
  className,
  delay = 0,
  children,
  ...rest
}: {
  className?: string;
  delay?: number;
  children: ReactNode;
} & Omit<React.ComponentProps<typeof motion.div>, "children" | "className">) => (
  <motion.div
    initial={{ opacity: 0, y: 48, rotateX: 14 }}
    whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.9, ease: EASE, delay }}
    className={cn(
      "relative isolate overflow-hidden rounded-[28px] shadow-[0_18px_40px_-20px_rgba(7,20,46,0.35)]",
      className
    )}
    {...rest}
  >
    {children}
  </motion.div>
);

/* ---------- Dark card: three glass layers in a tilting 3D stack ---------- */

const LAYER_VARIANTS: Variants[] = [
  { rest: { z: -70, y: 0 }, spread: { z: -150, y: -26 } },
  { rest: { z: -35, y: 0 }, spread: { z: -55, y: -6 } },
  { rest: { z: 0, y: 0 }, spread: { z: 45, y: 22 } },
];

const DarkCard = () => {
  const t = useTranslations("platform");
  const reduce = usePrefersReducedMotion();
  const [hovered, setHovered] = useState(false);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-26, -2]), { stiffness: 110, damping: 16 });
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [22, -2]), { stiffness: 110, damping: 16 });

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  const layers = [
    { label: t("stack.layers.listings"), pos: "left-0 top-0", dim: "opacity-55" },
    { label: t("stack.layers.reviews"), pos: "left-[5%] top-[30%]", dim: "opacity-80" },
    { label: t("stack.layers.leads"), pos: "left-[10%] top-[60%]", dim: "" },
  ];

  return (
    <Card
      className="min-h-[30rem] bg-night-950 text-white md:col-span-2 lg:row-span-2 lg:min-h-0"
      onPointerMove={onMove}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => {
        setHovered(false);
        mx.set(0);
        my.set(0);
      }}
    >
      {/* Glow */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(55%_45%_at_78%_12%,rgba(34,211,238,0.2),transparent_70%),radial-gradient(40%_35%_at_15%_60%,rgba(59,130,246,0.12),transparent_70%)]" />

      <Globe variant="night" className="top-[72%] lg:top-[74%]" />

      {/* 3D scene */}
      <div className="absolute inset-x-0 top-[6%] h-[58%] [perspective:1100px]">
        <motion.div
          className="absolute left-[10%] top-[6%] h-[88%] w-[62%] [transform-style:preserve-3d]"
          style={{ rotateX: reduce ? 10 : rotateX, rotateY: reduce ? -14 : rotateY, rotateZ: -3 }}
          animate={hovered ? "spread" : "rest"}
        >
          {layers.map((layer, i) => (
            <motion.div
              key={layer.label}
              variants={LAYER_VARIANTS[i]}
              transition={{ type: "spring", stiffness: 140, damping: 18 }}
              className={cn("absolute h-[40%] w-[84%] [transform-style:preserve-3d]", layer.pos)}
            >
              <motion.div
                className="flex h-full w-full flex-col justify-between rounded-2xl border border-white/15 bg-white/[0.05] p-4 shadow-[0_20px_40px_-12px_rgba(0,0,0,0.7)] backdrop-blur-sm lg:p-5"
                animate={reduce ? undefined : { y: [0, -9, 0] }}
                transition={{ duration: 5 + i, repeat: Infinity, ease: "easeInOut", delay: i * 0.6 }}
              >
                <span
                  className={cn(
                    "text-[clamp(1.5rem,3.1vw,3.2rem)] font-extrabold leading-none tracking-[-0.04em] text-aqua-pale",
                    layer.dim
                  )}
                  style={{ textShadow: "0 0 28px rgba(34,211,238,0.45)" }}
                >
                  {layer.label}
                </span>
                {i === 2 && (
                  <span className="tabular-nums text-[10px] uppercase tracking-[0.12em] text-aqua-pale/80 lg:text-xs">
                    {t("stack.chips")}
                  </span>
                )}
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Copy */}
      <div className="absolute inset-x-0 bottom-0 p-6 lg:p-9">
        <p className="flex items-center gap-2 tabular-nums text-[11px] uppercase tracking-[0.2em] text-white/60">
          <span className="h-1.5 w-1.5 rounded-full bg-aqua" />
          {t("stack.label")}
        </p>
        <h3 className="mt-3 text-[clamp(1.4rem,2.1vw,2.2rem)] font-bold leading-tight tracking-[-0.02em]">{t("stack.title")}</h3>
        <p className="mt-2 max-w-[30rem] text-[clamp(0.9rem,1.05vw,1.1rem)] leading-relaxed text-white/80">
          {t("stack.desc")}
        </p>
      </div>
    </Card>
  );
};

/* ---------- Beige card: glossy balls that fan out on hover ---------- */

const DIRECTORY_ICONS = [
  { id: "seo", icon: MapPin, iconBg: "bg-brand-sky" },
  { id: "reviews", icon: Star, iconBg: "bg-brand-amber" },
  { id: "social", icon: Share2, iconBg: "bg-brand-violet" },
  { id: "email", icon: Mail, iconBg: "bg-brand-rose" },
  { id: "crm", icon: Users, iconBg: "bg-brand-emerald" },
] as const;

const DirectoriesCard = () => {
  const t = useTranslations("platform");
  const reduce = usePrefersReducedMotion();

  return (
    <Card delay={0.1} className="min-h-[17rem] bg-steel text-ink-black lg:min-h-0" whileHover="spread">
      <div className="absolute left-6 top-6 flex lg:left-9 lg:top-9">
        {DIRECTORY_ICONS.map((item, i) => (
          <motion.span
            key={item.id}
            className="-ml-2.5 first:ml-0"
            style={{ zIndex: i }}
            variants={{ spread: { x: i * 14, rotate: i * 4 } }}
            transition={{ type: "spring", stiffness: 200, damping: 14 }}
          >
            <motion.span
              className="block"
              animate={reduce ? undefined : { y: [0, -6, 0] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut", delay: i * 0.25 }}
            >
              <IconBadge icon={item.icon} iconBg={item.iconBg} size={40} className="ring-2 ring-steel shadow-md" />
            </motion.span>
          </motion.span>
        ))}
      </div>

      <div className="absolute inset-x-0 bottom-0 p-6 lg:p-9">
        <p className="text-[clamp(3rem,5.4vw,5.5rem)] font-extrabold leading-none tracking-[-0.05em]">
          {t("directories.value")}
          <span className="ml-1 align-top text-[0.4em] font-bold tracking-normal">+</span>
        </p>
        <p className="mt-3 max-w-[16rem] text-[clamp(0.9rem,1.05vw,1.1rem)] leading-snug text-ink-black/70">
          {t("directories.desc")}
        </p>
      </div>
    </Card>
  );
};

/* ---------- Blue card: glass tile that tilts toward the pointer ---------- */

const AlwaysOnCard = () => {
  const t = useTranslations("platform");
  const reduce = usePrefersReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-28, 28]), { stiffness: 140, damping: 16 });
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [24, -24]), { stiffness: 140, damping: 16 });

  return (
    <Card
      delay={0.2}
      className="min-h-[17rem] bg-gradient-to-b from-sky-card-top via-sky-card-mid to-sky-card-bottom text-ink-sky ring-1 ring-inset ring-white/40 lg:min-h-0"
      onPointerMove={(e: PointerEvent<HTMLDivElement>) => {
        if (reduce) return;
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
    >
      <div className="absolute left-6 top-6 [perspective:600px] lg:left-9 lg:top-9">
        <motion.div
          style={{ rotateX: reduce ? 0 : rotateX, rotateY: reduce ? 0 : rotateY }}
          animate={reduce ? undefined : { y: [0, -7, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          className="flex h-20 w-20 items-center justify-center rounded-[1.4rem] border border-white/50 bg-white/25 shadow-[0_14px_30px_-10px_rgba(6,33,63,0.5),inset_0_1px_0_rgba(255,255,255,0.6)] backdrop-blur-md lg:h-24 lg:w-24"
        >
          <MessageSquare className="h-8 w-8 text-white lg:h-9 lg:w-9" strokeWidth={1.75} />
        </motion.div>
      </div>

      <div className="absolute inset-x-0 bottom-0 p-6 lg:p-9">
        <h3 className="text-[clamp(1.3rem,1.9vw,2rem)] font-bold leading-tight tracking-[-0.02em]">{t("always.title")}</h3>
        <p className="mt-2 max-w-[18rem] text-[clamp(0.9rem,1.05vw,1.1rem)] leading-snug text-ink-sky/75">
          {t("always.desc")}
        </p>
      </div>
    </Card>
  );
};

/* ---------- White card: activity feed that keeps moving ---------- */

const FEED = [
  { key: "item1", icon: Bot, iconBg: "bg-brand-blue" },
  { key: "item2", icon: MessageCircle, iconBg: "bg-brand-green" },
  { key: "item3", icon: Star, iconBg: "bg-brand-amber" },
] as const;

const AutomationCard = () => {
  const t = useTranslations("platform");
  const reduce = usePrefersReducedMotion();
  const [order, setOrder] = useState([0, 1, 2]);

  // Every few seconds the top item drops to the bottom, like a new event arriving.
  useEffect(() => {
    if (reduce) return;
    const id = window.setInterval(() => setOrder(([first, ...rest]) => [...rest, first]), 3200);
    return () => window.clearInterval(id);
  }, [reduce]);

  return (
    <Card delay={0.3} className="bg-paper text-ink-black md:col-span-2 lg:min-h-[21rem] xl:min-h-0">
      <div className="relative flex flex-col justify-between gap-6 p-6 lg:gap-5 lg:p-8 xl:absolute xl:inset-0 xl:flex-row xl:items-end xl:gap-8">
        <div className="max-w-[16rem] xl:shrink-0">
          <h3 className="text-[clamp(1.3rem,1.9vw,2rem)] font-bold leading-tight tracking-[-0.02em]">{t("automation.title")}</h3>
          <p className="mt-2 text-[clamp(0.9rem,1.05vw,1.1rem)] leading-snug text-ink-black/65">
            {t("automation.desc")}
          </p>
        </div>

        <ul className="flex w-full flex-col gap-3 lg:gap-2 xl:ml-auto xl:min-w-0 xl:max-w-[28rem] xl:flex-1 xl:gap-3">
          {order.map((i) => {
            const item = FEED[i];
            return (
              <motion.li
                key={item.key}
                layout
                transition={{ type: "spring", stiffness: 260, damping: 28 }}
                whileHover={{ y: -3, scale: 1.015 }}
                className="flex items-center gap-4 rounded-2xl bg-fog px-4 py-3 shadow-[0_8px_18px_-10px_rgba(7,20,46,0.35)]"
              >
                <IconBadge icon={item.icon} iconBg={item.iconBg} size={36} className="rounded-[10px]" />
                <div className="min-w-0">
                  <p className="truncate text-[clamp(0.85rem,1vw,1.05rem)] font-semibold">
                    {t(`automation.items.${item.key}.title`)}
                  </p>
                  <p className="truncate text-xs text-ink-black/55 lg:text-[13px]">
                    {t(`automation.items.${item.key}.meta`)}
                  </p>
                </div>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </Card>
  );
};

/* ---------- Section ---------- */

const PlatformStack = () => {
  const t = useTranslations("platform");

  return (
    <section className="bg-mist-deep px-4 py-16 font-hero text-ink-black md:px-7 md:py-24">
      <div className="mx-auto max-w-[1600px]">
        <div className="mb-10 md:mb-14">
          <p className="mb-5 flex items-center gap-2 tabular-nums text-[11px] uppercase tracking-[0.25em] text-ink-black/55 md:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-aqua" />
            {t("eyebrow")}
          </p>
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-12">
            <h2 className="max-w-[14em] text-balance text-[clamp(2.1rem,4.6vw,5.2rem)] font-bold leading-[0.98] tracking-[-0.04em]">
              {t("heading")}
            </h2>
            <p className="max-w-[26rem] text-[clamp(0.95rem,1.15vw,1.2rem)] leading-relaxed text-ink-black/70 md:pb-3">
              {t("intro")}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 [perspective:1600px] md:grid-cols-2 lg:auto-rows-[minmax(clamp(300px,21vw,330px),auto)] lg:grid-cols-4 lg:gap-6">
          <DarkCard />
          <DirectoriesCard />
          <AlwaysOnCard />
          <AutomationCard />
        </div>
      </div>
    </section>
  );
};

export default PlatformStack;
