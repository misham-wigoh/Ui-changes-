"use client";

import ProductSubHero, { type ProductSubHeroConfig } from "@/components/products/ProductSubHero";
import {
  ProductBenefits,
  ProductGlobalOverview,
  ProductShowcase,
  ProductSteps,
  ProductStats,
  ProductWhyChoose3D,
  type ProductBenefit,
  type ProductStat,
  type ProductStep,
  type ShowcaseTab,
} from "@/components/products/ProductSections";
import { ServiceCta } from "@/components/services/ServiceDetailSections";

type Heading = { lead: string; accent: string };

export type ProductConfig = {
  hero: ProductSubHeroConfig;
  /** The 3D device with tabs, right under the hero */
  showcase: { heading: Heading; intro: string; tabs: ShowcaseTab[] };
  /** Four headline numbers on a dark band */
  stats: ProductStat[];
  benefitsHeading: Heading;
  benefitsIntro: string;
  benefits: ProductBenefit[];
  stepsHeading: Heading;
  stepsIntro: string;
  steps: ProductStep[];
  ctaTitle: string;
  ctaDescription: string;
  ctaButtonText: string;
};

/**
 * One layout for the six product pages: the three-row hero with a photo and tiles, a 3D device that cycles through the product's
 * capabilities, a band of numbers, a grid of tilting benefit cards, three steps and a closing call
 * to action.
 */
export default function ProductTemplate({ config }: { config: ProductConfig }) {
  return (
    <div className="min-h-screen bg-white font-hero text-ink">
      <ProductSubHero config={config.hero} />
      <ProductShowcase heading={config.showcase.heading} intro={config.showcase.intro} tabs={config.showcase.tabs} />
      <ProductStats stats={config.stats} />
      <ProductGlobalOverview
        productName={config.hero.title.c}
        description={config.hero.description}
        stats={config.stats}
        feature={config.hero.feature}
      />
      <ProductWhyChoose3D
        productName={config.hero.title.c}
        stats={config.stats}
        tiles={config.hero.tiles}
        stepIcon={config.steps[0].icon}
        benefits={config.benefits}
      />
      <ProductBenefits heading={config.benefitsHeading} intro={config.benefitsIntro} benefits={config.benefits} />
      <ProductSteps heading={config.stepsHeading} intro={config.stepsIntro} steps={config.steps} />
      <ServiceCta
        title={config.ctaTitle}
        description={config.ctaDescription}
        buttonText={config.ctaButtonText}
        buttonHref="/contact#contact-form"
      />
    </div>
  );
}
