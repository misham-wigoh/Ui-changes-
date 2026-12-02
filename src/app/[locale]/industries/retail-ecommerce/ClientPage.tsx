"use client";

import {
  BarChart3,
  DollarSign,
  Globe,
  Handshake,
  Package,
  Phone,
  ShoppingBag,
  Star,
  Zap,
} from "lucide-react";
import IndustryTemplate, { type IndustryConfig } from "@/components/industries/IndustryTemplate";

const RETAIL_ECOMMERCE_CONFIG: IndustryConfig = {
  badge: "Retail & E-Commerce",
  titleLead: "AI-Driven Conversion",
  titleAccent: "Growth Right Away",
  subtitle:
    "Answer product & order questions 24/7, recover abandoned carts via WhatsApp, and turn buyers into repeat customers.",
  heroImage: "/images/industry_section/ecommerce.jpg",
  heroImageAlt: "AI retail and e-commerce conversion assistant",
  heroStatLeft: { label: "Engagement", value: "+40%" },
  heroStatRight: { value: "98%", unit: "SMS Open", sub: "Cart & order alerts", pill: "Higher ROAS" },
  heroSocialCount: "1.5k",
  problemsHeading: { lead: "Turn every shopper question", accent: "into a sale." },
  problemsIntro: "Eliminate support bottlenecks and keep shoppers buying around the clock.",
  problems: [
    {
      icon: Phone,
      problem: "Missed Customer Inquiries = Lost Sales",
      description: "Your team can't handle all customer calls during peak hours, leading to abandoned carts and lost revenue.",
      solution: "Conversations AI answers every inquiry 24/7, provides product information, tracks orders, and captures customer details instantly.",
    },
    {
      icon: Star,
      problem: "Poor Reviews Hurt Sales",
      description: "Negative reviews on Google and marketplaces damage your brand, but you don't have time to monitor and respond.",
      solution: "Reputation Management automates review requests, monitors feedback across platforms, and helps you respond quickly to maintain customer trust.",
    },
    {
      icon: Package,
      problem: "Order Status Questions Overwhelm Support",
      description: "Customers constantly call about order tracking, returns, and delivery, consuming valuable support resources.",
      solution: "AI-powered system handles common queries automatically, provides real-time order updates, and escalates complex issues to your team.",
    },
  ],
  benefitsHeading: { lead: "Built for modern retail", accent: "& online stores." },
  benefitsIntro: "From WhatsApp order updates to automated win-back email and SMS campaigns.",
  benefits: [
    { icon: ShoppingBag, headline: "Built for Retail", description: "Customized for retail stores, e-commerce shops, and online marketplaces with product-specific features." },
    { icon: Globe, headline: "Multilingual Support", description: "Serve customers in Hindi, English, Tamil, and more regional languages." },
    { icon: BarChart3, headline: "Sales Insights", description: "Track customer inquiries, popular products, peak shopping times, and conversion trends." },
    { icon: Zap, headline: "Quick Setup", description: "Go live in 24 hours with no technical expertise required." },
    { icon: DollarSign, headline: "Affordable Pricing", description: "Plans starting at ₹299/month—far cheaper than hiring support staff." },
    { icon: Handshake, headline: "Dedicated Support", description: "Our team helps connect your product catalog, order tracking, and CRM." },
  ],
  faqs: [
    {
      question: "Can the AI answer sizing, stock, and delivery questions?",
      answer: "Yes. It responds instantly across web chat, WhatsApp, and phone with your latest product and shipping policies.",
    },
    {
      question: "How does it help recover abandoned carts?",
      answer: "Automated SMS and WhatsApp follow-ups reach shoppers right where they read, with 98% average open rates.",
    },
    {
      question: "Does it integrate with our CRM?",
      answer: "Every shopper conversation, order inquiry, and review is synced automatically into your free AiMT CRM.",
    },
  ],
  ctaTitle: "Ready to scale your retail conversions?",
  ctaDescription: "Book a free 20-minute strategy call. We will show you how AiMT automates shopper support and repeat sales.",
  ctaButtonText: "Get Started",
};

export default function RetailEcommercePage() {
  return <IndustryTemplate config={RETAIL_ECOMMERCE_CONFIG} />;
}
