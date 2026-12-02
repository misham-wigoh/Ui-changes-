import dynamic from "next/dynamic";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  Layers,
  Rocket,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { button } from "@/lib/buttonStyles";
import ServicesHero3D from "@/components/services/ServicesHero3D";

const ScrollServiceRail = dynamic(() => import("@/components/services/ScrollServiceRail"));
const InteractiveServiceStudio = dynamic(() => import("@/components/services/InteractiveServiceStudio"));
const HowWeDeliver3D = dynamic(() => import("@/components/services/HowWeDeliver3D"));

const BENEFITS = [
  { icon: Rocket, title: "Fast Turnaround", desc: "Go from kickoff to live launch in weeks, not quarters.", iconBg: "bg-brand-blue" },
  { icon: Sparkles, title: "AI-First Architecture", desc: "Every website and workflow is built to capture and convert leads automatically.", iconBg: "bg-brand-violet" },
  { icon: Layers, title: "All-In-One Stack", desc: "Seamlessly connected with AiMT CRM, Reviews, Local SEO, and Social.", iconBg: "bg-brand-sky" },
  { icon: TrendingUp, title: "Measurable ROI", desc: "Track every call, chat, booking, and campaign in one clear dashboard.", iconBg: "bg-brand-emerald" },
  { icon: Clock, title: "24/7 Dedicated Support", desc: "Direct access to our engineering and creative specialists whenever you need.", iconBg: "bg-brand-amber" },
  { icon: ShieldCheck, title: "Enterprise Reliability", desc: "HIPAA-conscious practices, SSL security, and 99.9% uptime standards.", iconBg: "bg-brand-indigo" },
] as const;

/* ---------- Interactive 3D Tilt Preview Card ---------- */

/* ---------- Main Services Page ---------- */

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-white font-hero text-ink">
      {/* 1. 3D Animated Services Hero */}
      <ServicesHero3D />

      {/* 2. Scroll-Driven Horizontal Service Cards Rail */}
      <ScrollServiceRail />

      {/* 3. Interactive Service Studio (Sprint Board & 14-day timeline) */}
      <InteractiveServiceStudio />

      {/* 4. Interactive 3D Delivery Process */}
      <HowWeDeliver3D />

      {/* 5. Why Choose Us + Conversion CTA (Contained Architectural Frame) */}
      <section className="bg-ui-50/70 px-4 py-12 font-hero text-ink sm:px-6 md:py-16 lg:px-8">
        <div className="mx-auto max-w-[1320px]">
          <div className="overflow-hidden rounded-[36px] border border-ui-200/90 bg-white p-6 shadow-[0_32px_80px_-28px_rgba(11,26,58,0.12)] sm:p-10 lg:p-12">
            {/* Top Editorial Row */}
            <div className="flex flex-col justify-between gap-8 border-b border-ui-200/80 pb-10 lg:flex-row lg:items-end">
              <div className="max-w-[38rem]">
                <h2 className="text-balance text-[clamp(2rem,3.8vw,3.3rem)] font-light leading-[1.06] tracking-[-0.03em] text-ink">
                  Why Leading Businesses{" "}
                  <em className="font-hero-serif text-[1.12em] font-normal italic tracking-[-0.02em] text-brand-600">
                    Partner
                  </em>{" "}
                  With AiMT
                </h2>
                <p className="mt-4 max-w-[32rem] text-[15.5px] font-light leading-relaxed text-ui-600">
                  Built for speed, reliability, and measurable pipeline growth—without bloated agency retainers.
                </p>
              </div>

              {/* 3 Inline Trust Metrics */}
              <div className="grid grid-cols-3 gap-4 sm:gap-10">
                {[
                  { value: "14 Days", label: "Avg. Launch" },
                  { value: "24/7", label: "AI Lead Capture" },
                  { value: "99.9%", label: "Uptime SLA" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p className="text-xl font-bold tracking-tight text-ink sm:text-3xl">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-[11px] font-medium text-ui-500 sm:text-xs">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Middle 6-Point Compact Grid */}
            <div className="grid gap-x-10 gap-y-8 py-10 sm:grid-cols-2 lg:grid-cols-3">
              {BENEFITS.map((item) => {
                const BIcon = item.icon;
                return (
                  <div key={item.title} className="group flex items-start gap-4">
                    <span
                      className={cn(
                        "mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-xl text-white shadow-xs transition-transform duration-200 group-hover:-translate-y-0.5",
                        item.iconBg
                      )}
                    >
                      <BIcon className="size-4.5" strokeWidth={2.2} />
                    </span>
                    <div>
                      <h3 className="text-[15.5px] font-semibold tracking-tight text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-[13.5px] font-light leading-relaxed text-ui-600">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Full-Width Dark-Ink Conversion Bar */}
            <div className="relative overflow-hidden rounded-[26px] bg-gradient-to-r from-ink via-ink-deep to-ink-night p-7 text-white shadow-[0_24px_50px_-20px_rgba(7,20,46,0.45)] sm:p-9">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 size-56 rounded-full bg-brand-blue/25 blur-3xl"
              />
              <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
                <div className="max-w-[36rem]">
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-white/90">
                    <span className="size-2 rounded-full bg-brand-emerald" />
                    Free 20-Min Strategy Session · Quote in 24h
                  </div>
                  <h3 className="mt-3.5 text-balance text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">
                    Ready to build your digital growth engine?
                  </h3>
                  <p className="mt-2 text-[14.5px] font-light text-white/75">
                    Leave with a 14-day launch roadmap, speed &amp; SEO audit notes, and fixed-scope pricing.
                  </p>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a
                    href="tel:+919677331991"
                    className={cn(button.onDark, "group shrink-0")}
                  >
                    Book Free Consultation
                    <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </a>
                  <Link
                    href="/products"
                    className={cn(button.ghostOnDark, "shrink-0")}
                  >
                    Explore Products
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
