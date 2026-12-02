"use client";

import { BarChart3, Target, Users, Workflow } from "lucide-react";
import ProductTemplate, { type ProductConfig } from "@/components/products/ProductTemplate";

const CRM_CONFIG: ProductConfig = {
  hero: {
    tone: "teal",
    title: { a: "A smarter CRM", b1: "that closes", b2: "more", c: "deals" },
    description: "Every contact, deal and follow-up in one place, with automation that keeps your pipeline moving.",
    primaryCta: "Get Started",
    photo: { src: "/images/services/ai-automation-v3.jpg", alt: "A tablet showing a connected sales pipeline", position: "50% 45%" },
    blog: { image: "/images/Crm/crm4.png", alt: "CRM pipeline view", title: "See how it works", text: "Contacts, deals and follow-ups in one place.", action: "How it works" },
    stats: [
      { value: "45%", label: "Higher conversion" },
      { value: "60%", label: "Faster lead response" },
      { value: "3.2x", label: "Team productivity" },
    ],
    tiles: [
      { icon: Users, tone: "amber" },
      { icon: Target, tone: "violet" },
    ],
    feature: { title: "Your pipeline, always moving", description: "Contacts, deals and follow-ups in one connected place." },
  },

  showcase: {
    heading: { lead: "One customer record,", accent: "four layers." },
    intro: "Each layer tracks, moves, automates or measures, so no deal sits unowned.",
    tabs: [
      {
        tab: "Contacts",
        tone: "rose",
        heading: "Every customer detail and interaction in one intelligent profile, from first contact to loyal customer.",
        big: "78%",
        bigLabel: "better retention",
        cta: "Meet your contacts",
        icon: Users,
        panelTag: "CONTACTS",
        panelStatus: "Synced",
        panelTitle: "Customer profile",
        rows: [
          { label: "History", value: "Every touchpoint" },
          { label: "Details", value: "One profile" },
          { label: "Sync", value: "Email and calls" },
        ],
      },
      {
        tab: "Pipeline",
        tone: "amber",
        heading: "Track leads through every stage with automated workflows, so you always know the next step on each deal.",
        big: "45%",
        bigLabel: "higher conversion",
        cta: "See the pipeline",
        icon: Target,
        panelTag: "PIPELINE",
        panelStatus: "Moving",
        panelTitle: "Deal advanced",
        rows: [
          { label: "Stages", value: "Lead to closed" },
          { label: "Next step", value: "Always set" },
          { label: "Forecast", value: "Live" },
        ],
      },
      {
        tab: "Automation",
        tone: "teal",
        heading: "Tasks, reminders and follow-ups are created for you, so leads get a reply before they cool.",
        big: "60%",
        bigLabel: "faster lead response",
        cta: "Automate follow-ups",
        icon: Workflow,
        panelTag: "TASKS",
        panelStatus: "Running",
        panelTitle: "Follow-up queued",
        rows: [
          { label: "Tasks", value: "Auto-created" },
          { label: "Reminders", value: "On time" },
          { label: "Replies", value: "Drafted for you" },
        ],
      },
      {
        tab: "Analytics",
        tone: "sky",
        heading: "Deep insight into sales performance, customer behaviour and business growth, in one dashboard.",
        big: "3.2x",
        bigLabel: "team productivity",
        cta: "See the dashboard",
        icon: BarChart3,
        panelTag: "INSIGHT",
        panelStatus: "Updated",
        panelTitle: "Sales report",
        rows: [
          { label: "Win rate", value: "Tracked" },
          { label: "Team", value: "Per rep" },
          { label: "Revenue", value: "By source" },
        ],
      },
    ],
  },

  stats: [
    { value: "45%", label: "Average increase in sales conversion rates with the CRM" },
    { value: "60%", label: "Faster lead response with automated workflows" },
    { value: "78%", label: "Improvement in customer retention through better relationships" },
    { value: "3.2x", label: "Higher sales team productivity with automation" },
  ],

  benefitsHeading: { lead: "CRM tools that", accent: "move deals." },
  benefitsIntro: "Everything a sales team needs to track, follow up and close, in one connected place.",
  benefits: [
    { title: "Complete customer lifecycle management", description: "From first contact to loyal customer, manage every touchpoint with full profiles and automated workflows.", image: "/images/Crm/crm1.png" },
    { title: "AI-powered sales forecasting and insights", description: "Predict future sales, spot trends and make data-driven decisions with advanced analytics.", image: "/images/Crm/crm2.png" },
    { title: "Automated lead scoring and qualification", description: "The AI scores and prioritises prospects by behaviour so your team calls the best leads first.", image: "/images/Crm/crm3.png" },
    { title: "Seamless integrations with your existing tools", description: "Connect email, calendars, accounting software and other tools for a single workflow.", image: "/images/Crm/crm4.png" },
    { title: "Advanced reporting and dashboard analytics", description: "Get real-time visibility into sales performance and team productivity with customisable dashboards.", image: "/images/Crm/crm1.png" },
    { title: "Mobile CRM for sales teams on the go", description: "Access customer information, update records and manage tasks from anywhere.", image: "/images/Crm/crm2.png" },
  ],

  stepsHeading: { lead: "Get set up in", accent: "3 easy steps." },
  stepsIntro: "We import your data and set up your pipeline; you start selling.",
  steps: [
    { title: "Import your contacts", description: "Bring in your customers and leads from a spreadsheet or your existing tools.", icon: Users },
    { title: "Shape your pipeline", description: "Set the stages of your sales process and the follow-ups each one should trigger.", icon: Target },
    { title: "Sell and measure", description: "Work your deals while automation handles reminders, and watch performance in real time.", icon: BarChart3 },
  ],

  ctaTitle: "Ready to outperform the competition?",
  ctaDescription:
    "Book a free 20-minute strategy call. We will set up your pipeline and show you how fast a connected CRM can work.",
  ctaButtonText: "Get Started",
};

export default function CRMPage() {
  return <ProductTemplate config={CRM_CONFIG} />;
}
