"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ChevronLeft, ChevronRight, Code2, Globe, Layers, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export type PortfolioWorkItem = {
  id: string;
  titleItalic: string;
  titleBold: string;
  url: string;
  image?: string;
  imageAlt?: string;
  /** Set to "image" for external sites whose server blocks iframe embedding (X-Frame-Options / CSP). */
  previewMode?: "iframe" | "image";
};

export type OurWorkConfig = {
  eyebrow: string;
  headlineLine1Start: string;
  headlineLine1Italic: string;
  headlineLine1End: string;
  headlineLine2Start: string;
  headlineLine2Italic: string;
  headlineLine2End: string;
  aboutLead: string;
  aboutBody: string;
  ctaLabel: string;
  items: PortfolioWorkItem[];
};

const CARD_BADGE_ICONS = [Globe, Sparkles, Layers, Code2] as const;

export default function OurWorkPortfolio({
  config,
  onCtaClick,
}: {
  config: OurWorkConfig;
  onCtaClick?: () => void;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0.22);
  const [isDragging, setIsDragging] = useState(false);
  const dragState = useRef({ active: false, startX: 0, scrollLeft: 0, moved: false });

  const updateProgress = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) {
      setScrollProgress(1);
      return;
    }
    const ratio = el.scrollLeft / maxScroll;
    // Start around 22% filled (matching the visual proportion of 1st viewport) up to 100%
    setScrollProgress(0.22 + ratio * 0.78);
  }, []);

  useEffect(() => {
    updateProgress();
    window.addEventListener("resize", updateProgress);
    return () => window.removeEventListener("resize", updateProgress);
  }, [updateProgress]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!el) return;
    // Allow normal clicks on links/buttons inside cards
    if ((e.target as HTMLElement).closest("a, button")) return;
    dragState.current = {
      active: true,
      startX: e.clientX,
      scrollLeft: el.scrollLeft,
      moved: false,
    };
    setIsDragging(true);
    el.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!el || !dragState.current.active) return;
    const dx = e.clientX - dragState.current.startX;
    if (Math.abs(dx) > 4) dragState.current.moved = true;
    el.scrollLeft = dragState.current.scrollLeft - dx * 1.15;
    updateProgress();
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!dragState.current.active) return;
    dragState.current.active = false;
    setIsDragging(false);
    if (el && el.hasPointerCapture(e.pointerId)) {
      el.releasePointerCapture(e.pointerId);
    }
  };

  const scrollByCard = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 360, behavior: "smooth" });
  };

  return (
    <section
      id="our-work"
      aria-label="Our Work"
      className="scroll-mt-24 overflow-x-clip bg-white py-16 font-hero text-ink md:py-24"
    >
      {/* Top Editorial Header */}
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="relative">
          {/* Top-left meta label */}
          <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.14em] text-ink/55 md:mb-0 lg:absolute lg:left-0 lg:top-2">
            {config.eyebrow}
          </p>

          {/* Large editorial two-line headline */}
          <div className="relative mx-auto max-w-[1100px] lg:pt-1">

            <h2 className="text-[clamp(2.25rem,5.2vw,4.5rem)] font-medium leading-[1.06] tracking-[-0.035em] text-ink">
              <span className="block md:pl-[28%] lg:pl-[33%]">
                {config.headlineLine1Start}{" "}
                <em className="font-hero-serif text-[1.08em] font-normal italic tracking-[-0.02em]">
                  {config.headlineLine1Italic}
                </em>{" "}
                {config.headlineLine1End}
              </span>
              <span className="block md:pl-[4%] lg:pl-[6%]">
                {config.headlineLine2Start}{" "}
                <em className="font-hero-serif text-[1.08em] font-normal italic tracking-[-0.02em]">
                  {config.headlineLine2Italic}
                </em>{" "}
                {config.headlineLine2End}
              </span>
            </h2>

            {/* Sub-copy and pill + circle CTA */}
            <div className="mt-7 md:mt-8 md:pl-[34%] lg:pl-[38%]">
              <p className="max-w-[30rem] text-[14.5px] leading-relaxed text-ink/65">
                <span className="font-semibold text-ink">{config.aboutLead}</span>{" "}
                {config.aboutBody}
              </p>

              <div className="mt-5 flex items-center gap-2">
                {onCtaClick ? (
                  <>
                    <button
                      type="button"
                      onClick={onCtaClick}
                      className="inline-flex h-11 cursor-pointer items-center justify-center rounded-full bg-ink px-7 text-[11.5px] font-semibold uppercase tracking-[0.12em] text-white shadow-[0_12px_28px_-10px_rgba(7,20,46,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-ink-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                    >
                      {config.ctaLabel}
                    </button>
                    <button
                      type="button"
                      onClick={onCtaClick}
                      aria-label={config.ctaLabel}
                      className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-ink/30 bg-white text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-ink hover:bg-ink hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                    >
                      <ChevronRight className="size-4" strokeWidth={2} />
                    </button>
                  </>
                ) : (
                  <>
                    <a
                      href="tel:+919677331991"
                      className="inline-flex h-11 cursor-pointer items-center justify-center rounded-full bg-ink px-7 text-[11.5px] font-semibold uppercase tracking-[0.12em] text-white shadow-[0_12px_28px_-10px_rgba(7,20,46,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-ink-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                    >
                      {config.ctaLabel}
                    </a>
                    <a
                      href="tel:+919677331991"
                      aria-label={config.ctaLabel}
                      className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-ink/30 bg-white text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-ink hover:bg-ink hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                    >
                      <ChevronRight className="size-4" strokeWidth={2} />
                    </a>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Horizontal Draggable Portfolio Cards */}
      <div className="relative mt-12 md:mt-16">
        <div
          ref={trackRef}
          onScroll={updateProgress}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className={cn(
            "flex gap-4 overflow-x-auto px-4 pb-2 [-ms-overflow-style:none] [scrollbar-width:none] sm:gap-5 sm:px-6 lg:px-[max(2rem,calc((100vw-1320px)/2+2rem))] [&::-webkit-scrollbar]:hidden",
            isDragging && "select-none"
          )}
        >
          {config.items.map((item) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => {
                if (dragState.current.moved) e.preventDefault();
              }}
              aria-label={`Visit ${item.titleItalic} ${item.titleBold}`}
              className="group relative block h-[410px] w-[78vw] shrink-0 cursor-pointer overflow-hidden rounded-[26px] bg-ui-100 shadow-[0_20px_44px_-24px_rgba(7,20,46,0.35)] outline-none transition-transform duration-300 hover:-translate-y-1 focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-4 sm:h-[450px] sm:w-[325px] lg:h-[470px] lg:w-[345px]"
            >
              {item.previewMode === "image" && item.image ? (
                <Image
                  src={item.image}
                  alt={item.imageAlt ?? `${item.titleItalic} ${item.titleBold}`}
                  fill
                  sizes="(min-width: 1024px) 345px, (min-width: 640px) 325px, 78vw"
                  className="pointer-events-none object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              ) : (
                <iframe
                  src={item.url}
                  title={`${item.titleItalic} ${item.titleBold} live preview`}
                  loading="lazy"
                  tabIndex={-1}
                  sandbox="allow-scripts allow-same-origin"
                  className="pointer-events-none absolute inset-0 h-[370%] w-[370%] origin-top-left scale-[0.2703] border-0 bg-white"
                />
              )}

              {/* Subtle top & bottom gradient scrims for crisp contrast */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/25"
              />

              {/* Top bar: LEARN DETAILS pill + circular > button */}
              <div className="absolute inset-x-4 top-4 z-10 flex items-center justify-between">
                <span className="inline-flex items-center rounded-full bg-white/90 px-3.5 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-ink backdrop-blur-sm transition-colors group-hover:bg-white">
                  LEARN DETAILS
                </span>
                <span className="flex size-9 items-center justify-center rounded-full bg-white text-ink shadow-sm transition-transform duration-200 group-hover:scale-105">
                  <ChevronRight className="size-4" strokeWidth={2} />
                </span>
              </div>

              {/* Bottom-left stepped white title tab */}
              <div className="absolute bottom-3.5 left-3.5 z-10 max-w-[78%] transition-transform duration-200 group-hover:-translate-y-0.5">
                <span className="inline-block rounded-t-[16px] rounded-br-[12px] bg-white px-4 pb-0.5 pt-2 font-hero-serif text-[1.45rem] italic leading-[1.08] tracking-[-0.01em] text-ink shadow-[0_8px_20px_-8px_rgba(7,20,46,0.25)]">
                  {item.titleItalic}
                </span>
                <span className="-mt-1 block rounded-b-[16px] rounded-tr-[16px] bg-white px-4 pb-2.5 pt-1 text-[1.18rem] font-semibold leading-[1.15] tracking-[-0.025em] text-ink shadow-[0_12px_24px_-10px_rgba(7,20,46,0.28)]">
                  {item.titleBold}
                </span>
              </div>

              {/* Bottom-right vertical stack of small icon circles + action circle */}
              <div className="absolute bottom-3.5 right-3.5 z-10 flex flex-col items-center gap-1.5">
                {CARD_BADGE_ICONS.map((Icon, idx) => (
                  <span
                    key={idx}
                    aria-hidden="true"
                    className="flex size-5 items-center justify-center rounded-full bg-white/90 text-ink/75 shadow-xs backdrop-blur-sm"
                  >
                    <Icon className="size-2.5" strokeWidth={2} />
                  </span>
                ))}
                <span className="mt-0.5 flex size-7 items-center justify-center rounded-full bg-white text-ink shadow-sm transition-transform duration-200 group-hover:scale-110">
                  <ArrowUpRight className="size-3.5" strokeWidth={2.2} />
                </span>
              </div>
            </a>
          ))}
        </div>

        {/* Bottom progress bar + subtle prev/next keyboard-accessible controls */}
        <div className="mx-auto mt-7 flex max-w-[1320px] items-center gap-4 px-4 sm:px-6 lg:px-8">
          <div className="relative h-[2px] flex-1 overflow-hidden rounded-full bg-ink/15">
            <div
              className="h-full rounded-full bg-ink transition-[width] duration-150 ease-out"
              style={{ width: `${Math.min(100, Math.max(15, scrollProgress * 100))}%` }}
            />
          </div>
          <div className="flex items-center gap-1.5 lg:hidden">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="Scroll portfolio left"
              className="flex size-8 items-center justify-center rounded-full border border-ink/20 text-ink hover:border-ink"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="Scroll portfolio right"
              className="flex size-8 items-center justify-center rounded-full border border-ink/20 text-ink hover:border-ink"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
