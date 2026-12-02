"use client";

import { BarChart3, Bot, Brain, Cpu, MessageSquare, Sparkles, Workflow, Zap } from "lucide-react";
import { AI_AUTOMATION_POPUP_FORM_DATA } from "@/components/CrmFormModal";
import SubServiceTemplate, { type SubServiceConfig } from "@/components/services/SubServiceTemplate";

const AI_CONFIG: SubServiceConfig = {
  heroTone: "violet",
  heroBadgeTag: "24/7 AI",
  heroBadgeText: "Automated lead & booking workflows",
  heroTitleLead: "Automate, Qualify & Book Leads",
  heroTitleAccent: "24/7",
  heroDescription:
    "Deploy custom AI chat agents, missed-call text-backs, and automated CRM pipelines that qualify leads, book appointments, and cut manual work.",
  heroPrimaryCta: "Book a consultation",
  heroSecondaryCta: "How it works",
  heroTrustCount: "200+ workflows",
  heroTrustLabel: "running across client teams",
  heroImage: "/images/services/ai-automation-v3.jpg",
  heroImageAlt: "24/7 AI automation and smart workflow systems by AiMT",
  heroCredentialTitle: "< 2 sec",
  heroCredentialSub: "Instant AI response",
  heroMetricLabel: "Manual work saved",
  heroMetricValue: "-80%",
  heroMetricBg: "bg-brand-violet",
  heroIcon: Bot,

  aboutTag: "About AI Automation",
  aboutTitleLead: "We Built AiMT Automation to Make Growth",
  aboutTitleAccent: "Run 24/7.",
  aboutDescription:
    "Businesses lose up to 40% of inbound leads after hours. We wire custom AI chat, WhatsApp, and CRM workflows so every prospect gets an instant, helpful reply.",
  aboutBullets: [
    "Trained on your exact services, pricing, and calendar rules",
    "Instant missed-call text-back & multi-channel routing",
    "Seamless sync with AiMT CRM and your existing tools",
  ],
  aboutStatValue: "200+",
  aboutStatLabel: "AI workflows live 24/7",
  aboutPrimaryCta: "Automate now",
  aboutSecondaryCta: "View capabilities",

  capabilitiesHeadingLead: "Intelligent AI",
  capabilitiesHeadingAccent: "Automation",
  capabilitiesDescription:
    "From conversational AI assistants to end-to-end workflow automation, we wire intelligence directly into your customer journey.",
  capabilities: [
    {
      id: "chatbots",
      title: "AI Chatbots & Virtual Assistants",
      description:
        "Conversational AI trained on your services, hours, and pricing to answer questions and book leads 24/7.",
      features: [
        "Natural Language Understanding",
        "Web, WhatsApp & SMS Channels",
        "Direct Calendar Booking",
        "Instant CRM Lead Sync",
      ],
      metricLabel: "Response Speed",
      metricValue: "< 2 Seconds",
      icon: Bot,
      accentBg: "bg-brand-violet",
    },
    {
      id: "workflows",
      title: "End-to-End Process Automation",
      description:
        "Eliminate repetitive copy-paste work with automated lead routing, follow-up sequences, and review requests.",
      features: [
        "Missed-Call Text-Back",
        "Automated Review Invites",
        "Multi-Step Nurture Flows",
        "Custom Webhook & API Triggers",
      ],
      metricLabel: "Efficiency Gain",
      metricValue: "80% Less Manual Work",
      icon: Workflow,
      accentBg: "bg-brand-blue",
    },
    {
      id: "ml-models",
      title: "Predictive Lead Scoring & ML",
      description:
        "Prioritize high-intent prospects automatically using smart scoring rules and behavioral signals.",
      features: [
        "Intent Detection",
        "Automated Pipeline Tagging",
        "Smart Escalation Rules",
        "Real-Time Alerts",
      ],
      metricLabel: "Qualification Accuracy",
      metricValue: "95% Precision",
      icon: Brain,
      accentBg: "bg-brand-emerald",
    },
    {
      id: "analytics",
      title: "AI Analytics & Attribution",
      description:
        "See every conversation, booked call, and campaign ROI in one unified real-time reporting view.",
      features: [
        "Channel Attribution",
        "Conversation Summaries",
        "Weekly ROI Digests",
        "Conversion Funnel Tracking",
      ],
      metricLabel: "Visibility",
      metricValue: "Real-Time ROI",
      icon: BarChart3,
      accentBg: "bg-brand-amber",
    },
  ],

  section3HeadingLead: "Measurable AI",
  section3HeadingAccent: "Impact",
  section3Description:
    "Every workflow we deploy is measured against response speed, hours saved, and booked revenue.",
  section3Items: [
    {
      badge: "80%",
      title: "Manual Work Reduced",
      description: "Automate repetitive intake, reminders, and CRM updates around the clock.",
      icon: Zap,
      accentBg: "bg-brand-violet",
    },
    {
      badge: "50%",
      title: "Faster Response Times",
      description: "Engage every web visitor and missed call before they move to a competitor.",
      icon: MessageSquare,
      accentBg: "bg-brand-blue",
    },
    {
      badge: "95%",
      title: "Routing Accuracy",
      description: "Smart qualification ensures your team focuses on ready-to-buy leads.",
      icon: Cpu,
      accentBg: "bg-brand-emerald",
    },
    {
      badge: "24/7",
      title: "Always-On Coverage",
      description: "Capture nights, weekends, and peak-hour inquiries without extra headcount.",
      icon: Sparkles,
      accentBg: "bg-brand-amber",
    },
  ],
  section3Pills: ["OpenAI", "WhatsApp API", "Twilio SMS", "AiMT CRM", "Webhooks", "Google Calendar", "NLP"],

  showcaseHeadingLead: "AI Automation",
  showcaseHeadingAccent: "Use Cases",
  showcaseDescription:
    "See how businesses put our AI workflows to work across customer support, sales, and marketing.",
  showcaseItems: [
    {
      category: "Support",
      title: "Customer Service Agent",
      description:
        "Answers FAQs, checks appointment availability, and escalates urgent requests with full context.",
      tags: ["NLP", "Web Chat", "CRM"],
      metric: "24/7 Instant",
      accentBg: "bg-brand-violet",
    },
    {
      category: "Sales Pipeline",
      title: "Lead Qualification & Booking",
      description:
        "Scores inbound leads, sends instant SMS follow-ups, and books discovery calls directly on your calendar.",
      tags: ["Lead Scoring", "SMS", "Calendar"],
      metric: "+3.4x Bookings",
      accentBg: "bg-brand-blue",
    },
    {
      category: "Reputation",
      title: "Automated Review Engine",
      description:
        "Triggers personalized Google review invites after completed visits and drafts tailored AI replies.",
      tags: ["Google Reviews", "AI Replies", "CRM"],
      metric: "4.9★ Avg Rating",
      accentBg: "bg-brand-emerald",
    },
  ],

  details: {
    layersHeading: { lead: "One automation,", accent: "four layers." },
    layersIntro: "Each layer answers, routes or follows up, so no lead is left waiting and nothing is copied by hand.",
    layers: [
      {
        tab: "AI Chat Agents",
        tone: "sky",
        heading: "An assistant trained on your services, hours and pricing answers questions and books appointments in the chat, on your site, WhatsApp and SMS.",
        big: "< 2",
        bigLabel: "seconds to reply",
        cta: "Meet the agent",
        icon: Bot,
        panelTag: "CHAT",
        panelStatus: "Live",
        panelTitle: "New enquiry answered",
        rows: [
        { label: "Channels", value: "Web, WhatsApp, SMS" },
        { label: "Booking", value: "Into your calendar" },
        { label: "Lead", value: "Synced to CRM" },
        ],
      },
      {
        tab: "Missed-Call Text-Back",
        tone: "amber",
        heading: "Every missed call gets an instant text, so the lead stays warm until you are free to call them back.",
        big: "24/7",
        bigLabel: "coverage",
        cta: "Never miss a lead",
        icon: MessageSquare,
        panelTag: "TEXT-BACK",
        panelStatus: "Active",
        panelTitle: "Missed call, replied",
        rows: [
        { label: "Trigger", value: "Missed call" },
        { label: "Reply", value: "Instant text" },
        { label: "Next step", value: "Routed to you" },
        ],
      },
      {
        tab: "Workflows",
        tone: "violet",
        heading: "Lead routing, follow-up sequences and review requests run on their own, with webhooks for the tools you already use.",
        big: "80%",
        bigLabel: "less manual work",
        cta: "Automate now",
        icon: Workflow,
        panelTag: "FLOW",
        panelStatus: "Running",
        panelTitle: "Follow-up sequence",
        rows: [
        { label: "Follow-ups", value: "Multi-step" },
        { label: "Reviews", value: "Auto invites" },
        { label: "Triggers", value: "Webhook & API" },
        ],
      },
      {
        tab: "Scoring & Insight",
        tone: "teal",
        heading: "Predictive scoring ranks who to call first, and attribution shows which channel earned each booking.",
        big: "95%",
        bigLabel: "routing accuracy",
        cta: "See the dashboard",
        icon: BarChart3,
        panelTag: "INSIGHT",
        panelStatus: "Updated",
        panelTitle: "Lead ranking",
        rows: [
        { label: "Scoring", value: "Predictive" },
        { label: "Attribution", value: "Per channel" },
        { label: "Reporting", value: "Real-time ROI" },
        ],
      },
    ],

    essentialsHeading: { lead: "What automation", accent: "covers" },
    essentialsIntro: "Three layers that answer, route and follow up, so no lead is left waiting.",
    essentials: [
      {
        title: "AI chat and voice agents",
        description: "Trained on your services, hours and pricing to answer questions and book appointments around the clock.",
        cta: "Meet the agent",
        icon: Bot,
        surface: "paper",
        motif: "stack",
        chips: ["Web chat", "WhatsApp", "SMS"],
      },
      {
        title: "Missed-call text-back",
        description: "Every missed call gets an instant text, so the lead stays warm until you can call back.",
        cta: "Never miss a lead",
        icon: MessageSquare,
        surface: "sky",
        motif: "orbit",
        chips: ["Calls", "Chats", "Forms"],
      },
      {
        title: "Workflows and reporting",
        description: "Lead routing, follow-up sequences and review requests run on their own, with ROI you can see.",
        cta: "Automate now",
        icon: Workflow,
        surface: "ink",
        motif: "bars",
        chips: ["Leads", "Replies", "Reviews"],
      },
    ],

    whyHeading: { lead: "An automation team that", accent: "ships." },
    whyDescription:
      "We map your lead journey, train the agent on your business and wire it into your CRM, then keep tuning it with real conversations.",
    whyCta: "Automate now",
    sceneTitle: "Always on",
    sceneSub: "Chat, calls and forms feed one workflow that qualifies, books and follows up.",
    sceneChips: ["Map", "Train", "Connect", "Tune"],
    ratingLabel: "Average client rating",
    skillsTitle: "What we automate",
    skills: ["AI chat", "WhatsApp", "Missed-call text-back", "CRM sync", "Lead scoring", "Webhooks"],

    featuresHeading: { lead: "Features that", accent: "work alone." },
    featuresIntro: "The routine work happens without anyone clicking, so your team can focus on customers.",
    features: [
      { title: "Instant replies", description: "Under two seconds on every channel, day or night.", icon: Zap, tone: "violet" },
      { title: "Calendar booking", description: "The agent checks your calendar and books the slot inside the chat.", icon: Sparkles, tone: "sky" },
      { title: "Smart routing", description: "Leads reach the right person with the right context attached.", icon: Workflow, tone: "amber" },
      { title: "Live analytics", description: "Response times, bookings and ROI in one dashboard.", icon: BarChart3, tone: "teal" },
    ],

    stepsHeading: { lead: "Go live in", accent: "3 easy steps." },
    stepsIntro: "We do the setup; you review the conversations and approve what goes live.",
    steps: [
      { title: "Map your lead journey", description: "We trace how enquiries reach you today and where they stall, then agree which steps to automate.", icon: Workflow },
      { title: "Train and connect", description: "The agent learns your services, pricing and calendar rules, and connects to your CRM and channels.", icon: Brain },
      { title: "Launch and improve", description: "It goes live around the clock. We review real conversations and tune the answers every week.", icon: Cpu },
    ],
    stepsVisual: {
      title: "Lead workflow",
      status: "Live",
      metricValue: "-80%",
      metricLabel: "Manual work saved",
      rows: [
        { label: "Lead captured", value: "< 2 sec" },
        { label: "Qualified by AI", value: "Automatic" },
        { label: "Appointment booked", value: "In chat" },
      ],
    },
  },

  ctaTitle: "Ready to automate your lead capture & follow-ups?",
  ctaDescription:
    "Book a free 20-minute workflow audit. We will map out your AI agent architecture and deliver a fixed-scope plan within 24 hours.",
  ctaButtonText: "Automate Your Business",
  popupFormData: AI_AUTOMATION_POPUP_FORM_DATA,
  popupEyebrow: "LET'S AUTOMATE YOUR WORKFLOW",
};

export default function AIAutomationServicesPage() {
  return <SubServiceTemplate config={AI_CONFIG} />;
}
