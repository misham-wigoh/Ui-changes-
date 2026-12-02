export type CaseStudyMetric = {
  value: string;
  label: string;
};

export type CaseStudyStep = {
  phase: string;
  title: string;
  summary: string;
};

export type CaseStudyProduct = {
  name: string;
  href: string;
};

export type CaseStudy = {
  slug: string;
  categoryKey: "healthcare" | "salons" | "restaurants" | "realestate" | "education" | "retail";
  company: string;
  industry: string;
  location: string;
  timeframe: string;
  title: string;
  summary: string;
  coverImage: string;
  coverAlt: string;
  metrics: CaseStudyMetric[];
  challenge: string[];
  solution: string[];
  timeline: CaseStudyStep[];
  outcomes: string[];
  productsUsed: CaseStudyProduct[];
};

const CASE_STUDIES: CaseStudy[] = [
  {
    slug: "metropolitan-medical-center",
    categoryKey: "healthcare",
    company: "Metropolitan Medical Center",
    industry: "Healthcare & Clinics",
    location: "12 Regional Clinics",
    timeframe: "90-Day Rollout",
    title: "Unifying 12 clinics under one automated patient reputation & booking flow",
    summary:
      "Disconnected clinic listings and slow manual review replies made it hard for new patients to find and trust nearby branches. AiMT unified all 12 locations in one automated flow.",
    coverImage: "/images/industry_section/healthcare.jpg",
    coverAlt: "Doctors and staff at Metropolitan Medical Center",
    metrics: [
      { value: "4.9/5", label: "Average rating" },
      { value: "12", label: "Clinics synced" },
      { value: "10K+", label: "Patients reached" },
      { value: "100%", label: "Review reply rate" },
    ],
    challenge: [
      "Disconnected clinic listings and slow manual review replies made it hard for new patients to find and trust nearby branches.",
      "Front-desk teams spent hours every week updating clinic hours across directories and answering repetitive after-hours inquiries.",
    ],
    solution: [
      "Centralized directory sync, automated HIPAA-safe review responses, and 24/7 AI patient inquiry routing across all 12 locations.",
      "Every clinic now displays verified hours, booking links, and timely patient feedback in one unified AiMT workspace.",
    ],
    timeline: [
      {
        phase: "Weeks 1–2",
        title: "Directory sync across 12 clinics",
        summary: "Consolidated 12 clinic profiles and locked verified details across 100+ search and map directories.",
      },
      {
        phase: "Weeks 3–4",
        title: "Automated reputation workflows",
        summary: "Enabled post-visit review invitations and HIPAA-conscious response templates across every clinic.",
      },
      {
        phase: "Months 2–3",
        title: "24/7 AI patient inquiry routing",
        summary: "Connected web chat and messaging channels to route appointment requests to the nearest clinic.",
      },
    ],
    outcomes: [
      "Maintained a 4.9/5 average rating across all 12 clinic locations.",
      "Reached 10K+ patients with accurate local listings and instant appointment routing.",
      "Eliminated manual directory updates across regional clinic managers.",
    ],
    productsUsed: [
      { name: "Local SEO & Listings", href: "/products/listings" },
      { name: "Reviews", href: "/products/reviews" },
      { name: "Conversations", href: "/products/conversations" },
      { name: "CRM", href: "/products/crm" },
    ],
  },
  {
    slug: "bliss-beauty-spa",
    categoryKey: "salons",
    company: "Bliss Beauty Spa",
    industry: "Salons, Spas & Wellness",
    location: "Single Flagship Studio",
    timeframe: "60-Day Rollout",
    title: "Increasing weekly salon bookings by 180% with 24/7 AI scheduling",
    summary:
      "Missed after-hours calls and manual DM replies meant high-intent clients booked elsewhere. Bliss Beauty Spa deployed AiMT's AI booking assistant and captured 300+ weekly bookings.",
    coverImage: "/images/industry_section/salon.jpg",
    coverAlt: "Stylist and client at Bliss Beauty Spa",
    metrics: [
      { value: "+180%", label: "Booking growth" },
      { value: "4.9/5", label: "Average rating" },
      { value: "300+", label: "Weekly bookings" },
      { value: "92%", label: "Client retention" },
    ],
    challenge: [
      "Missed after-hours calls and manual DM replies meant high-intent clients booked elsewhere before staff could respond.",
      "Stylists were interrupted mid-appointment trying to confirm slots and follow up for reviews.",
    ],
    solution: [
      "Deployed AiMT's AI chat booking assistant and automated post-visit review requests to capture every inquiry and build repeat visits.",
      "Clients now check availability, pick a stylist, and confirm appointments in seconds—day or night.",
    ],
    timeline: [
      {
        phase: "Weeks 1–2",
        title: "24/7 AI booking assistant",
        summary: "Connected Instagram DMs, web chat, and SMS into one AI scheduling inbox.",
      },
      {
        phase: "Weeks 3–4",
        title: "Automated reminders & reviews",
        summary: "Added automated appointment confirmations and post-visit review requests.",
      },
      {
        phase: "Month 2",
        title: "Win-back & retention flows",
        summary: "Launched automated 6-week rebooking nudges to lift repeat visits to 92%.",
      },
    ],
    outcomes: [
      "Increased weekly salon bookings by 180% to 300+ appointments per week.",
      "Achieved 92% client retention and a 4.9/5 average rating.",
      "Freed front-desk staff from manual DM and phone tag.",
    ],
    productsUsed: [
      { name: "Conversations", href: "/products/conversations" },
      { name: "Reviews", href: "/products/reviews" },
      { name: "Emails & SMS", href: "/products/emails" },
      { name: "CRM", href: "/products/crm" },
    ],
  },
  {
    slug: "artisan-bistro-chain",
    categoryKey: "restaurants",
    company: "Artisan Bistro Chain",
    industry: "Restaurants & Cafés",
    location: "8 Bistro Locations",
    timeframe: "90-Day Rollout",
    title: "Protecting 5-star ratings across 8 expanding bistro locations",
    summary:
      "Rapid multi-city expansion created inconsistent local listings and delayed feedback loops. AiMT standardized all 8 locations and kept ratings at 4.8/5 across 1K+ daily orders.",
    coverImage: "/images/industry_section/restaurant.jpg",
    coverAlt: "Dining room at Artisan Bistro Chain",
    metrics: [
      { value: "4.8/5", label: "Average rating" },
      { value: "8", label: "Locations managed" },
      { value: "1K+", label: "Daily orders" },
      { value: "100%", label: "Listings synced" },
    ],
    challenge: [
      "Rapid multi-city expansion created inconsistent local listings and delayed feedback loops during peak dining hours.",
      "Each new bistro branch struggled to keep menus, hours, and delivery links accurate across map platforms.",
    ],
    solution: [
      "Automated Google & delivery-platform review monitoring with instant AI-drafted responses and unified location management.",
      "Centralized all 8 bistro locations so brand standards and 5-star responsiveness scale effortlessly.",
    ],
    timeline: [
      {
        phase: "Weeks 1–2",
        title: "Multi-location listing sync",
        summary: "Standardized hours, menus, and map pins across all 8 bistro branches.",
      },
      {
        phase: "Weeks 3–4",
        title: "Unified review inbox",
        summary: "Enabled real-time alerts and AI-drafted replies for Google and dining platforms.",
      },
      {
        phase: "Months 2–3",
        title: "Local campaign automation",
        summary: "Rolled out automated social posts and seasonal email promos per neighborhood.",
      },
    ],
    outcomes: [
      "Maintained a 4.8/5 average rating across all 8 expanding locations.",
      "Supported 1K+ daily orders with accurate local discovery.",
      "Cut review response times from days to minutes.",
    ],
    productsUsed: [
      { name: "Reviews", href: "/products/reviews" },
      { name: "Local SEO & Listings", href: "/products/listings" },
      { name: "Social", href: "/products/social" },
    ],
  },
  {
    slug: "premier-real-estate-group",
    categoryKey: "realestate",
    company: "Premier Real Estate Group",
    industry: "Real Estate & Property",
    location: "500+ Active Listings",
    timeframe: "120-Day Rollout",
    title: "Driving 300% more qualified property leads via local SEO",
    summary:
      "High-value property listings struggled to rank against national portals. Premier Real Estate Group combined hyper-local SEO, agent reputation, and AiMT CRM to 3x lead generation.",
    coverImage: "/images/industry_section/realestate.jpg",
    coverAlt: "Residential properties managed by Premier Real Estate Group",
    metrics: [
      { value: "+300%", label: "Lead generation" },
      { value: "4.8/5", label: "Average rating" },
      { value: "500+", label: "Active listings" },
      { value: "$50M+", label: "Sales volume" },
    ],
    challenge: [
      "High-value property listings struggled to rank in local map packs against national portals.",
      "Inbound buyer and seller inquiries were scattered across agent phones and email threads.",
    ],
    solution: [
      "Combined hyper-local SEO optimization, verified agent reputation profiles, and automated lead capture in one CRM.",
      "Every property inquiry now enters a tracked pipeline with instant AI follow-up and viewing scheduling.",
    ],
    timeline: [
      {
        phase: "Month 1",
        title: "Hyper-local SEO & agent profiles",
        summary: "Optimized neighborhood landing pages and verified agent Google profiles.",
      },
      {
        phase: "Month 2",
        title: "CRM pipeline automation",
        summary: "Connected web forms and chat inquiries directly into AiMT CRM.",
      },
      {
        phase: "Months 3–4",
        title: "Reputation & referral flywheel",
        summary: "Automated post-closing review collection to boost local map pack trust.",
      },
    ],
    outcomes: [
      "Increased qualified lead generation by 300%.",
      "Supported 500+ active listings and $50M+ in sales volume.",
      "Maintained a 4.8/5 client rating across brokerage teams.",
    ],
    productsUsed: [
      { name: "Local SEO & Listings", href: "/products/listings" },
      { name: "CRM", href: "/products/crm" },
      { name: "Reviews", href: "/products/reviews" },
      { name: "Conversations", href: "/products/conversations" },
    ],
  },
  {
    slug: "global-learning-institute",
    categoryKey: "education",
    company: "Global Learning Institute",
    industry: "Education & Coaching",
    location: "50+ Active Courses",
    timeframe: "90-Day Rollout",
    title: "Scaling student enrollment for 50+ online & hybrid courses",
    summary:
      "Prospective students dropped off when course questions went unanswered after hours. Global Learning Institute used AiMT to qualify inquiries 24/7 and scale to 5K+ enrolled students.",
    coverImage: "/images/industry_section/education.jpg",
    coverAlt: "Students at Global Learning Institute",
    metrics: [
      { value: "4.9/5", label: "Student rating" },
      { value: "5K+", label: "Enrolled students" },
      { value: "50+", label: "Active courses" },
      { value: "24/7", label: "Admissions support" },
    ],
    challenge: [
      "Prospective students dropped off when course questions went unanswered outside admissions office hours.",
      "Marketing teams lacked a unified view of which social and email campaigns drove actual enrollments.",
    ],
    solution: [
      "Launched AI-driven course promotion campaigns paired with instant student inquiry qualification and automated follow-ups.",
      "Prospective learners now get instant syllabus answers, fee details, and advisor booking links around the clock.",
    ],
    timeline: [
      {
        phase: "Weeks 1–2",
        title: "AI admissions chat",
        summary: "Trained AiMT Conversations on 50+ course catalogs, schedules, and FAQs.",
      },
      {
        phase: "Weeks 3–4",
        title: "Email & SMS nurture flows",
        summary: "Built automated follow-up sequences for prospective students who requested syllabi.",
      },
      {
        phase: "Months 2–3",
        title: "Social & review growth",
        summary: "Scaled student success stories across social channels and maintained a 4.9/5 rating.",
      },
    ],
    outcomes: [
      "Scaled enrollment to 5K+ students across 50+ online and hybrid courses.",
      "Achieved a 4.9/5 average student rating.",
      "Eliminated after-hours lead drop-off with 24/7 AI admissions support.",
    ],
    productsUsed: [
      { name: "Conversations", href: "/products/conversations" },
      { name: "Emails & SMS", href: "/products/emails" },
      { name: "Social", href: "/products/social" },
      { name: "CRM", href: "/products/crm" },
    ],
  },
  {
    slug: "trendmart-retail",
    categoryKey: "retail",
    company: "TrendMart Retail",
    industry: "Retail & E-commerce",
    location: "15 Storefronts",
    timeframe: "90-Day Rollout",
    title: "Connecting 15 retail storefronts with unified customer engagement",
    summary:
      "Store managers lacked visibility into reviews and repeat-buyer campaigns across regional branches. TrendMart unified all 15 storefronts in AiMT, supporting $5M+ in annual revenue.",
    coverImage: "/images/industry_section/ecommerce.jpg",
    coverAlt: "TrendMart Retail storefront and products",
    metrics: [
      { value: "4.7/5", label: "Average rating" },
      { value: "15", label: "Storefronts unified" },
      { value: "$5M+", label: "Annual revenue" },
      { value: "100%", label: "Omnichannel CRM" },
    ],
    challenge: [
      "Store managers lacked visibility into customer reviews and repeat-buyer campaigns across regional branches.",
      "Customer records were fragmented between in-store POS and online inquiries.",
    ],
    solution: [
      "Unified all 15 stores in AiMT's CRM with automated review collection and omnichannel customer follow-up.",
      "Headquarters and local managers now share one real-time view of store reputation, promotions, and customer loyalty.",
    ],
    timeline: [
      {
        phase: "Weeks 1–2",
        title: "15-storefront onboarding",
        summary: "Connected all 15 store listings and Google profiles into one central dashboard.",
      },
      {
        phase: "Weeks 3–4",
        title: "Automated review collection",
        summary: "Launched post-purchase SMS and email review invites for every branch.",
      },
      {
        phase: "Months 2–3",
        title: "Repeat-buyer campaigns",
        summary: "Activated segmented email and social promotions tied to AiMT CRM.",
      },
    ],
    outcomes: [
      "Unified 15 retail storefronts under one customer engagement platform.",
      "Supported $5M+ in annual revenue with a 4.7/5 customer rating.",
      "Increased repeat foot traffic and online engagement across every region.",
    ],
    productsUsed: [
      { name: "CRM", href: "/products/crm" },
      { name: "Reviews", href: "/products/reviews" },
      { name: "Local SEO & Listings", href: "/products/listings" },
      { name: "Emails & SMS", href: "/products/emails" },
    ],
  },
];

export function getCaseStudies(): CaseStudy[] {
  return CASE_STUDIES;
}

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((study) => study.slug === slug);
}

export function getRelatedCaseStudies(currentSlug: string, limit = 3): CaseStudy[] {
  return CASE_STUDIES.filter((study) => study.slug !== currentSlug).slice(0, limit);
}
