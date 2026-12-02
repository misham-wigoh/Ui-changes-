"use client";

import { CalendarCheck, Headphones, ShieldCheck, Sparkles } from "lucide-react";
import Faq, { type FaqItem } from "@/components/Faq";
import WhyChooseInteractive, { type WhyChooseItem } from "@/components/WhyChooseInteractive";
import { cn } from "@/lib/utils";

const BUNDLES = [
  {
    name: "Starter",
    price: 999,
    description: "Perfect for small businesses getting started with digital marketing",
    features: [
      "Local SEO Pro",
      "Social Marketing Pro",
      "Monthly performance reports",
      "Email support",
      "Basic analytics dashboard",
    ],
    popular: false,
  },
  {
    name: "Growth",
    price: 2999,
    description: "Ideal for growing businesses looking to expand their reach",
    features: [
      "Local SEO Pro",
      "Social Marketing Pro",
      "Reputation Management Pro",
      "Priority support",
      "Advanced analytics",
      "Monthly strategy calls",
    ],
    popular: true,
  },
  {
    name: "Business",
    price: 9999,
    description: "Enterprise solution for established businesses",
    features: [
      "Local SEO Pro",
      "Social Marketing Pro",
      "Reputation Management Pro",
      "Campaign Pro",
      "Conversations Standard",
      "Dedicated account manager",
      "Custom integrations",
      "24/7 priority support",
    ],
    popular: false,
  },
] as const;

const WHY_CHOOSE_CARDS: readonly WhyChooseItem[] = [
  {
    id: "flexible",
    title: "Flexible Plan Switching",
    description:
      "Upgrade or downgrade your plan at any time as your business grows. Changes take effect cleanly on your next billing cycle.",
    metric: "Anytime",
    tag: "Flexibility",
    icon: CalendarCheck,
    cardTone: "white",
  },
  {
    id: "zero-setup",
    title: "Zero Setup Fees",
    description:
      "Get started with no hidden onboarding charges. You only pay the monthly subscription fee for your chosen bundle.",
    metric: "₹0 Setup",
    tag: "Transparent",
    icon: Sparkles,
    cardTone: "steel",
  },
  {
    id: "support",
    title: "Dedicated Support",
    description:
      "Every plan includes responsive email support, with priority assistance and dedicated account management as you scale.",
    metric: "24/7 Care",
    tag: "Support",
    icon: Headphones,
    cardTone: "ink",
  },
  {
    id: "cancel",
    title: "Cancel Anytime",
    description:
      "Stay because it works, not because of paperwork. Cancel your subscription whenever you need with no long-term contracts.",
    metric: "No Lock-in",
    tag: "Freedom",
    icon: ShieldCheck,
    cardTone: "aqua",
  },
];

const PRICING_FAQS: FaqItem[] = [
  {
    question: "Can I switch between plans?",
    answer:
      "Yes, you can upgrade or downgrade your plan at any time. Changes will be reflected in your next billing cycle.",
  },
  {
    question: "Is there a setup fee?",
    answer:
      "No, there are no setup fees. You only pay the monthly subscription fee for your chosen plan.",
  },
  {
    question: "What's included in the support?",
    answer:
      "All plans include email support. Growth and Business plans include priority support and dedicated account management respectively.",
  },
  {
    question: "Can I cancel anytime?",
    answer:
      "Yes, you can cancel your subscription at any time. No long-term contracts required.",
  },
  {
    question: "Can I request a custom enterprise bundle?",
    answer:
      "Yes. If your business has multiple locations or custom integration needs, contact our team and we will tailor a bundle around your goals.",
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-mist font-hero text-ink">
      {/* Pricing Plans & Why Choose Us on Global Mist Surface */}
      <section className="px-4 pb-20 pt-32 sm:px-6 md:pb-28 md:pt-36 lg:px-7">
        <div className="mx-auto max-w-[1400px]">
          {/* Centered Editorial Heading */}
          <div className="mx-auto max-w-[38rem] text-center">
            <h1 className="text-balance text-[clamp(2.4rem,4.6vw,4.1rem)] font-light leading-[1.02] tracking-[-0.03em] text-ink">
              Simple,{" "}
              <em className="font-hero-serif text-[1.12em] font-normal italic tracking-[-0.02em] text-brand-600">
                Transparent
              </em>{" "}
              Pricing
            </h1>
            <p className="mx-auto mt-4 max-w-[30rem] text-[14.5px] leading-relaxed text-ink/75">
              Choose the perfect bundle for your business. All plans include our core features with no hidden fees.
            </p>
          </div>

          {/* 3-Column Pricing Cards */}
          <div className="mt-12 grid gap-6 md:mt-14 md:grid-cols-3 md:items-stretch [perspective:1200px]">
            {BUNDLES.map((bundle) => (
              <div
                key={bundle.name}
                className={cn(
                  "flex flex-col rounded-[22px] px-7 py-10 text-center transition-all duration-300 hover:-translate-y-1.5",
                  bundle.popular
                    ? "border border-brand-200/90 bg-gradient-to-br from-white via-aqua-mist to-aqua-pale/65 text-ink shadow-[0_28px_60px_-22px_rgba(37,99,235,0.24),0_4px_12px_-4px_rgba(11,26,58,0.06)] ring-1 ring-white/80"
                    : "border border-ink/8 bg-white text-ink shadow-[0_18px_40px_-24px_rgba(11,26,58,0.14)]"
                )}
              >
                <p className="text-[15px] font-medium text-ink/85">
                  {bundle.name}
                </p>

                <div className="mt-3 text-[clamp(2.6rem,4vw,3.35rem)] font-light leading-none tracking-[-0.03em] tabular-nums text-ink">
                  ₹{bundle.price.toLocaleString()}
                </div>

                <p className="mt-2 text-[12px] text-ink/60">
                  per month
                </p>

                <a
                  href="tel:+919677331991"
                  className={cn(
                    "mt-7 inline-flex h-11 w-full cursor-pointer items-center justify-center rounded-full px-6 text-[13.5px] font-semibold transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",
                    bundle.popular
                      ? "bg-gradient-to-r from-brand-600 to-brand-cyan-deep text-white shadow-[0_12px_28px_-10px_rgba(37,99,235,0.45)] hover:brightness-105 focus-visible:outline-brand-600"
                      : "border border-ink/75 bg-transparent text-ink hover:bg-ink hover:text-white focus-visible:outline-ink"
                  )}
                >
                  Contact for Pricing
                </a>

                <hr
                  className={cn(
                    "my-7 border-0 border-t",
                    bundle.popular ? "border-brand-200/70" : "border-ink/12"
                  )}
                />

                <ul className="space-y-3 text-[13.5px] leading-relaxed text-ink/80">
                  {bundle.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Interactive Animated Why Choose Us? */}
          <WhyChooseInteractive items={WHY_CHOOSE_CARDS} />
        </div>
      </section>

      {/* Reused Home Page FAQ Component with Pricing FAQs */}
      <Faq
        items={PRICING_FAQS}
        title="Frequently Asked"
        titleHighlight="Questions"
        subtitle="Everything you need to know about our pricing and plans"
      />
    </div>
  );
}
