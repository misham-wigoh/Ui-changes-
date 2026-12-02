"use client";

import dynamic from "next/dynamic";
import {
  Bot,
  Mail,
  MapPin,
  Search,
  Share2,
  Sparkles,
  Star,
  Users,
} from "lucide-react";
import ProductHero, { type ProductHeroConfig } from "@/components/products/ProductHero";
import { usePrefersReducedMotion } from "@/lib/useTilt";

const ProductsBento = dynamic(() =>
  import("@/components/products/ProductsPageSections").then((mod) => mod.ProductsBento)
);
const FeaturedSpotlight = dynamic(() =>
  import("@/components/products/ProductsPageSections").then((mod) => mod.FeaturedSpotlight)
);
const Platform3DShowcase = dynamic(() =>
  import("@/components/products/ProductsPageSections").then((mod) => mod.Platform3DShowcase)
);
const ServiceCta = dynamic(() =>
  import("@/components/services/ServiceDetailSections").then((mod) => mod.ServiceCta)
);

const HERO: ProductHeroConfig = {
  icon: Sparkles,
  titleLead: "Every Growth Tool",
  titleAccent: "In One AI Platform",
  description:
    "Local SEO, reviews, social, email, conversations and a free CRM, working together so your business grows while you run it.",
  primaryCta: "Get Started",
  note: "Book a free 20-minute strategy call.",
  chips: [
    { label: "Local SEO", icon: Search, tone: "sky" },
    { label: "Reviews", icon: Star, tone: "amber" },
    { label: "Social", icon: Share2, tone: "violet" },
    { label: "Conversations", icon: Bot, tone: "teal" },
  ],
  editor: {
    tabs: ["Local SEO", "Reviews", "Social"],
    badge: "Connect",
    caption: "ALL IN ONE PLACE",
    icon: Sparkles,
    tone: "violet",
    listTabs: ["Products", "Status"],
    rows: [
      { label: "Local SEO", value: "Live" },
      { label: "Reviews", value: "Live" },
      { label: "CRM", value: "Free" },
    ],
  },
  card: {
    image: "/images/conversations/con4.png",
    alt: "The AiMT growth platform dashboard",
    tag: "Growth platform",
    stats: [
      { value: "6", label: "AI products" },
      { value: "1", label: "Dashboard" },
    ],
    fields: ["Business", "Channels", "Goals"],
  },
  apps: [
    { icon: MapPin, tone: "sky", label: "Local SEO" },
    { icon: Star, tone: "amber", label: "Reviews" },
    { icon: Share2, tone: "violet", label: "Social" },
    { icon: Mail, tone: "rose", label: "Emails" },
    { icon: Users, tone: "teal", label: "CRM" },
  ],
};

export default function ProductsPage() {
  const reduced = usePrefersReducedMotion();

  return (
    <div className="min-h-screen bg-white font-hero text-ink">
      <ProductHero config={HERO} />

      <section className="px-4 pb-10 pt-14 sm:px-6 md:pb-12 md:pt-20 lg:px-8">
        <div className="mx-auto max-w-[1320px]">
          <div className="mx-auto max-w-[44rem] text-center">
            <h2 className="text-balance text-[clamp(2rem,3.8vw,3.3rem)] font-light leading-[1.06] tracking-[-0.03em] text-ink">
              Six tools, one{" "}
              <em className="font-hero-serif text-[1.12em] font-normal italic tracking-[-0.02em] text-brand-600">platform.</em>
            </h2>
            <p className="mt-5 text-[16px] leading-relaxed text-ui-600">
              Pick the one you need today. Each product works on its own, and they get smarter together.
            </p>
          </div>

          <ProductsBento reduced={reduced} />
        </div>
      </section>

      <FeaturedSpotlight reduced={reduced} />

      <Platform3DShowcase reduced={reduced} />

      <ServiceCta
        title="Ready to transform your marketing?"
        description="Book a free 20-minute strategy call. We will show you which tools fit your business and how fast they can go live."
        buttonText="Get Started"
      />
    </div>
  );
}
