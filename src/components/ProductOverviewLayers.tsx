"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { button } from "@/lib/buttonStyles";
import { tint, tone } from "@/lib/palette";
import { usePrefersReducedMotion } from "@/lib/useTilt";
import { ProductAnimation } from "@/components/LightweightAnimations";
import { Panel, PanelTitle } from "@/components/spotlight/shared";
import StackedLayers from "@/components/StackedLayers";

type OverviewProductKey = "conversations" | "localSeo" | "reviews" | "social" | "emails" | "crm";

type ProductLayerDef = {
  key: OverviewProductKey;
  href: string;
  stage: [string, string];
  accent: string;
};

const PRODUCT_LAYERS: ProductLayerDef[] = [
  { key: "conversations", href: "/products/conversations", ...tone("sky") },
  { key: "localSeo", href: "/products/listings", ...tone("blue") },
  { key: "reviews", href: "/products/reviews", ...tone("amber") },
  { key: "social", href: "/products/social", ...tone("violet") },
  { key: "emails", href: "/products/emails", ...tone("rose") },
  { key: "crm", href: "/products/crm", ...tone("teal") },
];

const ProductOverviewPanel = ({ item }: { item: ProductLayerDef }) => {
  const t = useTranslations("products");
  const reduce = usePrefersReducedMotion();
  const title = t(`items.${item.key}.title`);

  return (
    <Panel
      background={`linear-gradient(135deg, #ffffff 0%, var(--color-ui-50) 48%, ${item.stage[0]} 100%)`}
      className="border border-ui-200/80 shadow-[0_20px_60px_-15px_rgba(15,23,42,0.08)] ring-0"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background: `radial-gradient(50% 55% at 78% 45%, ${tint(item.accent, 16)}, transparent 70%)`,
        }}
      />

      <div className="grid items-center gap-12 px-6 py-12 md:px-10 md:py-16 lg:grid-cols-[1fr_1fr] lg:gap-10 lg:px-16 lg:py-20">
        <div className="max-w-[34rem]">
          <PanelTitle className="text-ink">{t(`items.${item.key}.subtitle`)}</PanelTitle>
          <p className="mt-6 text-[clamp(1rem,1.2vw,1.2rem)] font-light leading-relaxed text-ui-600">
            {t(`items.${item.key}.description`)}
          </p>
          <Link href={item.href} className={cn("group mt-8", button.primary)}>
            {t("exploreProduct", { product: title })}
            <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="relative mx-auto w-full max-w-[30rem]">
          <div
            className="relative h-[20rem] overflow-hidden rounded-[26px] border border-white/80 p-6 shadow-[0_24px_50px_-20px_rgba(11,26,58,0.28),inset_0_1px_0_rgba(255,255,255,0.8)] md:h-[23rem] md:p-8"
            style={{ background: `linear-gradient(145deg, ${item.stage[0]}, ${item.stage[1]})` }}
          >
            <ProductAnimation productKey={item.key} accent={item.accent} reduce={reduce} />
          </div>
        </div>
      </div>
    </Panel>
  );
};

/** Six stacked product overview panels right after the Products grid, stacking layer by layer on scroll. */
const ProductOverviewLayers = () => (
  <section
    aria-label="Product overview"
    className="flex flex-col gap-3 bg-gradient-to-b from-mist via-ui-50 to-white px-3 py-3 font-hero md:gap-4 md:px-4 md:py-4"
  >
    <StackedLayers>
      {PRODUCT_LAYERS.map((item) => (
        <ProductOverviewPanel key={item.key} item={item} />
      ))}
    </StackedLayers>
  </section>
);

export default ProductOverviewLayers;
