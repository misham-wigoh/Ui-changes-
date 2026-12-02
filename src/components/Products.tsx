"use client";

import { type CSSProperties, type PointerEvent } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { usePrefersReducedMotion, useTilt } from "@/lib/useTilt";
import { tint, tone } from "@/lib/palette";
import { ProductAnimation } from "@/components/LightweightAnimations";

const EASE = [0.16, 1, 0.3, 1] as const;
/** How far a card turns toward the pointer, in degrees. The first version used 9; this is 30% of that. */
const TILT_DEG = 2.7;

type ProductKey = "conversations" | "localSeo" | "reviews" | "social" | "emails" | "crm";

type CardDef = {
  key: ProductKey;
  href: string;
  /** Pastel stage the animation sits on, and the stronger colour for text and glow. */
  stage: [string, string];
  accent: string;
};

const CARDS: CardDef[] = [
  { key: "conversations", href: "/products/conversations", ...tone("sky") },
  { key: "localSeo", href: "/products/listings", ...tone("blue") },
  { key: "reviews", href: "/products/reviews", ...tone("amber") },
  { key: "social", href: "/products/social", ...tone("violet") },
  { key: "emails", href: "/products/emails", ...tone("rose") },
  { key: "crm", href: "/products/crm", ...tone("teal") },
];

/**
 * One product card. It turns very slightly toward the pointer (TILT_DEG), its layers sit at
 * different depths (surface, stage, animation, copy), and a soft highlight in the product's
 * colour follows the pointer across the surface.
 */
const ProductCard = ({ card, index }: { card: CardDef; index: number }) => {
  const t = useTranslations("products");
  const reduce = usePrefersReducedMotion();
  const { rotateX, rotateY, handlers } = useTilt(TILT_DEG, { stiffness: 90, damping: 20 });

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    handlers.onPointerMove(e);
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
    e.currentTarget.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 56, rotateX: 14 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.9, ease: EASE, delay: (index % 3) * 0.1 }}
      style={{ transformPerspective: 1400 }}
      className="h-full"
    >
      <Link
        href={card.href}
        className="group block h-full cursor-pointer rounded-[24px] outline-none focus-visible:ring-2 focus-visible:ring-offset-4 focus-visible:ring-offset-mist"
        style={{ "--tw-ring-color": card.accent } as CSSProperties}
      >
        <div className="h-full [perspective:1100px]">
          <motion.div
            onPointerLeave={handlers.onPointerLeave}
            onPointerMove={onMove}
            style={{ rotateX: reduce ? 0 : rotateX, rotateY: reduce ? 0 : rotateY, transformStyle: "preserve-3d" }}
            className="relative flex h-full flex-col rounded-[24px] p-2.5"
          >
            {/* Surface */}
            <div
              className="absolute inset-0 rounded-[24px] border border-white bg-white shadow-[0_2px_0_rgba(255,255,255,0.9)_inset,0_34px_60px_-32px_rgba(11,26,58,0.45),0_10px_22px_-12px_rgba(11,26,58,0.25)] transition-shadow duration-500 group-hover:shadow-[0_2px_0_rgba(255,255,255,0.9)_inset,0_50px_80px_-34px_rgba(11,26,58,0.55),0_14px_28px_-12px_rgba(11,26,58,0.3)]"
            />
            {/* Pointer highlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-[24px] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              style={{
                background: `radial-gradient(360px circle at var(--mx, 50%) var(--my, 0%), ${tint(card.accent, 15)}, transparent 62%)`,
              }}
            />

            {/* Stage with the product animation, lifted off the surface */}
            <div className="relative [transform-style:preserve-3d] [transform:translateZ(26px)]">
              <div
                className="absolute inset-0 rounded-[18px] shadow-[inset_0_-14px_30px_-18px_rgba(11,26,58,0.28),0_18px_30px_-18px_rgba(11,26,58,0.35)]"
                style={{ background: `linear-gradient(145deg, ${card.stage[0]}, ${card.stage[1]})` }}
              />
              <div className="relative h-[9rem] p-2.5 [transform:translateZ(34px)] md:h-[9.5rem] lg:h-[9.75rem]">
                <ProductAnimation productKey={card.key} accent={card.accent} reduce={reduce} />
              </div>
            </div>

            {/* Copy */}
            <div className="relative flex flex-1 flex-col px-2.5 pb-2 pt-3.5 [transform:translateZ(14px)]">
              <h3 className="text-[1.12rem] font-medium leading-snug tracking-[-0.015em] text-ink">
                {t(`items.${card.key}.subtitle`)}
              </h3>
              <p className="mt-1 line-clamp-2 text-[13.5px] font-light leading-snug text-ink/70">
                {t(`items.${card.key}.description`)}
              </p>
            </div>
          </motion.div>
        </div>
      </Link>
    </motion.div>
  );
};

const Products = () => {
  const t = useTranslations("products");

  return (
    <section className="bg-mist px-4 py-10 font-hero text-ink md:px-7 md:py-12">
      <div className="mx-auto max-w-[1400px]">
        {/* Heading + intro */}
        <div className="mb-6 flex flex-col gap-4 md:mb-8 md:flex-row md:items-end md:justify-between md:gap-10">
          <h2 className="max-w-[17em] text-balance text-[clamp(1.6rem,2.9vw,2.9rem)] font-light leading-[1.06] tracking-[-0.03em]">
            {t("heading")}
            <em className="font-hero-serif text-[1.12em] font-normal italic tracking-[-0.02em]">
              {t("headingAccent")}
            </em>
          </h2>
          <p className="max-w-[22rem] text-[14px] leading-relaxed text-ink/80 md:text-[13px] lg:text-sm">
            {t("intro")}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {CARDS.map((card, i) => (
            <ProductCard key={card.key} card={card} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
