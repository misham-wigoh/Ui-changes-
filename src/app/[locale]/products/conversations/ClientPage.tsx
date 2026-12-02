"use client";

import { BarChart3, Bot, Brain, MessageSquare, Phone, Users } from "lucide-react";
import ProductTemplate, { type ProductConfig } from "@/components/products/ProductTemplate";

const CONVERSATIONS_CONFIG: ProductConfig = {
  hero: {
    tone: "sky",
    title: { a: "AI chatbot for", b1: "your website", b2: "and", c: "WhatsApp" },
    description: "An assistant that answers every chat and call, qualifies leads and books appointments, around the clock.",
    primaryCta: "Get Started",
    demoVideo: "/images/conversations/conv_video_compressed.mp4",
    photo: { src: "/images/services/ai-products-v3.jpg", alt: "A phone showing a live chat", position: "88% 68%" },
    blog: { image: "/images/conversations/con3.png", alt: "AI chatbot inbox", title: "See it in action", text: "Watch the assistant answer, qualify and book.", action: "Watch demo" },
    stats: [
      { value: "24/7", label: "AI assistant availability" },
      { value: "3x", label: "Faster responses" },
      { value: "87%", label: "Customer satisfaction" },
    ],
    tiles: [
      { icon: Bot, tone: "amber" },
      { icon: Phone, tone: "violet" },
    ],
    feature: { title: "Every chat and call answered", description: "Qualify leads and book appointments around the clock." },
  },

  showcase: {
    heading: { lead: "One conversation,", accent: "four layers." },
    intro: "Each layer answers, qualifies, hands off or learns, so no customer is left waiting.",
    tabs: [
      {
        tab: "AI Chatbot",
        tone: "sky",
        heading: "An AI chatbot handles unlimited conversations at once across your website, WhatsApp, SMS and calls, without tiring.",
        big: "3x",
        bigLabel: "faster response times",
        cta: "Meet the chatbot",
        icon: Bot,
        panelTag: "CHAT",
        panelStatus: "Live",
        panelTitle: "Enquiry answered",
        rows: [
          { label: "Channels", value: "Web, WhatsApp, SMS" },
          { label: "Capacity", value: "Unlimited chats" },
          { label: "Tone", value: "Human-like" },
        ],
      },
      {
        tab: "Receptionist",
        tone: "violet",
        heading: "An AI receptionist picks up the phone, books appointments, qualifies leads and answers common questions.",
        big: "24/7",
        bigLabel: "calls answered",
        cta: "Hear it in action",
        icon: Phone,
        panelTag: "VOICE",
        panelStatus: "Answering",
        panelTitle: "Appointment booked",
        rows: [
          { label: "Calls", value: "Answered instantly" },
          { label: "Booking", value: "Into your calendar" },
          { label: "Leads", value: "Qualified" },
        ],
      },
      {
        tab: "Handoff",
        tone: "amber",
        heading: "When a case needs a person, the chat moves to your team with the full history and sentiment attached.",
        big: "87%",
        bigLabel: "customer satisfaction",
        cta: "See the handoff",
        icon: Users,
        panelTag: "HANDOFF",
        panelStatus: "Escalated",
        panelTitle: "Routed to an agent",
        rows: [
          { label: "Context", value: "Full history" },
          { label: "Sentiment", value: "Watched live" },
          { label: "Owner", value: "Right person" },
        ],
      },
      {
        tab: "Insights",
        tone: "teal",
        heading: "See how the chatbot performs, how many leads it captures and where answers can improve.",
        big: "65%",
        bigLabel: "lower support cost",
        cta: "See the analytics",
        icon: BarChart3,
        panelTag: "INSIGHT",
        panelStatus: "Updated",
        panelTitle: "Chatbot performance",
        rows: [
          { label: "Resolution", value: "Tracked" },
          { label: "Leads", value: "Captured" },
          { label: "Satisfaction", value: "Scored" },
        ],
      },
    ],
  },

  stats: [
    { value: "87%", label: "Customer satisfaction rate with the AI chatbot platform" },
    { value: "3x", label: "Faster response times with automated customer support" },
    { value: "65%", label: "Lower support cost with AI-powered chatbots" },
    { value: "24/7", label: "AI assistant availability for lead capture and service" },
  ],

  benefitsHeading: { lead: "Conversation tools that", accent: "never sleep." },
  benefitsIntro: "One assistant for your website, WhatsApp, SMS and phone line, with your team a handoff away.",
  benefits: [
    { title: "A chatbot that handles unlimited conversations at once", description: "Manage thousands of conversations across website chat, WhatsApp, SMS and calls without losing quality.", image: "/images/conversations/con3.png" },
    { title: "Intelligent lead capture and qualification", description: "Qualify leads automatically, collect the details you need and route high-value prospects to sales at the right moment.", image: "/images/conversations/con4.png" },
    { title: "Seamless handoff from chatbot to human agents", description: "Complex cases move to your team with the full context and conversation history attached.", image: "/images/conversations/con5.png" },
    { title: "Multi-language support for global customers", description: "Talk to customers in their own language with real-time translation and culturally aware replies.", image: "/images/conversations/con1.png" },
    { title: "Sentiment analysis in every conversation", description: "Spot frustrated customers in real time and escalate them for a better outcome.", image: "/images/conversations/con2.png" },
    { title: "Complete analytics on chatbot performance", description: "See satisfaction, lead capture and resolution rates, and find where answers can improve.", image: "/images/conversations/con3.png" },
  ],

  stepsHeading: { lead: "Go live in", accent: "3 easy steps." },
  stepsIntro: "We do the setup; you review the conversations and approve what goes live.",
  steps: [
    { title: "Teach the assistant", description: "Share your services, hours, pricing and common questions so it answers like your team.", icon: Brain },
    { title: "Connect your channels", description: "Switch on your website chat, WhatsApp, SMS and phone line, and link your calendar and CRM.", icon: MessageSquare },
    { title: "Go live and improve", description: "It answers around the clock while you review real chats and tune the replies.", icon: BarChart3 },
  ],

  ctaTitle: "Ready to answer every customer, every time?",
  ctaDescription:
    "Book a free 20-minute strategy call. We will map your customer conversations and show you what the AI assistant can take over.",
  ctaButtonText: "Get Started",
};

export default function ConversationsPage() {
  return <ProductTemplate config={CONVERSATIONS_CONFIG} />;
}
