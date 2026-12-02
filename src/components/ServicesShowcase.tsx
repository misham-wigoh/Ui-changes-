"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { palette } from "@/lib/palette";

// Dot colours come from the hero palette (cyan, violet, amber) plus emerald from the old cards.
// Each image shows the work the card is about: a website/storefront, an omnichannel
// automation network, a designed social post, and a customer using the product suite.
const CARDS = [
  { key: "website", href: "/services/website", src: "/images/services/website-services.jpg", position: "50% 50%", dot: palette.aqua },
  { key: "aiAutomation", href: "/services/ai-automation", src: "/images/services/ai-automation-v3.jpg", position: "50% 50%", dot: palette.violet },
  { key: "creativeDesign", href: "/services/creative-design", src: "/images/services/creative-design-v2.jpg", position: "50% 50%", dot: palette.amber },
  { key: "aiProducts", href: "/products", src: "/images/services/ai-products-v3.jpg", position: "50% 50%", dot: palette.mint },
] as const;

/**
 * Four equal service cards in a row. The card you hover (or focus, or tap) grows to show its
 * description and a "Learn more" link while the others shrink; moving away restores the equal
 * row. On phones they stack and the active one grows taller.
 */
const ServicesShowcase = () => {
  const t = useTranslations("services");
  const tc = useTranslations("common");
  // Nothing is expanded until a card is hovered, focused or tapped.
  const [active, setActive] = useState<number | null>(null);

  const handleClick = (i: number) => {
    // On touch screens a second tap closes the card; with a mouse, hover already did the work.
    const touch = window.matchMedia("(hover: none)").matches;
    setActive((prev) => (touch && prev === i ? null : i));
  };

  return (
    <section className="bg-gradient-to-b from-white via-ui-50 to-white px-3 pb-3 pt-16 font-hero text-ink md:px-4 md:pb-4 md:pt-24">
      <h2 className="mx-auto mb-10 max-w-[18em] text-balance text-center text-[clamp(2rem,4.2vw,4.5rem)] font-light leading-[1.05] tracking-[-0.03em] md:mb-14">
        {t("title")}{" "}
        <em className="font-hero-serif text-[1.12em] font-normal italic tracking-[-0.02em] text-brand-600">
          {t("titleHighlight")}
        </em>
      </h2>

      <div
        className="flex flex-col gap-3 md:h-[clamp(440px,38vw,640px)] md:flex-row md:gap-4"
        onMouseLeave={() => setActive(null)}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setActive(null);
        }}
      >
        {CARDS.map((card, i) => {
          const isActive = i === active;
          return (
            <article
              key={card.key}
              tabIndex={0}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => handleClick(i)}
              style={{ flexGrow: isActive ? 4 : 1 }}
              className={cn(
                "relative min-w-0 basis-auto cursor-pointer overflow-hidden rounded-[16px] bg-ui-900 border border-ui-200/60 shadow-[0_8px_24px_rgba(15,23,42,0.08)] outline-none transition-[flex-grow,height] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:ring-2 focus-visible:ring-brand-500 md:basis-0",
                isActive ? "h-[30rem] md:h-auto" : "h-60 md:h-auto"
              )}
            >
              <Image
                src={card.src}
                alt=""
                fill
                sizes="(min-width: 768px) 75vw, 100vw"
                className={cn(
                  "object-cover transition-transform duration-[1200ms] ease-out",
                  isActive ? "scale-105" : "scale-100"
                )}
                style={{ objectPosition: card.position }}
              />

              {/* Legibility overlays */}
              <div className="absolute inset-x-0 bottom-0 h-[45%] bg-gradient-to-t from-ui-950/85 via-ui-950/35 to-transparent" />
              <div
                className={cn(
                  "absolute inset-0 bg-gradient-to-r from-ui-950/55 via-ui-950/15 to-transparent transition-opacity duration-700",
                  isActive ? "opacity-100" : "opacity-0"
                )}
              />

              {/* Colour dot */}
              <span className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 shadow-md backdrop-blur-sm md:left-5 md:top-5">
                <span className="h-3.5 w-3.5 rounded-full" style={{ backgroundColor: card.dot }} />
              </span>

              <div className="absolute inset-x-0 bottom-0 p-5 lg:p-8 text-white">
                <h3 className="text-[clamp(1.25rem,1.9vw,2.3rem)] font-light leading-[1.1] tracking-[-0.02em]">
                  {t(`cards.${card.key}.title`)}
                </h3>
                <p className="mt-2 text-[clamp(0.9rem,1vw,1.1rem)] font-light leading-snug text-white/90">
                  {t(`cards.${card.key}.subtitle`)}
                </p>

                {/* Fixed-width copy so it never reflows while the card is growing */}
                <div
                  aria-hidden={!isActive}
                  className={cn(
                    "grid transition-[grid-template-rows,opacity] duration-500",
                    isActive ? "grid-rows-[1fr] opacity-100 delay-300" : "grid-rows-[0fr] opacity-0"
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="mt-3 w-[min(30rem,calc(100vw-4rem))] text-[clamp(1rem,1.15vw,1.25rem)] font-light leading-snug text-white/85">
                      {t(`cards.${card.key}.description`)}
                    </p>
                    <Link
                      href={card.href}
                      tabIndex={isActive ? 0 : -1}
                      className="mt-5 inline-flex h-12 items-center justify-center gap-2 rounded-[10px] bg-white px-6 text-[16px] font-medium text-ink shadow-[0_16px_40px_rgba(0,0,0,0.3)] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      {tc("learnMore")}
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default ServicesShowcase;
