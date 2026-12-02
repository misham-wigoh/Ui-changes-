"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Check, MapPin, MessageSquare, Palette, Sparkles, Star, TrendingUp, Users } from "lucide-react";
import { usePrefersReducedMotion } from "@/lib/useTilt";
import { cn } from "@/lib/utils";
import { button } from "@/lib/buttonStyles";

type RailCard = {
  id: string;
  giantTitle: string;
  bgClass: string;
  href: string;
  headline: string;
  desc: string;
  tilt: string;
  renderPreview: () => React.ReactNode;
};

const RAIL_CARDS: RailCard[] = [
  {
    id: "website",
    giantTitle: "Websites",
    bgClass: "bg-brand-blue",
    href: "/services/website",
    headline: "10–14 day launch",
    desc: "Mobile-first Next.js sites engineered for sub-second speed, SEO, and instant lead capture.",
    tilt: "-rotate-1",
    renderPreview: () => (
      <div className="space-y-2.5">
        <div className="flex items-center justify-between border-b border-ui-100 pb-2">
          <span className="text-[12px] font-bold text-ink">aimt.studio</span>
          <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
            99 Speed
          </span>
        </div>
        <div className="rounded-xl bg-ui-50 p-2.5">
          <p className="text-[11px] font-semibold text-ink">Conversion Rate</p>
          <p className="mt-0.5 text-lg font-bold text-brand-600">+3.4x Leads</p>
        </div>
        <div className="flex items-center justify-between text-[11px] text-ui-500">
          <span>Mobile · SEO · CRM</span>
          <span className="font-semibold text-brand-600">Live ✓</span>
        </div>
      </div>
    ),
  },
  {
    id: "ai-automation",
    giantTitle: "AI Agents",
    bgClass: "bg-brand-violet",
    href: "/services/ai-automation",
    headline: "24/7 auto-replies",
    desc: "Answers web chat, WhatsApp, and missed calls in seconds—qualifying and booking leads automatically.",
    tilt: "rotate-1",
    renderPreview: () => (
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="flex size-6 items-center justify-center rounded-full bg-brand-violet/15 text-[10px] font-bold text-brand-violet">
              AI
            </span>
            <span className="text-[11.5px] font-semibold text-ink">Claire L. · Web Chat</span>
          </div>
          <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
            Online
          </span>
        </div>
        <div className="rounded-xl bg-ui-100 px-2.5 py-2 text-[11px] text-ink">
          Do you have an opening today at 4 PM?
        </div>
        <div className="rounded-xl bg-brand-violet px-2.5 py-2 text-[11px] font-medium text-white">
          Yes! Booked for 4:00 PM. Calendar invite sent ✓
        </div>
      </div>
    ),
  },
  {
    id: "creative-design",
    giantTitle: "Design",
    bgClass: "bg-brand-amber",
    href: "/services/creative-design",
    headline: "550+ brands styled",
    desc: "Cohesive brand identities, social templates, and UI systems that make your business stand out.",
    tilt: "-rotate-1",
    renderPreview: () => (
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-[11.5px] font-semibold text-ink">
            <Palette className="size-3.5 text-brand-amber" />
            Brand Kit v2
          </span>
          <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-semibold text-amber-800">
            Approved
          </span>
        </div>
        <div className="grid grid-cols-4 gap-1.5">
          <span className="h-7 rounded-lg bg-brand-blue" />
          <span className="h-7 rounded-lg bg-brand-cyan" />
          <span className="h-7 rounded-lg bg-brand-amber" />
          <span className="h-7 rounded-lg bg-ink" />
        </div>
        <p className="text-[11px] text-ui-500">Logo · Typography · Social Pack</p>
      </div>
    ),
  },
  {
    id: "local-seo",
    giantTitle: "Local SEO",
    bgClass: "bg-brand-sky",
    href: "/products/listings",
    headline: "100+ directories",
    desc: "Puts your business at the top of Maps and local search with synced hours, photos, and listings.",
    tilt: "rotate-1",
    renderPreview: () => (
      <div className="space-y-2">
        <div className="flex items-center justify-between rounded-xl bg-sky-50 px-2.5 py-2">
          <span className="flex items-center gap-1.5 text-[11.5px] font-semibold text-ink">
            <MapPin className="size-3.5 text-brand-sky" />
            Google Maps Pack
          </span>
          <span className="rounded-full bg-brand-sky px-2 py-0.5 text-[10px] font-bold text-white">#1</span>
        </div>
        <div className="flex items-center justify-between px-1 text-[11px] text-ui-600">
          <span>Apple Maps · Yelp · Bing</span>
          <TrendingUp className="size-3.5 text-emerald-600" />
        </div>
        <p className="px-1 text-[10.5px] font-medium text-emerald-600">100% profile accuracy</p>
      </div>
    ),
  },
  {
    id: "reviews",
    giantTitle: "Reviews",
    bgClass: "bg-brand-emerald",
    href: "/products/reviews",
    headline: "4.9★ trust engine",
    desc: "Automatically requests 5-star reviews after every visit and posts tailored AI responses.",
    tilt: "-rotate-1",
    renderPreview: () => (
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex gap-0.5">
            {[0, 1, 2, 3, 4].map((i) => (
              <Star key={i} className="size-3.5 fill-amber-400 text-amber-400" />
            ))}
          </div>
          <span className="text-[10.5px] font-semibold text-emerald-600">+42 / mo</span>
        </div>
        <p className="text-[11px] leading-snug text-ink">
          “Fastest booking and incredible service from start to finish!”
        </p>
        <div className="flex items-center gap-1.5 rounded-lg bg-emerald-50 px-2 py-1 text-[10.5px] font-medium text-emerald-700">
          <Sparkles className="size-3" />
          AI reply posted in 8s
        </div>
      </div>
    ),
  },
  {
    id: "crm",
    giantTitle: "Free CRM",
    bgClass: "bg-brand-rose",
    href: "/products/crm",
    headline: "1 unified record",
    desc: "Every call, chat, form, and invoice lands in one clean pipeline—included free for your team.",
    tilt: "rotate-1",
    renderPreview: () => (
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 text-[11.5px] font-semibold text-ink">
            <Users className="size-3.5 text-brand-rose" />
            Sarah Jenkins
          </span>
          <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
            Booked
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-[10.5px] text-ui-500">
          <MessageSquare className="size-3" />
          <span>Web Chat → Call → Confirmed</span>
        </div>
        <div className="flex items-center gap-1 text-[10.5px] font-semibold text-brand-rose">
          <Check className="size-3" strokeWidth={3} />
          <span>Synced across 6 tools</span>
        </div>
      </div>
    ),
  },
];

const ServiceRailCard = ({ card }: { card: RailCard }) => (
  <Link
    href={card.href}
    className={cn(
      "group relative flex h-[440px] w-[300px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-[28px] p-6 text-white shadow-[0_24px_48px_-18px_rgba(11,26,58,0.3)] transition-transform duration-300 hover:-translate-y-1.5 sm:w-[335px]",
      card.bgClass,
      card.tilt
    )}
  >
    {/* Top title with clean padding */}
    <span
      aria-hidden="true"
      className="select-none whitespace-nowrap text-[2.6rem] font-extrabold leading-[1.05] tracking-[-0.04em] text-white/95"
    >
      {card.giantTitle}
    </span>

    {/* Inner floating white UI mockup card */}
    <div className="my-auto rounded-[18px] bg-white p-4 text-ink shadow-[0_18px_36px_-12px_rgba(7,20,46,0.32)] transition-transform duration-300 group-hover:scale-[1.02]">
      {card.renderPreview()}
    </div>

    {/* Bottom text */}
    <div>
      <div className="flex items-center justify-between">
        <p className="text-[1.3rem] font-bold leading-tight tracking-[-0.02em]">{card.headline}</p>
        <span className="flex size-8 items-center justify-center rounded-full bg-white/20 transition-transform duration-200 group-hover:translate-x-0.5">
          <ArrowRight className="size-4" />
        </span>
      </div>
      <p className="mt-1.5 text-[13px] font-light leading-snug text-white/90">{card.desc}</p>
    </div>
  </Link>
);

export default function ScrollServiceRail() {
  const reduce = usePrefersReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const [maxScroll, setMaxScroll] = useState(1100);

  useEffect(() => {
    const vp = viewportRef.current;
    const strip = stripRef.current;
    if (!vp || !strip) return;

    const measure = () => {
      const overflow = Math.max(0, strip.scrollWidth - vp.clientWidth + 64);
      setMaxScroll(overflow);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(vp);
    ro.observe(strip);
    return () => ro.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  // Moves the entire row (heading block + all 6 cards) cleanly from 0 to -maxScroll
  const x = useTransform(scrollYProgress, [0, 1], [0, -maxScroll]);

  return (
    <section className="relative bg-mist font-hero text-ink">
      {/* Desktop: Sticky scroll-driven horizontal rail where heading + cards move together */}
      <div ref={trackRef} className={cn("relative hidden lg:block", reduce ? "py-14" : "h-[230vh]")}>
        <div
          ref={viewportRef}
          className={cn(
            "mx-auto max-w-[1440px] px-8",
            reduce ? "" : "sticky top-20 flex h-[74vh] min-h-[520px] max-h-[660px] items-center overflow-hidden"
          )}
        >
          <motion.div
            ref={stripRef}
            style={reduce ? undefined : { x }}
            className={cn("flex w-max items-center gap-8 py-8 will-change-transform", reduce && "w-full overflow-x-auto")}
          >
            {/* Left Heading Block moves smoothly leftward with the cards */}
            <div className="w-[360px] shrink-0 pr-4 xl:w-[400px]">
              <h2 className="text-balance text-[clamp(2.4rem,4vw,3.8rem)] font-bold leading-[0.98] tracking-[-0.04em] text-ink">
                Six services,{" "}
                <em className="font-hero-serif font-normal italic tracking-[-0.02em] text-brand-600">
                  one
                </em>{" "}
                growth engine
              </h2>
              <p className="mt-5 text-[16px] font-light leading-relaxed text-ui-600">
                Start with a custom website or AI agent and switch the rest on when you&apos;re ready. Every service connects to the same customer record, so nothing slips through the cracks.
              </p>
              <a
                href="tel:+919677331991"
                className={cn(button.primary, "mt-7")}
              >
                Book a free strategy call
                <ArrowRight className="size-4" />
              </a>
            </div>

            {/* All 6 Service Cards */}
            {RAIL_CARDS.map((card) => (
              <ServiceRailCard key={card.id} card={card} />
            ))}
          </motion.div>
        </div>
      </div>

      {/* Mobile / Tablet: Clean header + native swipe carousel */}
      <div className="px-4 py-12 sm:px-6 lg:hidden">
        <div className="mx-auto max-w-[680px]">
          <h2 className="text-balance text-[clamp(2rem,6vw,3rem)] font-bold leading-[1.02] tracking-[-0.035em] text-ink">
            Six services,{" "}
            <em className="font-hero-serif font-normal italic tracking-[-0.02em] text-brand-600">
              one
            </em>{" "}
            growth engine
          </h2>
          <p className="mt-4 text-[15.5px] font-light leading-relaxed text-ui-600">
            Start with a custom website or AI agent and switch the rest on when you&apos;re ready. Every service connects to the same customer record.
          </p>
          <a
            href="tel:+919677331991"
            className={cn(button.primary, "mt-5")}
          >
            Book a free strategy call
            <ArrowRight className="size-4" />
          </a>
        </div>

        <div className="-mx-4 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-6 sm:-mx-6 sm:px-6">
          {RAIL_CARDS.map((card) => (
            <ServiceRailCard key={card.id} card={card} />
          ))}
        </div>
      </div>
    </section>
  );
}
