"use client";

import { BarChart3, Mail, MessageSquare, Sparkles, Target } from "lucide-react";
import ProductTemplate, { type ProductConfig } from "@/components/products/ProductTemplate";

const EMAILS_CONFIG: ProductConfig = {
  hero: {
    tone: "rose",
    title: { a: "Captivating emails", b1: "built by", b2: "AI in", c: "minutes" },
    description: "Build email and SMS campaigns from a single prompt, send them to the right audience, and see exactly what they earn.",
    primaryCta: "Get Started",
    demoVideo: "/images/email/email.mp4",
    photo: { src: "/images/services/creative-design-v2.jpg", alt: "A tablet and a coffee on a desk", position: "75% 40%" },
    blog: { image: "/images/email/c2.png", alt: "Email campaign builder", title: "See it in action", text: "Watch a campaign built from a single prompt.", action: "Watch demo" },
    stats: [
      { value: "98%", label: "SMS open rate" },
      { value: "350%", label: "More engagement" },
      { value: "75%", label: "Less time to build" },
    ],
    tiles: [
      { icon: Mail, tone: "amber" },
      { icon: MessageSquare, tone: "violet" },
    ],
    feature: { title: "One prompt, one campaign", description: "Build, target and send email and SMS in minutes." },
  },

  showcase: {
    heading: { lead: "One campaign,", accent: "four layers." },
    intro: "Each layer builds, targets, sends or measures, so a campaign goes from idea to results in an afternoon.",
    tabs: [
      {
        tab: "AI Builder",
        tone: "violet",
        heading: "Get unique copy and imagery from a single prompt, then adjust our templates or start your own.",
        big: "75%",
        bigLabel: "less time to build",
        cta: "Build a campaign",
        icon: Sparkles,
        panelTag: "BUILDER",
        panelStatus: "Drafted",
        panelTitle: "Campaign created",
        rows: [
          { label: "Prompt", value: "One sentence" },
          { label: "Content", value: "Copy and images" },
          { label: "Design", value: "On brand" },
        ],
      },
      {
        tab: "Audience",
        tone: "sky",
        heading: "Reach cold leads or existing customers with segments built from your CRM, industry or any other criteria.",
        big: "1:1",
        bigLabel: "personalised sends",
        cta: "Target my list",
        icon: Target,
        panelTag: "AUDIENCE",
        panelStatus: "Segmented",
        panelTitle: "Segment ready",
        rows: [
          { label: "Source", value: "CRM contacts" },
          { label: "Filters", value: "Any criteria" },
          { label: "Personalisation", value: "Per contact" },
        ],
      },
      {
        tab: "SMS and Sequences",
        tone: "teal",
        heading: "Add SMS for its 98% average open rate, and build multi-step campaigns that run themselves.",
        big: "98%",
        bigLabel: "average SMS open rate",
        cta: "Automate follow-ups",
        icon: MessageSquare,
        panelTag: "SEQUENCE",
        panelStatus: "Running",
        panelTitle: "Multi-step campaign",
        rows: [
          { label: "Steps", value: "Email then SMS" },
          { label: "Timing", value: "Scheduled" },
          { label: "Triggers", value: "On engagement" },
        ],
      },
      {
        tab: "Analytics",
        tone: "amber",
        heading: "Track opens, clicks and each contact's engagement, and prove the return on every campaign.",
        big: "350%",
        bigLabel: "more engagement",
        cta: "See the report",
        icon: BarChart3,
        panelTag: "REPORT",
        panelStatus: "Updated",
        panelTitle: "Campaign ROI",
        rows: [
          { label: "Opens", value: "Tracked live" },
          { label: "Clicks", value: "Per contact" },
          { label: "ROI", value: "Proven" },
        ],
      },
    ],
  },

  stats: [
    { value: "98%", label: "Average open rate for SMS campaigns, against about 20% for email" },
    { value: "350%", label: "Increase in engagement with AI-personalised campaigns" },
    { value: "75%", label: "Less time to create a campaign with AI automation" },
    { value: "92%", label: "Of businesses see higher ROI with multi-step sequences" },
  ],

  benefitsHeading: { lead: "Campaign tools that", accent: "get results." },
  benefitsIntro: "Build, target, send and measure email and SMS campaigns without switching tools.",
  benefits: [
    { title: "Email targeted audiences with ease", description: "Reach cold leads or existing customers with tailored campaigns, using segments built from your CRM, industry or other criteria.", image: "/images/email/c1.png" },
    { title: "Run personalised campaigns at scale", description: "Send personalised promotions to new customers using the AI email builder, from a single prompt.", image: "/images/email/c2.png" },
    { title: "Create captivating campaigns in minutes", description: "Use the AI builder to create unique content and imagery instantly, with templates you can customise or replace.", image: "/images/email/c3.png" },
    { title: "Deliver strategic sales insights with analytics", description: "Optimise future campaigns with full analytics, and track the performance of every send.", image: "/images/email/c4.png" },
    { title: "Track individual engagement", description: "See each prospect's or customer's engagement record to make better marketing decisions.", image: "/images/email/c5.png" },
    { title: "Report on ROI", description: "Show clients the value of every campaign with clear performance and conversion metrics.", image: "/images/email/c6.png" },
  ],

  stepsHeading: { lead: "Launch a campaign in", accent: "3 easy steps." },
  stepsIntro: "Describe it, choose who gets it, and let automation do the sending.",
  steps: [
    { title: "Describe your campaign", description: "Tell the AI what you want to promote and it drafts the copy and imagery.", icon: Sparkles },
    { title: "Choose your audience", description: "Pick a segment from your CRM, or add SMS to reach people where they read.", icon: Target },
    { title: "Send and measure", description: "Schedule the sends, then watch opens, clicks and ROI come in.", icon: BarChart3 },
  ],

  ctaTitle: "Ready to send emails that get opened?",
  ctaDescription:
    "Book a free 20-minute strategy call. We will plan your first campaign and show you how fast the AI builds it.",
  ctaButtonText: "Get Started",
};

export default function EmailsPage() {
  return <ProductTemplate config={EMAILS_CONFIG} />;
}
