"use client";

import { Image as ImageIcon, Layers, Palette, Sparkles, Video, Wand2 } from "lucide-react";
import { CREATIVE_DESIGN_POPUP_FORM_DATA } from "@/components/CrmFormModal";
import SubServiceTemplate, { type SubServiceConfig } from "@/components/services/SubServiceTemplate";

const DESIGN_CONFIG: SubServiceConfig = {
  heroTone: "rose",
  heroBadgeTag: "Studio",
  heroBadgeText: "Brand systems & conversion UI",
  heroTitleLead: "Design, Shape & Elevate Your Brand",
  heroTitleAccent: "With Clarity",
  heroDescription:
    "From cohesive brand identities and UI design systems to high-impact campaign graphics and motion—crafted to make your business unmistakable.",
  heroPrimaryCta: "Book a consultation",
  heroSecondaryCta: "How it works",
  heroTrustCount: "550+ brands",
  heroTrustLabel: "styled across web & print",
  heroImage: "/images/services/creative-design-v2.jpg",
  heroImageAlt: "Brand identity and creative UI design by AiMT",
  heroCredentialTitle: "3–5 Days",
  heroCredentialSub: "First creative concepts",
  heroMetricLabel: "Design projects",
  heroMetricValue: "550+",
  heroMetricBg: "bg-brand-amber",
  heroIcon: Palette,

  aboutTag: "About Creative Studio",
  aboutTitleLead: "We Built AiMT Design to Make Brands",
  aboutTitleAccent: "Unforgettable.",
  aboutDescription:
    "Generic templates blend into the noise. Our senior brand and UI designers craft cohesive visual identities, social kits, and interactive interfaces that earn trust fast.",
  aboutBullets: [
    "Dedicated senior art director for your brand system",
    "Figma prototypes & reusable design tokens ready for code",
    "Consistent visuals across web, social, ads, and print",
  ],
  aboutStatValue: "550+",
  aboutStatLabel: "Brands & UI systems styled",
  aboutPrimaryCta: "Start your brand",
  aboutSecondaryCta: "View capabilities",

  capabilitiesHeadingLead: "Creative Design",
  capabilitiesHeadingAccent: "Capabilities",
  capabilitiesDescription:
    "Every visual touchpoint—from logo and typography to UI components and social campaigns—built into one consistent system.",
  capabilities: [
    {
      id: "brand-identity",
      title: "Brand Identity & Guidelines",
      description:
        "Create a distinctive visual identity that commands authority across web, social, and print.",
      features: [
        "Logo Suite & Marks",
        "Color & Typography System",
        "Brand Usage Guidelines",
        "Stationery & Collateral",
      ],
      metricLabel: "Identities Crafted",
      metricValue: "150+ Brands",
      icon: Palette,
      accentBg: "bg-brand-amber",
    },
    {
      id: "ui-ux",
      title: "UI/UX Product & Web Design",
      description:
        "Interactive Figma prototypes and reusable component libraries engineered for effortless handoff.",
      features: [
        "Conversion Landing Pages",
        "Design Token Systems",
        "Mobile-First Wireframes",
        "Interactive Prototypes",
      ],
      metricLabel: "Web & App UI",
      metricValue: "200+ Projects",
      icon: Layers,
      accentBg: "bg-brand-blue",
    },
    {
      id: "graphic-design",
      title: "Campaign & Social Graphics",
      description:
        "Scroll-stopping ad creatives, social templates, and seasonal promo packs ready to publish.",
      features: [
        "Social Media Templates",
        "Paid Ad Creative Packs",
        "Infographics & Decks",
        "Print & Packaging Assets",
      ],
      metricLabel: "Campaign Packs",
      metricValue: "120+ Delivered",
      icon: ImageIcon,
      accentBg: "bg-brand-emerald",
    },
    {
      id: "motion",
      title: "Motion & Interactive Visuals",
      description:
        "Bring your product and brand story to life with micro-interactions, animated logos, and explainer visuals.",
      features: [
        "Animated Brand Marks",
        "UI Micro-Interactions",
        "Social Motion Reels",
        "Product Walkthroughs",
      ],
      metricLabel: "Motion Systems",
      metricValue: "80+ Shipped",
      icon: Video,
      accentBg: "bg-brand-violet",
    },
  ],

  section3HeadingLead: "Our Design",
  section3HeadingAccent: "Workflow",
  section3Description:
    "A structured creative process that moves from brand discovery to production-ready assets in days.",
  section3Items: [
    {
      badge: "Step 01",
      title: "Discovery & Moodboard",
      description: "Align on your brand positioning, audience, and visual direction.",
      icon: Sparkles,
      accentBg: "bg-brand-amber",
    },
    {
      badge: "Step 02",
      title: "Concept & System",
      description: "Craft core logo marks, typography, color tokens, and layout grids.",
      icon: Palette,
      accentBg: "bg-brand-blue",
    },
    {
      badge: "Step 03",
      title: "Interactive Polish",
      description: "Refine every screen, state, and micro-animation from your feedback.",
      icon: Wand2,
      accentBg: "bg-brand-violet",
    },
    {
      badge: "Step 04",
      title: "Production Handoff",
      description: "Deliver organized Figma files, vector assets, and web-ready tokens.",
      icon: Layers,
      accentBg: "bg-brand-emerald",
    },
  ],
  section3Pills: ["Figma", "Design Tokens", "Brand Guidelines", "SVG & WebP", "Motion UI", "Social Kits"],

  showcaseHeadingLead: "Creative Studio",
  showcaseHeadingAccent: "Specialties",
  showcaseDescription:
    "Explore the core design deliverables we craft for high-growth brands and local leaders.",
  showcaseItems: [
    {
      category: "Brand Identity",
      title: "Complete Brand Makeover",
      description:
        "Modern logo system, calibrated color palette, and typographic rules built for digital-first brands.",
      tags: ["Logo", "Palette", "Guidelines"],
      metric: "150+ Brands",
      accentBg: "bg-brand-amber",
    },
    {
      category: "Digital Product",
      title: "Conversion UI System",
      description:
        "High-clarity landing pages and interactive product interfaces built to maximize lead capture.",
      tags: ["Figma", "UI Kit", "Mobile-1st"],
      metric: "200+ Designs",
      accentBg: "bg-brand-blue",
    },
    {
      category: "Growth Creative",
      title: "Social & Motion Pack",
      description:
        "Cohesive social templates, paid ad variants, and subtle motion graphics for every channel.",
      tags: ["Social", "Motion", "Ads"],
      metric: "80+ Motion Kits",
      accentBg: "bg-brand-violet",
    },
  ],

  details: {
    layersHeading: { lead: "One brand,", accent: "four layers." },
    layersIntro: "From identity to motion, every layer shares one visual system, so nothing you publish looks borrowed.",
    layers: [
      {
        tab: "Brand Identity",
        tone: "sky",
        heading: "A logo, colour and type system with usage guidelines, so every touchpoint looks like it came from one company.",
        big: "150+",
        bigLabel: "brands crafted",
        cta: "Start your brand",
        icon: Palette,
        panelTag: "BRAND",
        panelStatus: "In review",
        panelTitle: "Identity system",
        rows: [
        { label: "Logo", value: "Suite & marks" },
        { label: "System", value: "Colour & type" },
        { label: "Guidelines", value: "Usage rules" },
        ],
      },
      {
        tab: "UI & Web Design",
        tone: "amber",
        heading: "Figma prototypes and token-based component libraries, designed mobile-first and ready to hand to developers.",
        big: "200+",
        bigLabel: "web and app projects",
        cta: "Design my UI",
        icon: Layers,
        panelTag: "UI",
        panelStatus: "Ready",
        panelTitle: "Component library",
        rows: [
        { label: "Wireframes", value: "Mobile-first" },
        { label: "Prototype", value: "Interactive" },
        { label: "Tokens", value: "Ready for code" },
        ],
      },
      {
        tab: "Campaign Graphics",
        tone: "violet",
        heading: "Social kits, ad creatives and campaign visuals that keep one look across every channel you publish on.",
        big: "120+",
        bigLabel: "delivered",
        cta: "Plan a campaign",
        icon: ImageIcon,
        panelTag: "CAMPAIGN",
        panelStatus: "Shipped",
        panelTitle: "Launch pack",
        rows: [
        { label: "Social", value: "Kits" },
        { label: "Ads", value: "Creatives" },
        { label: "Print", value: "Collateral" },
        ],
      },
      {
        tab: "Motion",
        tone: "teal",
        heading: "Short motion pieces and interactive visuals designed alongside the static work, so the brand moves as well as it looks.",
        big: "80+",
        bigLabel: "shipped",
        cta: "Add motion",
        icon: Video,
        panelTag: "MOTION",
        panelStatus: "Rendering",
        panelTitle: "Brand intro",
        rows: [
        { label: "Format", value: "Short motion" },
        { label: "Style", value: "Interactive" },
        { label: "Hand-off", value: "Production files" },
        ],
      },
    ],

    essentialsHeading: { lead: "What the studio", accent: "delivers" },
    essentialsIntro: "Three disciplines that share one visual system, so everything you publish looks like one brand.",
    essentials: [
      {
        title: "Brand identity",
        description: "A logo, colour and type system with guidelines that keep every touchpoint consistent.",
        cta: "Start your brand",
        icon: Palette,
        surface: "paper",
        motif: "stack",
        chips: ["Logo", "Colour", "Type"],
      },
      {
        title: "UI and web design",
        description: "Figma prototypes and token-based component libraries, ready to hand to developers.",
        cta: "Design my UI",
        icon: Layers,
        surface: "sky",
        motif: "orbit",
        chips: ["Wireframes", "Prototype", "Tokens"],
      },
      {
        title: "Campaign and motion",
        description: "Social kits, ad creatives and short motion pieces that stop the scroll.",
        cta: "Plan a campaign",
        icon: Video,
        surface: "ink",
        motif: "bars",
        chips: ["Social", "Ads", "Motion"],
      },
    ],

    whyHeading: { lead: "A design team with", accent: "taste." },
    whyDescription:
      "A senior art director leads your brand from moodboard to hand-off, so what you approve is what ships across web, social and print.",
    whyCta: "Start your brand",
    sceneTitle: "First concepts in 3 to 5 days",
    sceneSub: "A clear path from moodboard to production files, with you in the loop at each stage.",
    sceneChips: ["Moodboard", "Concept", "Polish", "Hand-off"],
    ratingLabel: "Average client rating",
    skillsTitle: "What we design",
    skills: ["Branding", "UI/UX", "Figma", "Social kits", "Motion", "Print"],

    featuresHeading: { lead: "Features of a", accent: "complete system." },
    featuresIntro: "Every visual decision is made once, documented, and reused everywhere.",
    features: [
      { title: "Cohesive identity", description: "One look across your site, social posts, ads and print.", icon: Palette, tone: "amber" },
      { title: "Design tokens", description: "Colour, type and spacing defined once and reused in code.", icon: Layers, tone: "sky" },
      { title: "Motion ready", description: "Interactions and short animations designed alongside the static work.", icon: Wand2, tone: "violet" },
      { title: "Fast first concepts", description: "Your first creative concepts arrive in three to five days.", icon: Sparkles, tone: "rose" },
    ],

    stepsHeading: { lead: "See your brand in", accent: "3 easy steps." },
    stepsIntro: "Three clear stages, each ending with something you can review and approve.",
    steps: [
      { title: "Discovery and moodboard", description: "We learn your business and audience, then agree a visual direction on a moodboard.", icon: ImageIcon },
      { title: "Concept and system", description: "Logo, colour, type and components take shape as one connected system you can react to.", icon: Layers },
      { title: "Polish and hand-off", description: "We refine, add motion where it helps, and deliver production-ready files for web, social and print.", icon: Wand2 },
    ],
    stepsVisual: {
      title: "Brand board",
      status: "In review",
      metricValue: "3–5 days",
      metricLabel: "First creative concepts",
      rows: [
        { label: "Moodboard approved", value: "Day 1" },
        { label: "System drafted", value: "Concepts" },
        { label: "Files handed off", value: "Ready to ship" },
      ],
    },
  },

  ctaTitle: "Ready to elevate your brand & visual identity?",
  ctaDescription:
    "Share your vision with our creative directors. Receive a tailored design scope, timeline, and custom quote within 24 hours.",
  ctaButtonText: "Start Your Design",
  popupFormData: CREATIVE_DESIGN_POPUP_FORM_DATA,
  popupEyebrow: "LET'S SHAPE YOUR BRAND",
};

export default function CreativeDesignServicesPage() {
  return <SubServiceTemplate config={DESIGN_CONFIG} />;
}
