"use client";

import {
  BarChart3,
  Calendar,
  DollarSign,
  Globe,
  Handshake,
  Phone,
  Star,
  UtensilsCrossed,
  Zap,
} from "lucide-react";
import IndustryTemplate, { type IndustryConfig } from "@/components/industries/IndustryTemplate";

const RESTAURANTS_CONFIG: IndustryConfig = {
  badge: "Restaurants",
  titleLead: "Fill Every Table With",
  titleAccent: "AI Hospitality",
  subtitle:
    "Answer reservation calls during dinner rush, cut no-shows by 40%, and turn happy diners into 5-star Google reviews.",
  heroImage: "/images/industry_section/restaurant.jpg",
  heroImageAlt: "AI restaurant reservation and review assistant",
  heroStatLeft: { label: "Fewer No-Shows", value: "-40%" },
  heroStatRight: { value: "24/7", unit: "Tables", sub: "Booked automatically", pill: "Zero missed calls" },
  heroSocialCount: "2.4k",
  problemsHeading: { lead: "Keep your dining room full", accent: "without extra staff." },
  problemsIntro: "Handle peak-hour calls, table reminders, and diner reviews automatically.",
  problems: [
    {
      icon: Phone,
      problem: "Missed Reservations = Empty Tables",
      description: "During peak hours, your staff can't handle all incoming calls, leading to lost reservations and revenue.",
      solution: "Conversations AI answers every call 24/7, takes reservations instantly, and handles table availability—even when your team is busy serving guests.",
    },
    {
      icon: Star,
      problem: "Online Reviews Make or Break You",
      description: "One negative review about slow service or food quality can drive customers to competitors.",
      solution: "Reputation Management automates review requests, monitors feedback across platforms, and helps you respond quickly to protect your brand.",
    },
    {
      icon: Calendar,
      problem: "No-Shows Waste Table Space",
      description: "Guests forget reservations, leaving tables empty during prime dining hours and losing potential revenue.",
      solution: "Automated SMS/WhatsApp reminders reduce no-shows by 40%, keeping your restaurant full and maximizing revenue.",
    },
  ],
  benefitsHeading: { lead: "Built for restaurants,", accent: "cafes & fine dining." },
  benefitsIntro: "Every tool tuned for hospitality—from table bookings to local map pack rankings.",
  benefits: [
    { icon: UtensilsCrossed, headline: "Built for Restaurants", description: "Customized for restaurants, cafes, fine dining, quick service, and food businesses." },
    { icon: Globe, headline: "Multilingual Support", description: "Serve customers in Hindi, English, Tamil, and other regional languages." },
    { icon: BarChart3, headline: "Dining Insights", description: "Track peak hours, popular dishes, reservation trends, and customer preferences." },
    { icon: Zap, headline: "Quick Setup", description: "Go live in 24 hours with no technical expertise required." },
    { icon: DollarSign, headline: "Affordable Pricing", description: "Plans starting at ₹299/month—cheaper than hiring additional staff." },
    { icon: Handshake, headline: "Dedicated Support", description: "Our team helps customize the system for your restaurant's unique needs." },
  ],
  faqs: [
    {
      question: "Can the AI answer menu, allergy, and parking questions?",
      answer: "Yes. It learns your menu, dietary options, hours, and seating rules so guests get instant answers on phone, web, and WhatsApp.",
    },
    {
      question: "How does it reduce reservation no-shows?",
      answer: "Guests receive automated SMS and WhatsApp confirmation reminders with one-tap confirm or reschedule options.",
    },
    {
      question: "Will it help us rank higher on Google Maps?",
      answer: "Yes. Automated post-visit review requests and consistent directory listings lift your local search visibility.",
    },
  ],
  ctaTitle: "Ready to fill more tables every night?",
  ctaDescription: "Book a free 20-minute strategy call. We will show you how AiMT handles reservations and reviews automatically.",
  ctaButtonText: "Get Started",
};

export default function RestaurantsPage() {
  return <IndustryTemplate config={RESTAURANTS_CONFIG} />;
}
