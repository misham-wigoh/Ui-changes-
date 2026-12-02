"use client";

import { type ReactNode, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Bot,
  Camera,
  Check,
  Headphones,
  Image as ImageIcon,
  Layers,
  Mail,
  Megaphone,
  MessageCircle,
  Palette,
  Pencil,
  Share2,
  Sliders,
  Sparkles,
  Star,
  Type,
  Users,
  Wand2,
} from "lucide-react";
import { useTilt } from "@/lib/useTilt";

const EASE = [0.16, 1, 0.3, 1] as const;

function CardBadge({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-white/75 px-2.5 py-1 text-[11px] font-semibold text-ink/80 backdrop-blur-sm transition-colors group-hover:bg-white group-hover:text-ink">
      {label}
      <ArrowUpRight className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </span>
  );
}

export function ProductsBento({ reduced }: { reduced: boolean }) {
  const reveal = (delay: number) => ({
    initial: reduced ? false : { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-60px" },
    transition: { duration: 0.75, ease: EASE, delay },
  });

  const directoryBadges = [
    { name: "Google", bg: "#2563EB", text: "#FFFFFF" },
    { name: "Apple Maps", bg: "#1E293B", text: "#FFFFFF" },
    { name: "Bing", bg: "#0284C7", text: "#FFFFFF" },
    { name: "Yelp", bg: "#E11D48", text: "#FFFFFF" },
    { name: "Facebook", bg: "#1D4ED8", text: "#FFFFFF" },
    { name: "TripAdvisor", bg: "#10B981", text: "#FFFFFF" },
    { name: "Yahoo", bg: "#7C3AED", text: "#FFFFFF" },
    { name: "Foursquare", bg: "#F59E0B", text: "#0B1A3A" },
    { name: "Nextdoor", bg: "#16A34A", text: "#FFFFFF" },
  ];

  const inboxItems = [
    { initials: "BA", bg: "#DBEAFE", color: "#1D4ED8", name: "Bea, Jannick, Ari", msg: "WhatsApp · Table for 4 tonight?", time: "2m", icon: MessageCircle },
    { initials: "KP", bg: "#FEF3C7", color: "#B45309", name: "Kyle Patterson", msg: "Web Chat · Pricing for 3 locations", time: "5m", icon: Bot },
    { initials: "DM", bg: "#DCFCE7", color: "#15803D", name: "Damian Martino", msg: "Voice AI · Appointment booked", time: "12m", icon: Check },
  ];

  return (
    <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:auto-rows-[minmax(250px,auto)]">
      {/* 1. Social — Tall Left Card (Lavender) */}
      <motion.div {...reveal(0)} className="lg:row-span-2">
        <Link
          href="/products/social"
          className="group relative flex h-full min-h-[420px] flex-col justify-between overflow-hidden rounded-[28px] bg-gradient-to-br from-[#D6C6FA] to-[#C2AEF5] p-6 text-ink shadow-[0_20px_45px_-28px_rgba(11,26,58,0.35)] outline-none transition-transform duration-300 hover:-translate-y-1 focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-4 sm:p-7"
        >
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-[1.75rem] font-semibold leading-tight tracking-[-0.03em]">Social</h3>
            <CardBadge label="Explore" />
          </div>

          {/* Layered post cards + floating creator toolbar */}
          <div className="relative my-6 flex flex-1 flex-col items-center justify-center py-2">
            <div className="relative h-56 w-full max-w-[270px]">
              {/* Back right card */}
              <div className="absolute right-2 top-3 h-44 w-36 rotate-[7deg] rounded-2xl border border-white/70 bg-gradient-to-br from-brand-500 to-brand-violet p-3 text-white shadow-lg transition-transform duration-300 group-hover:rotate-[10deg] group-hover:translate-x-1">
                <span className="inline-block rounded-full bg-white/20 px-2 py-0.5 text-[9px] font-semibold">REEL</span>
                <p className="mt-4 text-[13px] font-semibold leading-snug">Weekly highlights in 15s</p>
                <div className="mt-6 flex items-center gap-1.5 text-[10px] text-white/85">
                  <Sparkles className="size-3" /> Auto-captioned
                </div>
              </div>
              {/* Front left card */}
              <div className="absolute left-2 top-0 h-44 w-36 -rotate-[6deg] rounded-2xl border border-ui-200/80 bg-white p-2.5 shadow-xl transition-transform duration-300 group-hover:-rotate-[9deg] group-hover:-translate-x-1">
                <div className="h-24 rounded-xl bg-gradient-to-br from-sky-top/70 via-brand-100 to-aqua-mist p-2">
                  <span className="inline-flex size-6 items-center justify-center rounded-lg bg-white/90 text-brand-600 shadow-sm">
                    <Share2 className="size-3.5" />
                  </span>
                </div>
                <p className="mt-2 text-[11px] font-semibold text-ink">Spring Launch</p>
                <p className="mt-0.5 text-[9.5px] text-ui-500">Scheduled · 5 channels</p>
              </div>
            </div>

            {/* Floating toolbar pill */}
            <div className="relative z-10 -mt-3 flex w-full max-w-[300px] items-center justify-between rounded-2xl border border-ui-200/70 bg-white px-3.5 py-2.5 shadow-[0_14px_30px_-12px_rgba(11,26,58,0.28)]">
              {[
                { icon: Sparkles, label: "Templates", color: "text-brand-600" },
                { icon: Type, label: "Text", color: "text-rose-500" },
                { icon: Star, label: "Hooks", color: "text-amber-500" },
                { icon: Camera, label: "Video", color: "text-sky-600" },
                { icon: ImageIcon, label: "Photos", color: "text-emerald-600" },
                { icon: Pencil, label: "Brand", color: "text-violet-600" },
              ].map((tool) => (
                <div key={tool.label} className="flex flex-col items-center gap-1">
                  <tool.icon className={`size-4 ${tool.color}`} strokeWidth={2} />
                  <span className="text-[8.5px] font-medium text-ui-500">{tool.label}</span>
                </div>
              ))}
            </div>
          </div>

          <p className="max-w-[26ch] text-[14.5px] leading-relaxed text-ink/80">
            Generate on-brand posts, reels, and captions from a single brief and publish everywhere automatically.
          </p>
        </Link>
      </motion.div>

      {/* 2. Emails — Top-Right Wide Card (Coral Pink) */}
      <motion.div {...reveal(0.06)} className="lg:col-span-2">
        <Link
          href="/products/emails"
          className="group relative flex h-full min-h-[260px] flex-col justify-between overflow-hidden rounded-[28px] bg-gradient-to-br from-[#FB92B8] to-[#F376A4] p-6 text-ink shadow-[0_20px_45px_-28px_rgba(11,26,58,0.35)] outline-none transition-transform duration-300 hover:-translate-y-1 focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-4 sm:p-7"
        >
          <div className="relative z-10 flex max-w-[18rem] flex-col justify-between gap-4 sm:max-w-[19rem]">
            <div className="flex items-center gap-3">
              <h3 className="text-[1.75rem] font-semibold leading-tight tracking-[-0.03em]">Emails &amp; SMS</h3>
              <CardBadge label="Explore" />
            </div>
            <p className="text-[14.5px] leading-relaxed text-ink/85">
              Build multi-step email and SMS campaigns from one prompt, schedule the perfect send time, and track ROI.
            </p>
          </div>

          {/* Floating schedule picker mock on the right */}
          <div className="relative mt-6 self-end sm:mt-0 sm:pl-56">
            <div className="relative flex items-center justify-end">
              {/* Tilted campaign preview behind */}
              <div className="hidden h-36 w-28 -rotate-[12deg] rounded-2xl border border-white/70 bg-gradient-to-b from-amber-100 to-rose-100 p-2.5 shadow-lg sm:block">
                <span className="inline-flex size-6 items-center justify-center rounded-lg bg-rose-500 text-white">
                  <Mail className="size-3.5" />
                </span>
                <p className="mt-3 text-[10px] font-bold uppercase tracking-wider text-rose-700">Campaign</p>
                <p className="mt-1 text-[11px] font-semibold text-ink">20% Spring Offer</p>
              </div>

              {/* Date/time scheduler card */}
              <div className="relative z-10 w-full max-w-[260px] rotate-[2deg] rounded-2xl border border-ui-200/80 bg-white p-4 shadow-[0_18px_36px_-14px_rgba(11,26,58,0.3)] transition-transform duration-300 group-hover:rotate-0 sm:-ml-6">
                <p className="text-center text-[10px] font-semibold text-ui-500">When should we send this?</p>
                <div className="mt-2.5 space-y-1 text-center text-[11px]">
                  <div className="grid grid-cols-3 text-ui-400">
                    <span>August</span>
                    <span>19</span>
                    <span>8:00 AM</span>
                  </div>
                  <div className="grid grid-cols-3 rounded-lg bg-ui-50 py-1 font-bold text-ink">
                    <span>September</span>
                    <span>20</span>
                    <span>9:00 AM</span>
                  </div>
                  <div className="grid grid-cols-3 text-ui-400">
                    <span>October</span>
                    <span>21</span>
                    <span>10:00 AM</span>
                  </div>
                </div>
                <div className="mt-3 rounded-lg bg-ink py-1.5 text-center text-[10.5px] font-semibold text-white">
                  Schedule Campaign
                </div>
              </div>
            </div>
          </div>
        </Link>
      </motion.div>

      {/* 3. CRM — Middle-Center 1x1 Card (Sage Green) */}
      <motion.div {...reveal(0.12)}>
        <Link
          href="/products/crm"
          className="group relative flex h-full min-h-[260px] flex-col justify-between overflow-hidden rounded-[28px] bg-gradient-to-br from-[#CBE89C] to-[#B4D87B] p-6 text-ink shadow-[0_20px_45px_-28px_rgba(11,26,58,0.35)] outline-none transition-transform duration-300 hover:-translate-y-1 focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-4 sm:p-7"
        >
          {/* Dark pipeline card with stacked tabs behind */}
          <div className="relative mx-auto mt-2 w-full max-w-[230px] pt-5">
            <div className="absolute left-4 right-8 top-0 h-8 -rotate-[4deg] rounded-t-xl bg-brand-600 shadow-sm" />
            <div className="absolute left-8 right-4 top-1.5 h-8 rotate-[3deg] rounded-t-xl bg-amber-400 shadow-sm" />
            <div className="relative z-10 rounded-2xl bg-ink p-4 text-white shadow-[0_16px_30px_-12px_rgba(11,26,58,0.45)] transition-transform duration-300 group-hover:-translate-y-0.5">
              <div className="flex items-center justify-between text-[10px] text-white/70">
                <span>Pipeline Value</span>
                <Users className="size-3.5 text-aqua" />
              </div>
              <div className="mt-3 flex items-end justify-between">
                <span className="text-[1.45rem] font-semibold leading-none tracking-tight">$132,400</span>
                <span className="rounded-full bg-white/15 px-2.5 py-1 text-[9px] font-semibold text-white">
                  +45% WON
                </span>
              </div>
            </div>
          </div>

          <div className="mt-5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-[1.75rem] font-semibold leading-tight tracking-[-0.03em]">CRM</h3>
              <CardBadge label="Explore" />
            </div>
            <p className="mt-1.5 text-[14px] leading-relaxed text-ink/80">
              Keep every contact, deal, and follow-up in one pipeline that updates itself.
            </p>
          </div>
        </Link>
      </motion.div>

      {/* 4. Conversations — Middle-Right 1x1 Card (Warm Yellow) */}
      <motion.div {...reveal(0.18)}>
        <Link
          href="/products/conversations"
          className="group relative flex h-full min-h-[260px] flex-col justify-between overflow-hidden rounded-[28px] bg-gradient-to-br from-[#FDE87A] to-[#FAD64B] p-6 text-ink shadow-[0_20px_45px_-28px_rgba(11,26,58,0.35)] outline-none transition-transform duration-300 hover:-translate-y-1 focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-4 sm:p-7"
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-[1.75rem] font-semibold leading-tight tracking-[-0.03em]">Conversations</h3>
              <CardBadge label="Explore" />
            </div>
            <p className="mt-1.5 text-[14px] leading-relaxed text-ink/80">
              Answer every web chat, call, and WhatsApp message 24/7.
            </p>
          </div>

          {/* Inbox list mock */}
          <div className="mt-4 space-y-2 rounded-2xl border border-white/80 bg-white/95 p-3 shadow-[0_14px_28px_-14px_rgba(11,26,58,0.22)] transition-transform duration-300 group-hover:-translate-y-0.5">
            {inboxItems.map((item) => (
              <div key={item.name} className="flex items-center gap-2.5 rounded-xl bg-ui-50/70 px-2.5 py-1.5">
                <span
                  className="flex size-7 shrink-0 items-center justify-center rounded-full text-[10px] font-bold"
                  style={{ backgroundColor: item.bg, color: item.color }}
                >
                  {item.initials}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[10.5px] font-semibold text-ink">{item.name}</p>
                  <p className="truncate text-[9.5px] text-ui-500">{item.msg}</p>
                </div>
                <item.icon className="size-3.5 shrink-0 text-ui-400" />
              </div>
            ))}
          </div>
        </Link>
      </motion.div>

      {/* 5. Local SEO — Bottom-Left Wide Card (Warm Peach) */}
      <motion.div {...reveal(0.24)} className="lg:col-span-2">
        <Link
          href="/products/listings"
          className="group relative flex h-full min-h-[250px] flex-col justify-between overflow-hidden rounded-[28px] bg-gradient-to-br from-[#F9B77F] to-[#F29A52] p-6 text-ink shadow-[0_20px_45px_-28px_rgba(11,26,58,0.35)] outline-none transition-transform duration-300 hover:-translate-y-1 focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-4 sm:flex-row sm:items-end sm:p-7"
        >
          <div className="relative z-10 max-w-[16rem]">
            <div className="flex items-center gap-3">
              <h3 className="text-[1.75rem] font-semibold leading-tight tracking-[-0.03em]">Local SEO</h3>
              <CardBadge label="Explore" />
            </div>
            <p className="mt-2 text-[14.5px] leading-relaxed text-ink/85">
              Sync your business across 100+ directories, maps, and search engines automatically.
            </p>
          </div>

          {/* Tilted directory cards grid on the right */}
          <div className="relative mt-6 grid w-full max-w-[340px] -rotate-[8deg] grid-cols-3 gap-2.5 self-end sm:mt-0 sm:-mb-4 sm:-mr-2 transition-transform duration-300 group-hover:-rotate-[5deg]">
            {directoryBadges.map((dir) => (
              <div
                key={dir.name}
                className="flex h-14 items-center justify-center rounded-xl px-2 text-center text-[11px] font-bold shadow-md"
                style={{ backgroundColor: dir.bg, color: dir.text }}
              >
                {dir.name}
              </div>
            ))}
          </div>
        </Link>
      </motion.div>

      {/* 6. Reviews — Bottom-Right 1x1 Card (Soft Sky Blue) */}
      <motion.div {...reveal(0.3)}>
        <Link
          href="/products/reviews"
          className="group relative flex h-full min-h-[250px] flex-col justify-between overflow-hidden rounded-[28px] bg-gradient-to-br from-[#C8DFEE] to-[#B0CDE2] p-6 text-ink shadow-[0_20px_45px_-28px_rgba(11,26,58,0.35)] outline-none transition-transform duration-300 hover:-translate-y-1 focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-4 sm:p-7"
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-[1.75rem] font-semibold leading-tight tracking-[-0.03em]">Reviews</h3>
              <CardBadge label="Explore" />
            </div>
            <p className="mt-1.5 text-[14px] leading-relaxed text-ink/80">
              Never miss a 5-star review or customer reply again.
            </p>
          </div>

          {/* Phone notification mock at the bottom */}
          <div className="mx-auto -mb-7 mt-4 w-full max-w-[240px] rounded-t-[26px] bg-ink p-1 pb-0 shadow-xl transition-transform duration-300 group-hover:-translate-y-1">
            <div className="rounded-t-[22px] bg-gradient-to-b from-slate-800 to-ink p-3 pb-5 text-white">
              <div className="mx-auto mb-2.5 h-3 w-16 rounded-full bg-black" />
              <div className="rounded-xl bg-white/95 p-2.5 text-ink shadow-sm">
                <div className="flex items-center justify-between text-[9.5px] font-semibold">
                  <span className="flex items-center gap-1 text-amber-600">
                    <Star className="size-3 fill-amber-400 text-amber-400" /> New 5-Star Review
                  </span>
                  <span className="text-ui-400">now</span>
                </div>
                <p className="mt-1 text-[9.5px] leading-snug text-ui-600">
                  &ldquo;Fastest team in town!&rdquo; Tap to send AI reply.
                </p>
              </div>
            </div>
          </div>
        </Link>
      </motion.div>
    </div>
  );
}

export function FeaturedSpotlight({ reduced }: { reduced: boolean }) {
  const reveal = (delay: number) => ({
    initial: reduced ? false : { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-60px" },
    transition: { duration: 0.7, ease: EASE, delay },
  });

  return (
    <section className="px-4 py-10 sm:px-6 md:py-12 lg:px-8">
      <div className="mx-auto max-w-[1320px]">
        {/* Header row */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-[36rem]">
            <h2 className="text-[clamp(2rem,4vw,3.3rem)] font-medium leading-[1.06] tracking-[-0.03em] text-ink">
              <span className="inline-flex items-center gap-3">
                Get started with
                <span className="inline-flex size-9 items-center justify-center rounded-full bg-[#D6C6FA] text-brand-violet">
                  <Sparkles className="size-4" strokeWidth={2.2} />
                </span>
              </span>
              <span className="mt-1 flex items-baseline gap-4">
                <span className="text-[13px] font-semibold tracking-normal text-ui-400">02</span>
                <span>our featured workflows</span>
              </span>
            </h2>
          </div>

          <p className="max-w-[27rem] text-[14.5px] leading-relaxed text-ui-600 lg:pb-1">
            <span className="font-medium text-[#EA580C]">Our goal is to build workflows with three key traits</span>
            {" "}— they have purpose, they run consistently, and they turn every channel into measurable growth.
          </p>
        </div>

        {/* 3-column asymmetric cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {/* Card 1: Left tall light card with image */}
          <motion.div {...reveal(0)}>
            <Link
              href="/products/conversations"
              className="group flex h-full min-h-[380px] flex-col justify-between rounded-[26px] bg-ui-50 p-5 text-ink outline-none transition-transform duration-300 hover:-translate-y-1 focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-4"
            >
              <div>
                <div className="relative h-44 overflow-hidden rounded-[20px] bg-gradient-to-br from-[#F97316]/15 via-rose-100 to-amber-50">
                  <Image
                    src="/images/conversations/con4.png"
                    alt="AI Receptionist & Conversations workflow"
                    fill
                    sizes="(max-width: 768px) 100vw, 400px"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <h3 className="mt-5 text-[1.45rem] font-semibold tracking-[-0.02em] text-ink">
                  The 24/7 AI Receptionist
                </h3>
                <p className="mt-2.5 text-[14px] leading-relaxed text-ui-500">
                  Welcome to instant lead capture, a{" "}
                  <span className="font-medium text-ink">window into automated bookings</span> across web chat, voice, and WhatsApp.
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between pt-2">
                <span className="text-[13.5px] font-semibold text-ink">Read More</span>
                <span className="flex size-9 items-center justify-center rounded-full bg-white text-[#EA580C] shadow-sm transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                  <ArrowUpRight className="size-4" strokeWidth={2.2} />
                </span>
              </div>
            </Link>
          </motion.div>

          {/* Card 2: Center lavender card with flowing orange SVG ribbon */}
          <motion.div {...reveal(0.08)}>
            <Link
              href="/products/crm"
              className="group relative flex h-full min-h-[380px] flex-col justify-between overflow-hidden rounded-[26px] bg-gradient-to-br from-[#CEB9FF] to-[#BA9FF9] p-6 text-white outline-none transition-transform duration-300 hover:-translate-y-1 focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-4"
            >
              {/* Flowing orange ribbon curve */}
              <svg
                aria-hidden="true"
                viewBox="0 0 360 380"
                className="pointer-events-none absolute inset-0 size-full"
                fill="none"
              >
                <path
                  d="M205 -10 C190 95, 295 135, 370 110 M295 -10 C250 125, 195 220, 125 220 C55 220, 65 130, 120 140 C175 150, 130 275, -15 265"
                  stroke="#F97316"
                  strokeWidth="18"
                  strokeLinecap="round"
                  className="opacity-90"
                />
              </svg>

              {/* Top pill badge */}
              <div className="relative z-10 inline-flex w-fit items-center gap-2.5 rounded-full bg-white py-1.5 pl-1.5 pr-4 text-ink shadow-md">
                <span className="flex size-8 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                  <Users className="size-4" />
                </span>
                <div className="leading-tight">
                  <p className="text-[9.5px] font-medium text-ui-400">Workflow</p>
                  <p className="text-[11.5px] font-semibold text-ink">Connected CRM</p>
                </div>
              </div>

              <div className="relative z-10 mt-auto pt-16">
                <h3 className="text-[1.45rem] font-semibold tracking-[-0.02em] text-white">
                  What Happens Next
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-white/90">
                  Every chat, review, email, and call lands in one pipeline — automatically scored and followed up.
                </p>

                <div className="mt-6 flex items-center justify-between pt-2">
                  <span className="text-[13.5px] font-semibold text-white">Read More</span>
                  <span className="flex size-9 items-center justify-center rounded-full bg-white text-[#EA580C] shadow-sm transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                    <ArrowUpRight className="size-4" strokeWidth={2.2} />
                  </span>
                </div>
              </div>
            </Link>
          </motion.div>

          {/* Card 3: Right column — two stacked light cards */}
          <div className="flex flex-col gap-5 md:col-span-2 lg:col-span-1">
            <motion.div {...reveal(0.14)} className="flex-1">
              <Link
                href="/products/reviews"
                className="group flex h-full flex-col justify-between rounded-[26px] bg-ui-50 p-6 text-ink outline-none transition-transform duration-300 hover:-translate-y-1 focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-4"
              >
                <div>
                  <h3 className="text-[1.45rem] font-semibold leading-snug tracking-[-0.02em] text-ink">
                    The Reputation Loop
                  </h3>
                  <p className="mt-3 text-[14px] leading-relaxed text-ui-500">
                    An automated flow turning{" "}
                    <span className="font-medium text-[#EA580C]">happy customers and 5-star reviews</span>{" "}
                    into local search rankings and social proof.
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-ink transition-colors group-hover:text-[#EA580C]">
                  Read More
                  <ArrowUpRight className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </Link>
            </motion.div>

            <motion.div {...reveal(0.2)}>
              <Link
                href="/products/listings"
                className="group flex flex-col justify-between rounded-[26px] bg-ui-50 p-6 text-ink outline-none transition-transform duration-300 hover:-translate-y-1 focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-4"
              >
                <span className="inline-flex h-8 w-14 items-center justify-center rounded-full bg-[#EA580C] text-white shadow-sm transition-transform duration-200 group-hover:scale-105">
                  <Headphones className="size-4" strokeWidth={2.2} />
                </span>
                <p className="mt-4 text-[14.5px] leading-snug text-ink">
                  The platform that <span className="text-ui-400">promises to</span> keep your business found everywhere.
                </p>
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TiltCard({ className, children, range = 5 }: { className?: string; children: ReactNode; range?: number }) {
  const { rotateX, rotateY, handlers, reduce } = useTilt(range, { stiffness: 100, damping: 20 });
  return (
    <div className="h-full [perspective:1100px]" {...handlers}>
      <motion.div
        style={{ rotateX: reduce ? 0 : rotateX, rotateY: reduce ? 0 : rotateY, transformStyle: "preserve-3d" }}
        className={`relative h-full ${className ?? ""}`}
      >
        {children}
      </motion.div>
    </div>
  );
}

export function Platform3DShowcase({ reduced }: { reduced: boolean }) {
  const [activeStep, setActiveStep] = useState(0);
  const { rotateX, rotateY, handlers } = useTilt(5, { stiffness: 110, damping: 20 });

  const steps = [
    {
      title: "Browse all six AI tools in one workspace",
      description:
        "Switch between Local SEO, Reviews, Social, Emails, Conversations, and CRM without exporting CSVs or re-entering your business details.",
    },
    {
      title: "Automated workflows and smart brand formatting",
      description:
        "Every post, reply, and campaign inherits your brand voice, hours, and offers so nothing goes out off-tone.",
    },
    {
      title: "Make every channel pop with live performance data",
      description:
        "Track map pack rankings, review velocity, campaign ROI, and pipeline value from one real-time dashboard.",
    },
  ];

  const pillars = [
    {
      icon: Layers,
      title: "Start with one connected profile",
      description: "Set up your business details, tone, and offers once. Every AI product shares the same live context.",
    },
    {
      icon: Wand2,
      title: "Launch campaigns that adapt on their own",
      description: "From local listings to email sequences, AI tailors copy and timing to each channel.",
    },
    {
      icon: Palette,
      title: "Stay on brand across every touchpoint",
      description: "Consistent replies, templates, and visuals across Google, WhatsApp, Instagram, and your inbox.",
    },
    {
      icon: Sliders,
      title: "Fine-tune with simple, intuitive controls",
      description: "Approve drafts in one click or let automation run on your schedule with full visibility.",
    },
  ];

  return (
    <section className="overflow-hidden px-4 py-10 sm:px-6 md:py-14 lg:px-8">
      <div className="mx-auto max-w-[1320px] space-y-16 md:space-y-20">
        {/* Top block: Left heading + CTA, Right 2x2 animated 3D cards over amber ribbon */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, ease: EASE }}
            className="lg:col-span-5"
          >
            <h2 className="text-balance text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-ink">
              How To Grow Your Business In AiMT.Ai
            </h2>
            <p className="mt-5 max-w-[34ch] text-[15.5px] leading-relaxed text-ui-600">
              Say goodbye to disconnected tools and manual busywork. One AI platform gives your team a complete growth engine.
            </p>
            <a
              href="tel:+919677331991"
              className="mt-8 inline-flex cursor-pointer items-center justify-center rounded-full bg-ink px-7 py-3.5 text-[14px] font-semibold text-white shadow-[0_14px_28px_-12px_rgba(11,26,58,0.45)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2"
            >
              Learn More
            </a>
          </motion.div>

          <div className="relative lg:col-span-7">
            {/* Animated amber ribbon backdrop */}
            <motion.svg
              aria-hidden="true"
              viewBox="0 0 600 420"
              className="pointer-events-none absolute -left-8 -top-6 -z-10 h-[112%] w-[112%]"
              fill="none"
              animate={reduced ? undefined : { y: [0, -8, 0], rotate: [0, 1.2, 0] }}
              transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            >
              <path
                d="M70 190 C130 60, 260 280, 320 120 C370 -10, 490 140, 540 240 C580 320, 420 380, 330 280 C240 180, 120 330, 70 190 Z"
                stroke="#F5B041"
                strokeWidth="54"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="opacity-85"
              />
            </motion.svg>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {pillars.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={reduced ? false : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.65, ease: EASE, delay: i * 0.08 }}
                  className={i % 2 === 1 ? "sm:translate-y-4" : undefined}
                >
                  <TiltCard
                    range={6}
                    className="rounded-[22px] bg-white p-6 shadow-[0_22px_48px_-22px_rgba(11,26,58,0.22)] ring-1 ring-ui-200/70"
                  >
                    <div
                      className="inline-flex size-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600"
                      style={{ transform: reduced ? undefined : "translateZ(26px)" }}
                    >
                      <item.icon className="size-5" strokeWidth={2} />
                    </div>
                    <h3
                      className="mt-5 text-[16px] font-semibold leading-snug tracking-[-0.015em] text-ink"
                      style={{ transform: reduced ? undefined : "translateZ(18px)" }}
                    >
                      {item.title}
                    </h3>
                    <p
                      className="mt-2.5 text-[13.5px] leading-relaxed text-ui-500"
                      style={{ transform: reduced ? undefined : "translateZ(12px)" }}
                    >
                      {item.description}
                    </p>
                  </TiltCard>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom block: Centered heading, Left 3D collage, Right interactive 1-2-3 steps */}
        <div>
          <motion.h2
            initial={reduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, ease: EASE }}
            className="mx-auto max-w-[22ch] text-balance text-center text-[clamp(1.9rem,3.4vw,2.9rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-ink"
          >
            Bring The Power Of AI To Your Growth Process
          </motion.h2>

          <div className="mt-14 grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left: Interactive 3D collage */}
            <div className="lg:col-span-6 [perspective:1200px]" {...handlers}>
              <motion.div
                style={{
                  rotateX: reduced ? 0 : rotateX,
                  rotateY: reduced ? 0 : rotateY,
                  transformStyle: "preserve-3d",
                }}
                className="relative mx-auto grid max-w-[520px] grid-cols-12 gap-4"
              >
                {/* Floating 3D spheres */}
                <motion.span
                  aria-hidden="true"
                  animate={reduced ? undefined : { y: [0, -10, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                  style={{ transform: reduced ? undefined : "translateZ(52px)" }}
                  className="pointer-events-none absolute -top-6 left-[58%] z-20 size-5 rounded-full bg-gradient-to-br from-brand-500 to-brand-violet shadow-lg"
                />
                <motion.span
                  aria-hidden="true"
                  animate={reduced ? undefined : { y: [0, 8, 0] }}
                  transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
                  style={{ transform: reduced ? undefined : "translateZ(40px)" }}
                  className="pointer-events-none absolute -top-2 left-[51%] z-20 size-2.5 rounded-full bg-amber-400 shadow-md"
                />

                {/* Left vertical photo card */}
                <motion.div
                  style={{ transform: reduced ? undefined : "translateZ(24px)" }}
                  animate={reduced ? undefined : { y: activeStep === 0 ? -4 : 0 }}
                  transition={{ type: "spring", stiffness: 220, damping: 22 }}
                  className="relative col-span-6 h-[340px] overflow-hidden rounded-[22px] bg-ui-100 shadow-[0_26px_50px_-24px_rgba(11,26,58,0.32)] sm:h-[380px]"
                >
                  <Image
                    src="/images/Social/social2.jpg"
                    alt="AI marketing workspace in action"
                    fill
                    sizes="(max-width: 768px) 50vw, 280px"
                    className="object-cover"
                  />
                </motion.div>

                {/* Right stacked 3D cards */}
                <div className="col-span-6 flex flex-col gap-4 [transform-style:preserve-3d]">
                  {/* Top violet 3D card */}
                  <motion.div
                    style={{ transform: reduced ? undefined : "translateZ(42px)" }}
                    animate={reduced ? undefined : { y: activeStep === 1 ? -6 : [0, -5, 0] }}
                    transition={
                      activeStep === 1
                        ? { type: "spring", stiffness: 240, damping: 20 }
                        : { duration: 6, repeat: Infinity, ease: "easeInOut" }
                    }
                    className="relative flex h-[162px] items-center justify-center overflow-hidden rounded-[22px] bg-gradient-to-br from-[#7C7CF8] to-[#5B5BE6] p-5 text-white shadow-[0_26px_46px_-20px_rgba(79,70,229,0.5)] sm:h-[182px]"
                  >
                    <div className="relative flex items-center gap-3">
                      <span className="flex size-14 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm">
                        <Megaphone className="size-7 text-white" strokeWidth={1.8} />
                      </span>
                      <div className="space-y-1.5">
                        <span className="block rounded-full bg-white/20 px-2.5 py-0.5 text-[10px] font-semibold">
                          Auto-Synced
                        </span>
                        <p className="text-[13px] font-semibold leading-tight">6 Channels Live</p>
                      </div>
                    </div>
                  </motion.div>

                  {/* Bottom amber 3D card */}
                  <motion.div
                    style={{ transform: reduced ? undefined : "translateZ(32px)" }}
                    animate={reduced ? undefined : { y: activeStep === 2 ? -6 : [0, 5, 0] }}
                    transition={
                      activeStep === 2
                        ? { type: "spring", stiffness: 240, damping: 20 }
                        : { duration: 7, repeat: Infinity, ease: "easeInOut" }
                    }
                    className="relative h-[162px] overflow-hidden rounded-[22px] bg-gradient-to-br from-[#FDE047] to-[#F59E0B] p-3 shadow-[0_24px_44px_-20px_rgba(245,158,11,0.45)] sm:h-[182px]"
                  >
                    <div className="relative size-full overflow-hidden rounded-[16px] bg-white/90">
                      <Image
                        src="/images/reviews/review-f2.png"
                        alt="Live review and analytics insights"
                        fill
                        sizes="(max-width: 768px) 50vw, 240px"
                        className="object-cover object-top"
                      />
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </div>

            {/* Right: Interactive 1-2-3 steps */}
            <div className="space-y-3 lg:col-span-6">
              {steps.map((step, i) => {
                const isActive = activeStep === i;
                return (
                  <button
                    key={step.title}
                    type="button"
                    onClick={() => setActiveStep(i)}
                    className={`flex w-full cursor-pointer items-start gap-4 rounded-[20px] p-5 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 ${
                      isActive
                        ? "bg-white shadow-[0_22px_48px_-22px_rgba(11,26,58,0.2)] ring-1 ring-ui-200/70"
                        : "bg-transparent hover:bg-ui-50/80"
                    }`}
                  >
                    <span
                      className={`flex size-9 shrink-0 items-center justify-center rounded-xl text-[13px] font-bold transition-colors ${
                        isActive ? "bg-brand-600 text-white" : "bg-brand-50 text-brand-600"
                      }`}
                    >
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="text-[16px] font-semibold leading-snug tracking-[-0.015em] text-ink">
                        {step.title}
                      </h3>
                      {isActive && (
                        <motion.p
                          initial={reduced ? false : { opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3, ease: EASE }}
                          className="mt-2 text-[14px] leading-relaxed text-ui-500"
                        >
                          {step.description}
                        </motion.p>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
