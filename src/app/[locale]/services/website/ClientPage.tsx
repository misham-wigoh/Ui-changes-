"use client";

import { Code2, Gauge, Globe, Search, Shield, Smartphone, Zap } from "lucide-react";
import { WEBSITE_POPUP_FORM_DATA } from "@/components/CrmFormModal";
import SubServiceTemplate, { type SubServiceConfig } from "@/components/services/SubServiceTemplate";

const WEBSITE_CONFIG: SubServiceConfig = {
  heroTone: "sky",
  heroBadgeTag: "14-Day",
  heroBadgeText: "Timelines tailored to your scope",
  heroTitleLead: "Build, Launch & Scale Your Website",
  heroTitleAccent: "With Speed",
  heroDescription:
    "WordPress, Shopify, Wix, Squarespace, Webflow and custom websites, web applications and migrations, built around your business.",
  heroPrimaryCta: "Request a consultation",
  heroSecondaryCta: "How it works",
  heroPlatformsHeading: "Websites and applications we build",
  heroPlatforms: [
    { label: "WordPress", kind: "wordpress" },
    { label: "Shopify", kind: "shopify" },
    { label: "Wix", kind: "wix" },
    { label: "Squarespace", kind: "squarespace" },
    { label: "Webflow", kind: "webflow" },
    { label: "Custom Web Apps", kind: "custom" },
  ],
  heroCallSub: "Call the AiMT team",
  heroTrustCount: "500+ businesses",
  heroTrustLabel: "businesses served",
  heroImage: "/images/services/website-services.jpg",
  heroImageAlt: "High-converting custom website engineering by AiMT",
  heroCredentialTitle: "Built for",
  heroCredentialSub: "your business",
  heroMetricLabel: "website",
  heroMetricValue: "Your",
  heroMetricBg: "bg-brand-blue",
  heroIcon: Globe,

  aboutTag: "About Web Engineering",
  aboutTitleLead: "We Built AiMT Web to Make Launches",
  aboutTitleAccent: "Feel Effortless.",
  aboutDescription:
    "After seeing businesses wait months for slow, bloated websites, we built a dedicated Next.js studio that ships fast, SEO-ready, conversion-focused sites in 14 days.",
  aboutBullets: [
    "One dedicated engineering lead from audit to launch",
    "Sub-second Core Web Vitals & local SEO built in",
    "Fixed-scope sprint pricing — never surprise retainers",
  ],
  aboutStatValue: "500+",
  aboutStatLabel: "Websites launched globally",
  aboutPrimaryCta: "Start your build",
  aboutSecondaryCta: "View capabilities",

  capabilitiesHeadingLead: "Comprehensive Web",
  capabilitiesHeadingAccent: "Solutions",
  capabilitiesDescription:
    "From responsive marketing sites to full-stack web applications, every build is engineered to convert visitors into booked customers.",
  capabilities: [
    {
      id: "custom-web",
      title: "Custom Website Development",
      description:
        "Build fast, responsive websites tailored to your brand, local market, and conversion goals.",
      features: [
        "Responsive Mobile-First UI",
        "Technical SEO Foundation",
        "Sub-Second Page Loads",
        "CRM & Booking Integration",
      ],
      metricLabel: "Sites Shipped",
      metricValue: "500+ Launched",
      icon: Globe,
      accentBg: "bg-brand-blue",
    },
    {
      id: "mobile-apps",
      title: "Mobile & Web Applications",
      description:
        "Create fast, intuitive customer portals, booking apps, and cross-platform mobile experiences.",
      features: [
        "iOS & Android Ready",
        "Real-Time Dashboards",
        "Authentication & Roles",
        "App Store Optimization",
      ],
      metricLabel: "Architecture",
      metricValue: "React & Native",
      icon: Smartphone,
      accentBg: "bg-brand-violet",
    },
    {
      id: "seo-perf",
      title: "SEO & Performance Engineering",
      description:
        "Rank higher in local search and Google Maps with clean semantic HTML, schema markup, and edge caching.",
      features: [
        "Core Web Vitals 99+",
        "Local Schema & Sitemaps",
        "Image & Font Optimization",
        "Conversion Tracking",
      ],
      metricLabel: "Load Speed",
      metricValue: "< 0.8 Seconds",
      icon: Search,
      accentBg: "bg-brand-emerald",
    },
    {
      id: "security",
      title: "Security & Managed Hosting",
      description:
        "Keep your digital storefront protected with SSL encryption, automated backups, and 24/7 uptime monitoring.",
      features: [
        "Enterprise SSL & Headers",
        "Automated Daily Backups",
        "99.9% Global Edge Uptime",
        "Continuous Maintenance",
      ],
      metricLabel: "Reliability",
      metricValue: "99.9% Uptime",
      icon: Shield,
      accentBg: "bg-brand-amber",
    },
  ],

  section3HeadingLead: "Modern Tech",
  section3HeadingAccent: "Stack",
  section3Description:
    "We build on battle-tested frameworks and edge infrastructure so your website stays fast, secure, and easy to scale.",
  section3Items: [
    {
      badge: "0.7s",
      title: "Edge-First Speed",
      description: "Server-rendered Next.js pages cached globally for instant first paint.",
      icon: Zap,
      accentBg: "bg-brand-blue",
    },
    {
      badge: "99+",
      title: "Core Web Vitals",
      description: "Tuned LCP, CLS, and INP scores that boost both rankings and conversions.",
      icon: Gauge,
      accentBg: "bg-brand-emerald",
    },
    {
      badge: "Typed",
      title: "Clean TypeScript",
      description: "Maintainable, component-driven architecture built to grow with your team.",
      icon: Code2,
      accentBg: "bg-brand-violet",
    },
    {
      badge: "24/7",
      title: "Lead-Ready Forms",
      description: "Every form, chat widget, and call CTA syncs directly into your AiMT CRM.",
      icon: Globe,
      accentBg: "bg-brand-amber",
    },
  ],
  section3Pills: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "WordPress", "Shopify", "Figma"],

  showcaseHeadingLead: "Featured Web",
  showcaseHeadingAccent: "Deliverables",
  showcaseDescription:
    "Explore the high-impact web architectures we design and launch for growing businesses.",
  showcaseItems: [
    {
      category: "Online Store",
      title: "High-Speed E-Commerce",
      description:
        "Custom storefront with instant product filtering, mobile checkout, and AI-powered recommendations.",
      tags: ["Next.js", "Stripe", "SEO"],
      metric: "+3.2x Checkout",
      accentBg: "bg-brand-blue",
    },
    {
      category: "Web Application",
      title: "SaaS & Client Portal",
      description:
        "Unified analytics dashboard and customer booking workspace with real-time notifications.",
      tags: ["React", "TypeScript", "API"],
      metric: "99.9% Uptime",
      accentBg: "bg-brand-violet",
    },
    {
      category: "Local Business",
      title: "Multi-Location Lead Site",
      description:
        "Conversion-focused service website wired to local SEO, automated reviews, and 24/7 AI chat.",
      tags: ["Local SEO", "AI Chat", "CRM"],
      metric: "14-Day Launch",
      accentBg: "bg-brand-emerald",
    },
  ],

  details: {
    layersHeading: { lead: "One website,", accent: "four layers." },
    layersIntro: "From a new website or online store to a custom application or migration, find the right service for your business.",
    layers: [
      {
        tab: "Design & Build",
        tone: "sky",
        heading: "Custom websites and landing pages designed around your brand, services and customer journey, built mobile-first.",
        big: "500+",
        bigLabel: "sites launched",
        cta: "Plan my site",
        icon: Globe,
        panelTag: "BUILD",
        panelStatus: "Live",
        panelTitle: "Homepage ready for review",
        rows: [
        { label: "Stack", value: "Next.js" },
        { label: "Layout", value: "Mobile-first" },
        { label: "Booking", value: "Built in" },
        ],
      },
      {
        tab: "Migration & SEO",
        tone: "amber",
        heading: "Move your existing website to a new platform with a plan for content, important URLs, redirects and launch testing.",
        big: "SEO",
        bigLabel: "migration plan",
        cta: "Plan my migration",
        icon: Search,
        panelTag: "SPEED",
        panelStatus: "Tuned",
        panelTitle: "A considered move",
        rows: [
        { label: "Launch", value: "Planned" },
        { label: "Redirects", value: "Included" },
        { label: "Content", value: "Included" },
        ],
      },
      {
        tab: "Apps & Portals",
        tone: "violet",
        heading: "Custom web applications, customer portals, booking systems and dashboards with the workflows and integrations you need.",
        big: "React",
        bigLabel: "and Native, one team",
        cta: "Talk to the team",
        ctaHref: "/contact#contact-form",
        icon: Smartphone,
        panelTag: "APP",
        panelStatus: "Ready",
        panelTitle: "Customer portal",
        rows: [
        { label: "Platforms", value: "iOS & Android" },
        { label: "Dashboards", value: "Real time" },
        { label: "Access", value: "Roles & sign-in" },
        ],
      },
      {
        tab: "WordPress",
        tone: "teal",
        heading: "Build or improve your website or store on WordPress, Shopify, Wix, Squarespace or Webflow, with a platform suited to your goals.",
        big: "WP",
        bigLabel: "custom & headless CMS",
        cta: "Explore platforms",
        icon: Globe,
        panelTag: "WORDPRESS",
        panelStatus: "Live",
        panelTitle: "CMS ready to edit",
        rows: [
        { label: "Builder", value: "Custom & Elementor" },
        { label: "Speed", value: "Cached & optimised" },
        { label: "SEO", value: "Schema & sitemaps" },
        ],
      },
    ],

    essentialsHeading: { lead: "What every website", accent: "includes" },
    essentialsIntro:
      "Three foundations for a successful launch: thoughtful design, search visibility and an agreed support plan.",
    essentials: [
      {
        title: "Design and build",
        description: "Responsive website design and development across WordPress, Shopify, Wix, Squarespace, Webflow and custom builds.",
        cta: "Plan my site",
        icon: Globe,
        surface: "paper",
        motif: "stack",
        chips: ["Home", "Services", "Booking"],
      },
      {
        title: "Local SEO foundation",
        description: "We consider page structure, metadata, sitemaps and relevant schema as part of your agreed SEO scope.",
        cta: "Plan my migration",
        icon: Search,
        surface: "sky",
        motif: "orbit",
        chips: ["Maps", "Search", "Reviews"],
      },
      {
        title: "Care and hosting",
        description: "Hosting, backups, monitoring and ongoing support can be discussed for your platform and project.",
        cta: "See care plans",
        ctaHref: "/pricing",
        icon: Shield,
        surface: "ink",
        motif: "bars",
        chips: ["Uptime", "Speed", "Backups"],
      },
    ],

    whyHeading: { lead: "A web team that stays", accent: "accountable." },
    whyDescription:
      "One team supports your project from planning to launch, with a clear scope, timeline and quote.",
    whyCta: "Talk to the team",
    whyCtaHref: "/contact#contact-form",
    sceneTitle: "Plan your launch",
    sceneSub: "From planning to a live site or application, with a clear project scope and a team alongside you.",
    sceneChips: ["Audit", "Design", "Build", "Launch"],
    ratingLabel: "Average client rating",
    skillsTitle: "What we work with",
    skills: [
      "Next.js",
      "WordPress",
      "Local SEO",
      "Core Web Vitals",
      "Shopify",
      "Wix",
      "Squarespace",
      "Webflow",
      "Website migration",
      "Booking systems",
      "Analytics",
    ],

    featuresHeading: { lead: "Features built", accent: "in." },
    featuresIntro: "We agree on the features your business needs as part of your project scope.",
    features: [
      { title: "Performance focused", description: "Performance is considered throughout design, development and launch.", icon: Zap, tone: "sky" },
      { title: "Mobile-first layouts", description: "Designed on a phone first, then scaled up, so every visitor gets a clean view.", icon: Smartphone, tone: "violet" },
      { title: "Lead capture that connects", description: "We can discuss connecting enquiry forms, chat and calls to your existing workflow or CRM.", icon: Globe, tone: "amber" },
      { title: "Secure by default", description: "Security, SSL and backup arrangements depend on your platform and agreed care plan.", icon: Shield, tone: "teal" },
    ],

    stepsHeading: { lead: "Go live in", accent: "3 easy steps." },
    stepsIntro: "A fixed sprint with a clear hand-off at each stage, so there are no surprises.",
    steps: [
      { title: "Share your goals", description: "Tell us about your business, your audience and the pages you need. A roadmap and fixed quote reach you within 24 hours.", icon: Search },
      { title: "We design and build", description: "Preview a working build while it is still taking shape, share feedback and we refine it with you.", icon: Code2 },
      { title: "Launch and grow", description: "We go live, connect tracking and booking, and keep improving with managed care.", icon: Gauge },
    ],
    stepsVisual: {
      title: "Website sprint",
      status: "In progress",
      metricValue: "99 / 100",
      metricLabel: "Core Web Vitals score",
      rows: [
        { label: "Audit and roadmap", value: "Within 24h" },
        { label: "Design and build", value: "Live previews" },
        { label: "Launch and tracking", value: "14 days" },
      ],
    },
  },

  ourWork: {
    eyebrow: "OUR WORK · 7 FEATURED BUILDS",
    headlineLine1Start: "Building",
    headlineLine1Italic: "visions",
    headlineLine1End: "&",
    headlineLine2Start: "creating",
    headlineLine2Italic: "reality",
    headlineLine2End: "for the web",
    aboutLead: "Our work.",
    aboutBody:
      "We are a dedicated web engineering studio focused on bespoke design, sub-second speed, and measurable conversion.",
    ctaLabel: "START A PROJECT",
    items: [
      {
        id: "arima-watches",
        titleItalic: "Arima",
        titleBold: "Watches",
        url: "https://arimawatches.com/",
        image: "/images/portfolio/arima-watches.jpg",
        imageAlt: "Arima Watches — Swiss-made luxury timepiece brand website",
        previewMode: "image",
      },
      {
        id: "cancer-institute-wia",
        titleItalic: "Cancer Institute",
        titleBold: "(WIA)",
        url: "https://cancerinstitutewia.in/",
        image: "/images/portfolio/cancer-institute.jpg",
        imageAlt: "Cancer Institute (WIA) — Comprehensive oncology care & research center website",
      },
      {
        id: "madras-vintage-club",
        titleItalic: "Madras",
        titleBold: "Vintage Club",
        url: "https://madrasvintageclub.com/",
        image: "/images/portfolio/madras-vintage-club.jpg",
        imageAlt: "Madras Vintage Club — Hand-painted art, vintage prints & framed wall art store",
        previewMode: "image",
      },
      {
        id: "house-hunt",
        titleItalic: "HouseHunt",
        titleBold: "Real Estate",
        url: "https://house-hunt-khaki-nine.vercel.app/",
        image: "/images/portfolio/house-hunt.jpg",
        imageAlt: "HouseHunt — Modern real estate discovery and property platform",
        previewMode: "image",
      },
      {
        id: "kemuning",
        titleItalic: "Kemuning",
        titleBold: "Boutique Villa",
        url: "https://kemuning.vercel.app/",
        image: "/images/portfolio/kemuning.jpg",
        imageAlt: "Kemuning — Serene tropical boutique hospitality website",
        previewMode: "image",
      },
      {
        id: "atelier-sorel",
        titleItalic: "Atelier Sorel",
        titleBold: "Interior Studio",
        url: "https://atelier-sorel-interior.vercel.app/",
        image: "/images/portfolio/atelier-sorel.jpg",
        imageAlt: "Atelier Sorel — Bespoke interior design studio portfolio",
      },
      {
        id: "marketing-agency",
        titleItalic: "Orbital",
        titleBold: "Marketing Agency",
        url: "https://marketing-agency-portfolio-orcin.vercel.app/",
        image: "/images/portfolio/marketing-agency.jpg",
        imageAlt: "Orbital — Creative and growth marketing agency portfolio",
      },
    ],
  },

  platformQuestions: {
    headingLead: "Your website,",
    headingAccent: "your questions.",
    intro: "Choose a platform, improve your existing site, or plan your next move with our team.",
    items: [
      {
        title: "WordPress",
        description: "Custom themes, Elementor builds, redesigns and support for an editable website.",
        cta: "Talk to us about WordPress",
        icons: ["wordpress"],
      },
      {
        title: "Shopify",
        description: "Online store setup, theme customization, product experiences and store improvements.",
        cta: "Talk to us about Shopify",
        icons: ["shopify"],
      },
      {
        title: "Wix & Squarespace",
        description: "Website design, redesigns, content updates and customization on your chosen platform.",
        cta: "Talk to us about Wix & Squarespace",
        icons: ["wix", "squarespace"],
      },
      {
        title: "Webflow",
        description: "Responsive websites, visual CMS setup and updates for your team.",
        cta: "Talk to us about Webflow",
        icons: ["webflow"],
      },
      {
        title: "Custom web applications",
        description: "Portals, dashboards, booking systems and integrations tailored to your requirements.",
        cta: "Talk to us about Custom web applications",
        icons: ["custom"],
      },
      {
        title: "Website migration",
        description: "We review your existing site and plan content, URLs, redirects, testing and launch. Scope depends on the platforms involved.",
        cta: "Talk to us about Website migration",
      },
    ],
  },

  ctaTitle: "Ready to launch a faster, higher-converting website?",
  ctaDescription:
    "Tell us about your business goals. You will receive a 14-day build roadmap, speed audit, and fixed-scope quote within 24 hours.",
  ctaButtonText: "Start Your Website",
  popupFormData: WEBSITE_POPUP_FORM_DATA,
};

export default function WebsiteServicesPage() {
  return <SubServiceTemplate config={WEBSITE_CONFIG} />;
}
