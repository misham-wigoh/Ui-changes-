"use client";

import {
  BarChart3,
  Calendar,
  DollarSign,
  Globe,
  Handshake,
  Home,
  Phone,
  Star,
  Zap,
} from "lucide-react";
import IndustryTemplate, { type IndustryConfig } from "@/components/industries/IndustryTemplate";

const REAL_ESTATE_CONFIG: IndustryConfig = {
  badge: "Real Estate",
  titleLead: "AI-Driven Lead Growth For",
  titleAccent: "Real Estate Teams",
  subtitle:
    "Answer every buyer inquiry while you're showing properties, qualify leads automatically, and schedule viewings 24/7.",
  heroImage: "/images/industry_section/realestate.jpg",
  heroImageAlt: "AI real estate lead qualification and viewing scheduler",
  heroStatLeft: { label: "Viewing Bookings", value: "+45%" },
  heroStatRight: { value: "3x", unit: "Faster", sub: "Lead response time", pill: "Auto-qualified" },
  heroSocialCount: "1.8k",
  problemsHeading: { lead: "Never miss a buyer lead", accent: "between showings." },
  problemsIntro: "Turn every missed property call into a qualified buyer viewing in your calendar.",
  problems: [
    {
      icon: Phone,
      problem: "Missed Property Leads = Lost Commissions",
      description: "Prospective buyers call when you're showing properties, leading to missed opportunities and lost deals.",
      solution: "Conversations AI answers every inquiry 24/7, qualifies leads, schedules viewings, and captures detailed buyer preferences instantly.",
    },
    {
      icon: Star,
      problem: "Online Reviews Impact Trust",
      description: "Negative reviews about responsiveness or service quality can drive buyers to competitor agents.",
      solution: "Reputation Management automates review requests after closings, monitors feedback, and helps you maintain a professional online presence.",
    },
    {
      icon: Calendar,
      problem: "Scheduling Viewings is Time-Consuming",
      description: "Coordinating property viewings with multiple buyers, sellers, and schedules eats up valuable selling time.",
      solution: "AI-powered scheduling system handles viewing appointments automatically, sends reminders, and optimizes your calendar for maximum efficiency.",
    },
  ],
  benefitsHeading: { lead: "Built for agents,", accent: "brokers & agencies." },
  benefitsIntro: "Capture, qualify, and nurture buyers and sellers from first click to closing.",
  benefits: [
    { icon: Home, headline: "Built for Real Estate", description: "Customized for real estate agents, brokers, and agencies with property-specific features." },
    { icon: Globe, headline: "Multilingual Support", description: "Communicate with clients in Hindi, English, Tamil, and more regional languages." },
    { icon: BarChart3, headline: "Lead Insights", description: "Track lead sources, property interest, viewing conversion rates, and buyer preferences." },
    { icon: Zap, headline: "Quick Setup", description: "Go live in 24 hours with no technical expertise required." },
    { icon: DollarSign, headline: "Affordable Pricing", description: "Plans starting at ₹299/month—pay for itself with one extra closing per year." },
    { icon: Handshake, headline: "Dedicated Support", description: "Our team configures your property listings, viewing calendar, and CRM pipeline." },
  ],
  faqs: [
    {
      question: "How does the AI qualify property buyers?",
      answer: "It asks about preferred neighbourhoods, budget, bedrooms, and timeline, then logs the qualified lead directly into your CRM.",
    },
    {
      question: "Can it book property viewings straight into my calendar?",
      answer: "Yes. It checks your live availability and sends automated SMS/WhatsApp reminders to reduce no-shows.",
    },
    {
      question: "Does it work for both rentals and sales?",
      answer: "Yes—you can configure separate qualification flows for buyers, sellers, landlords, and tenants.",
    },
  ],
  ctaTitle: "Ready to close more property deals?",
  ctaDescription: "Book a free 20-minute strategy call. We will show you how AiMT captures and qualifies buyer leads 24/7.",
  ctaButtonText: "Get Started",
};

export default function RealEstatePage() {
  return <IndustryTemplate config={REAL_ESTATE_CONFIG} />;
}
