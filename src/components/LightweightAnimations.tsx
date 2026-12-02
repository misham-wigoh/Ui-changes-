"use client";

import { motion } from "framer-motion";
import {
  CalendarCheck,
  Check,
  Heart,
  Mail,
  MapPin,
  MessageSquare,
  Search,
  Send,
  Share2,
  Sparkles,
  Star,
  TrendingUp,
  UserCheck,
} from "lucide-react";

type ProductKey = "conversations" | "localSeo" | "reviews" | "social" | "emails" | "crm";
type OutcomeId = "found" | "reputation" | "connect" | "experience";

/**
 * Lightweight GPU-accelerated UI micro-animations for homepage Product cards.
 * Replaces heavy WASM Lottie players with zero-network-cost, crisp vector motion.
 */
export function ProductAnimation({
  productKey,
  accent,
  reduce,
}: {
  productKey: ProductKey;
  accent: string;
  reduce: boolean;
}) {
  switch (productKey) {
    case "conversations":
      return (
        <div className="flex h-full w-full flex-col justify-center gap-2 px-3">
          <motion.div
            animate={reduce ? undefined : { y: [0, -3, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="self-start rounded-2xl rounded-bl-sm bg-white/95 px-3.5 py-2 text-[12px] font-medium text-[#0b1a3a] shadow-sm"
          >
            Do you have openings today at 3 PM?
          </motion.div>
          <motion.div
            animate={reduce ? undefined : { y: [0, 3, 0] }}
            transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
            className="flex items-center gap-2 self-end rounded-2xl rounded-br-sm px-3.5 py-2 text-[12px] font-medium text-white shadow-md"
            style={{ backgroundColor: accent }}
          >
            <Sparkles className="size-3.5 shrink-0" />
            <span>Yes! Booked you for 3:00 PM ✓</span>
          </motion.div>
          <div className="mt-1 flex items-center gap-2 self-start rounded-full bg-white/80 px-3 py-1.5 text-[11px] text-[#0b1a3a]/70 shadow-xs">
            <span className="flex gap-1">
              {[0, 1, 2].map((i) => (
                <motion.span
                  key={i}
                  className="size-1.5 rounded-full"
                  style={{ backgroundColor: accent }}
                  animate={reduce ? undefined : { opacity: [0.3, 1, 0.3], y: [0, -2, 0] }}
                  transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
                />
              ))}
            </span>
            <span>AI Agent online 24/7</span>
          </div>
        </div>
      );

    case "localSeo":
      return (
        <div className="flex h-full w-full flex-col justify-center gap-2 px-3">
          <motion.div
            animate={reduce ? undefined : { y: [0, -4, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            className="flex items-center justify-between rounded-xl bg-white/95 px-3.5 py-2.5 shadow-sm"
          >
            <div className="flex items-center gap-2.5">
              <span
                className="flex size-8 items-center justify-center rounded-lg text-white"
                style={{ backgroundColor: accent }}
              >
                <MapPin className="size-4" />
              </span>
              <div>
                <p className="text-[12px] font-semibold text-[#0b1a3a]">Top Local Pack</p>
                <p className="text-[10px] text-[#0b1a3a]/55">100+ Directories Synced</p>
              </div>
            </div>
            <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
              #1 Rank
            </span>
          </motion.div>

          <div className="flex items-center gap-2 rounded-xl bg-white/80 px-3 py-2 text-[11px] text-[#0b1a3a]/75 shadow-xs">
            <Search className="size-3.5" style={{ color: accent }} />
            <span className="flex-1 truncate font-medium">“best clinic near me”</span>
            <TrendingUp className="size-3.5 text-emerald-600" />
          </div>
        </div>
      );

    case "reviews":
      return (
        <div className="flex h-full w-full flex-col justify-center gap-2 px-3">
          <motion.div
            animate={reduce ? undefined : { y: [0, -4, 0] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
            className="rounded-xl bg-white/95 p-3 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <div className="flex gap-0.5">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="size-3.5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="text-[11px] font-semibold text-emerald-600">+42 this month</span>
            </div>
            <p className="mt-1.5 text-[11.5px] font-medium text-[#0b1a3a]">
              “Fastest booking and super friendly team!”
            </p>
          </motion.div>

          <motion.div
            animate={reduce ? undefined : { x: [0, 3, 0] }}
            transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
            className="flex items-center gap-2 self-end rounded-full bg-white/90 px-3 py-1.5 text-[11px] font-medium text-[#0b1a3a] shadow-xs"
          >
            <Sparkles className="size-3" style={{ color: accent }} />
            <span>AI Reply posted in 8s</span>
          </motion.div>
        </div>
      );

    case "social":
      return (
        <div className="flex h-full w-full flex-col justify-center gap-2 px-3">
          <motion.div
            animate={reduce ? undefined : { y: [0, -4, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            className="rounded-xl bg-white/95 p-3 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-[11px] font-semibold text-[#0b1a3a]">
                <Share2 className="size-3.5" style={{ color: accent }} />
                Auto-Scheduled Post
              </span>
              <span className="rounded-full bg-violet-100 px-2 py-0.5 text-[10px] font-semibold text-violet-700">
                Live
              </span>
            </div>
            <div className="mt-2 flex items-center justify-between border-t border-slate-100 pt-2 text-[11px] text-[#0b1a3a]/70">
              <span className="flex items-center gap-1 font-medium text-rose-500">
                <Heart className="size-3 fill-rose-500" /> 1.4K
              </span>
              <span>3.2x Reach</span>
              <span className="font-semibold text-emerald-600">IG · FB · LI</span>
            </div>
          </motion.div>
        </div>
      );

    case "emails":
      return (
        <div className="flex h-full w-full flex-col justify-center gap-2 px-3">
          <motion.div
            animate={reduce ? undefined : { y: [0, -4, 0] }}
            transition={{ duration: 4.3, repeat: Infinity, ease: "easeInOut" }}
            className="rounded-xl bg-white/95 p-3 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span
                  className="flex size-7 items-center justify-center rounded-lg text-white"
                  style={{ backgroundColor: accent }}
                >
                  <Mail className="size-3.5" />
                </span>
                <span className="text-[12px] font-semibold text-[#0b1a3a]">VIP Win-Back Flow</span>
              </div>
              <Send className="size-3.5 text-[#0b1a3a]/40" />
            </div>
            <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
              <motion.div
                className="h-full rounded-full"
                style={{ backgroundColor: accent }}
                animate={reduce ? { width: "78%" } : { width: ["35%", "82%", "78%"] }}
                transition={{ duration: 3.5, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
              />
            </div>
            <p className="mt-1.5 flex justify-between text-[10.5px] font-medium text-[#0b1a3a]/65">
              <span>48% Open Rate</span>
              <span className="text-emerald-600">+31 Bookings</span>
            </p>
          </motion.div>
        </div>
      );

    case "crm":
      return (
        <div className="flex h-full w-full flex-col justify-center gap-2 px-3">
          <motion.div
            animate={reduce ? undefined : { y: [0, -3, 0] }}
            transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut" }}
            className="flex items-center justify-between rounded-xl bg-white/95 px-3 py-2.5 shadow-sm"
          >
            <div className="flex items-center gap-2.5">
              <span
                className="flex size-8 items-center justify-center rounded-full text-white"
                style={{ backgroundColor: accent }}
              >
                <UserCheck className="size-4" />
              </span>
              <div>
                <p className="text-[12px] font-semibold text-[#0b1a3a]">Unified Customer Card</p>
                <p className="text-[10px] text-[#0b1a3a]/55">Chat · Call · Review · Order</p>
              </div>
            </div>
            <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
              Booked
            </span>
          </motion.div>
          <div className="grid grid-cols-3 gap-1.5 text-center text-[10px] font-semibold">
            <span className="rounded-lg bg-white/85 py-1.5 text-[#0b1a3a]/70">Lead</span>
            <span className="rounded-lg bg-white/95 py-1.5 text-[#0b1a3a] shadow-xs">Qualified</span>
            <span className="rounded-lg py-1.5 text-white shadow-xs" style={{ backgroundColor: accent }}>
              Converted ✓
            </span>
          </div>
        </div>
      );
  }
}

/**
 * Lightweight animated showcase scenes for the Outcomes section.
 */
export function OutcomeAnimation({
  outcomeId,
  accent,
  reduce,
}: {
  outcomeId: OutcomeId;
  accent: string;
  reduce: boolean;
}) {
  switch (outcomeId) {
    case "found":
      return (
        <div className="flex h-full w-full flex-col items-center justify-center gap-4 p-4">
          <motion.div
            animate={reduce ? undefined : { y: [0, -5, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-full max-w-[26rem] rounded-2xl bg-white/95 p-4 shadow-lg"
          >
            <div className="flex items-center gap-2.5 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-2 text-[13px] text-[#0b1a3a]">
              <Search className="size-4" style={{ color: accent }} />
              <span className="font-medium">Top rated service near me</span>
            </div>
            <div className="mt-3 space-y-2">
              {[
                { name: "Your Business", rank: "#1", badge: "4.9 ★ (248)", active: true },
                { name: "Local Competitor A", rank: "#2", badge: "4.2 ★ (64)", active: false },
              ].map((row) => (
                <div
                  key={row.name}
                  className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-[12px] ${
                    row.active ? "bg-sky-50 ring-1 ring-sky-200" : "bg-slate-50/70 opacity-70"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className="flex size-6 items-center justify-center rounded-full text-[11px] font-bold text-white"
                      style={{ backgroundColor: row.active ? accent : "#94a3b8" }}
                    >
                      {row.rank}
                    </span>
                    <span className="font-semibold text-[#0b1a3a]">{row.name}</span>
                  </div>
                  <span className="font-medium text-[#0b1a3a]/70">{row.badge}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      );

    case "reputation":
      return (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-4">
          {[
            { name: "Elena R.", quote: "Booked in 30 seconds and incredible care!", delay: 0 },
            { name: "Marcus T.", quote: "Always responsive, best experience in town.", delay: 0.35 },
          ].map((rev) => (
            <motion.div
              key={rev.name}
              animate={reduce ? undefined : { y: [0, -4, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: rev.delay }}
              className="w-full max-w-[25rem] rounded-2xl bg-white/95 p-4 shadow-lg"
            >
              <div className="flex items-center justify-between">
                <span className="text-[13px] font-semibold text-[#0b1a3a]">{rev.name}</span>
                <div className="flex gap-0.5">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} className="size-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
              </div>
              <p className="mt-1.5 text-[12.5px] text-[#0b1a3a]/75">“{rev.quote}”</p>
            </motion.div>
          ))}
        </div>
      );

    case "connect":
      return (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-4">
          <div className="w-full max-w-[25rem] space-y-2.5 rounded-2xl bg-white/95 p-4 shadow-lg">
            <div className="flex items-center gap-2 text-[12px] font-semibold text-[#0b1a3a]">
              <MessageSquare className="size-4" style={{ color: accent }} />
              <span>Omnichannel AI Assistant</span>
              <span className="ml-auto rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] text-emerald-700">
                Active
              </span>
            </div>
            <div className="rounded-xl bg-slate-100 px-3 py-2 text-[12px] text-[#0b1a3a]">
              Hi, can I schedule a consultation for Friday?
            </div>
            <motion.div
              animate={reduce ? undefined : { scale: [1, 1.02, 1] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
              className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-[12px] font-medium text-white shadow-sm"
              style={{ backgroundColor: accent }}
            >
              <CalendarCheck className="size-4 shrink-0" />
              <span>Confirmed for Friday · 10:30 AM</span>
            </motion.div>
          </div>
        </div>
      );

    case "experience":
      return (
        <div className="flex h-full w-full flex-col items-center justify-center p-4">
          <motion.div
            animate={reduce ? undefined : { y: [0, -4, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-full max-w-[25rem] rounded-2xl bg-white/95 p-4 shadow-lg"
          >
            <p className="text-[12px] font-semibold uppercase tracking-wider text-[#0b1a3a]/50">
              Automated Retention Journey
            </p>
            <div className="mt-3 space-y-2.5">
              {[
                { step: "1. Instant Welcome Message", status: "Sent" },
                { step: "2. Post-Visit Review Invite", status: "5.0 ★" },
                { step: "3. 30-Day Re-Booking Offer", status: "Booked" },
              ].map((item) => (
                <div
                  key={item.step}
                  className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2 text-[12px]"
                >
                  <span className="flex items-center gap-2 font-medium text-[#0b1a3a]">
                    <span
                      className="flex size-5 items-center justify-center rounded-full text-white"
                      style={{ backgroundColor: accent }}
                    >
                      <Check className="size-3" strokeWidth={3} />
                    </span>
                    {item.step}
                  </span>
                  <span className="font-semibold text-emerald-600">{item.status}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      );
  }
}
