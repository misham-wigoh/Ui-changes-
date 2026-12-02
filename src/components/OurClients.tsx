"use client";

import { useTranslations } from "next-intl";

interface ClientLogo {
  id: string;
  name: string;
  subtitle?: string;
  icon: (props: { className?: string }) => React.JSX.Element;
}

const CLIENT_LOGOS_ROW_1: ClientLogo[] = [
  {
    id: "real-state",
    name: "REAL",
    subtitle: "STATE",
    icon: ({ className }) => (
      <svg viewBox="0 0 44 32" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 22L16 8L28 22H4Z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M22 15L34 2L42 11V22H36" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        <circle cx="16" cy="24" r="3.5" fill="currentColor" />
        <path d="M38 4V1" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    ),
  },
  {
    id: "creative",
    name: "CREATIVE",
    subtitle: "ARCHITECTURE",
    icon: ({ className }) => (
      <svg viewBox="0 0 36 32" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="10" width="6" height="20" rx="1.5" fill="currentColor" opacity="0.7" />
        <rect x="11" y="4" width="6" height="26" rx="1.5" fill="currentColor" />
        <rect x="20" y="8" width="6" height="22" rx="1.5" fill="currentColor" opacity="0.85" />
        <rect x="29" y="14" width="5" height="16" rx="1.5" fill="currentColor" opacity="0.6" />
      </svg>
    ),
  },
  {
    id: "business-estates",
    name: "BUSINESS",
    subtitle: "ESTATES",
    icon: ({ className }) => (
      <svg viewBox="0 0 38 32" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 14L12 6L20 14L12 22L4 14Z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M14 6L22 -2L30 6L22 14L14 6Z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" opacity="0.85" />
        <path d="M24 14L32 6L40 14L32 22L24 14Z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" opacity="0.65" />
      </svg>
    ),
  },
  {
    id: "apex-health",
    name: "APEX",
    subtitle: "HEALTHCARE",
    icon: ({ className }) => (
      <svg viewBox="0 0 34 32" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M17 2L31 8V18C31 25.5 24.5 30 17 31C9.5 30 3 25.5 3 18V8L17 2Z" stroke="currentColor" strokeWidth="2" />
        <path d="M17 10V22M11 16H23" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "lumina-spa",
    name: "LUMINA",
    subtitle: "SALON & SPA",
    icon: ({ className }) => (
      <svg viewBox="0 0 34 32" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M17 2C17 2 21 10 27 12C21 14 17 22 17 22C17 22 13 14 7 12C13 10 17 2 17 2Z" fill="currentColor" opacity="0.9" />
        <circle cx="28" cy="24" r="2.5" fill="currentColor" opacity="0.65" />
        <circle cx="6" cy="24" r="2.5" fill="currentColor" opacity="0.65" />
      </svg>
    ),
  },
  {
    id: "aura-dining",
    name: "AURA",
    subtitle: "HOSPITALITY",
    icon: ({ className }) => (
      <svg viewBox="0 0 34 32" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="17" cy="16" r="14" stroke="currentColor" strokeWidth="1.8" strokeDasharray="2 2" />
        <path d="M13 8V24M11 8H15M21 8C21 12 18 13 18 16V24M23 8V14C23 15 21 16 18 16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    ),
  },
];

const CLIENT_LOGOS_ROW_2: ClientLogo[] = [
  {
    id: "global-homes",
    name: "GLOBAL",
    subtitle: "HOMES",
    icon: ({ className }) => (
      <svg viewBox="0 0 36 32" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="18" cy="16" r="10" stroke="currentColor" strokeWidth="2" />
        <ellipse cx="18" cy="16" rx="15" ry="5" stroke="currentColor" strokeWidth="1.6" transform="rotate(-25 18 16)" />
        <circle cx="27" cy="12" r="2" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: "luxury-homes",
    name: "LUXURY",
    subtitle: "HOMES",
    icon: ({ className }) => (
      <svg viewBox="0 0 36 32" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="18" cy="16" r="14" stroke="currentColor" strokeWidth="1.8" />
        <path d="M18 4V16M18 16L10 8M18 16L26 8M18 16L10 24M18 16L26 24" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "duplex-estates",
    name: "Duplex",
    subtitle: "Estates",
    icon: ({ className }) => (
      <svg viewBox="0 0 34 32" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M17 2L2 9L17 16L32 9L17 2Z" fill="currentColor" opacity="0.9" />
        <path d="M2 14L17 21L32 14" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        <path d="M2 19L17 26L32 19" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: "green-house",
    name: "GREEN",
    subtitle: "HOUSE",
    icon: ({ className }) => (
      <svg viewBox="0 0 34 32" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 14L17 3L30 14V29H4V14Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        <path d="M17 13C13 15 12 20 17 24C22 20 21 15 17 13Z" fill="currentColor" opacity="0.85" />
        <path d="M17 15V24" stroke="white" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "nova-retail",
    name: "NOVA",
    subtitle: "COMMERCE",
    icon: ({ className }) => (
      <svg viewBox="0 0 34 32" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="5" y="10" width="24" height="19" rx="3" stroke="currentColor" strokeWidth="2" />
        <path d="M11 13V8C11 4.7 13.7 2 17 2C20.3 2 23 4.7 23 8V13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <circle cx="17" cy="19" r="2.5" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: "zenith-labs",
    name: "ZENITH",
    subtitle: "TECHNOLOGIES",
    icon: ({ className }) => (
      <svg viewBox="0 0 36 32" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M18 2L32 10V22L18 30L4 22V10L18 2Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        <path d="M18 10L25 14V20L18 24L11 20V14L18 10Z" fill="currentColor" opacity="0.75" />
      </svg>
    ),
  },
];

const LogoCard = ({ client }: { client: ClientLogo }) => {
  const Icon = client.icon;
  return (
    <div
      className="group flex h-[74px] min-w-[210px] sm:min-w-[230px] items-center gap-3.5 rounded-xl border border-ui-200/80 bg-white px-5 shadow-[0_2px_10px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-[0_8px_20px_rgba(37,99,235,0.12)] cursor-default select-none"
    >
      <div className="flex size-9 shrink-0 items-center justify-center text-ui-700 transition-colors duration-300 group-hover:text-brand-600">
        <Icon className="size-full" />
      </div>
      <div className="flex flex-col leading-none">
        <span className="font-hero tracking-[-0.01em] text-[15px] font-bold text-ui-900 transition-colors duration-300 group-hover:text-brand-600">
          {client.name}
        </span>
        {client.subtitle && (
          <span className="mt-1 tabular-nums text-[10px] font-medium uppercase tracking-[0.08em] text-ui-400 transition-colors duration-300 group-hover:text-ui-600">
            {client.subtitle}
          </span>
        )}
      </div>
    </div>
  );
};

export default function OurClients() {
  const t = useTranslations("clients");

  // Duplicate for seamless 50% infinite marquee loop
  const row1 = [...CLIENT_LOGOS_ROW_1, ...CLIENT_LOGOS_ROW_1];
  const row2 = [...CLIENT_LOGOS_ROW_2, ...CLIENT_LOGOS_ROW_2];

  return (
    <section
      id="clients"
      aria-label={t("title")}
      className="relative isolate overflow-hidden border-t border-ui-100 bg-gradient-to-b from-white via-ui-50/40 to-white px-4 py-16 font-hero md:px-7 md:py-24"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="grid items-center gap-10 lg:grid-cols-[380px_1fr] xl:grid-cols-[420px_1fr] lg:gap-14">
          {/* Left: Section Header */}
          <div className="flex flex-col items-start">
            <span
              aria-hidden="true"
              className="mb-4 block h-1 w-10 rounded-full bg-brand-blue"
            />
            <h2 className="text-balance text-[clamp(2.1rem,3.8vw,3.6rem)] font-light leading-[1.05] tracking-[-0.035em] text-ink">
              {t("title")}
            </h2>
            <p className="mt-4 max-w-[28rem] text-[clamp(0.95rem,1.15vw,1.1rem)] font-light leading-relaxed text-ui-600">
              {t("subtitle")}
            </p>
          </div>

          {/* Right: Dual-Direction Infinite Logo Marquee */}
          <div className="pause-marquee relative min-w-0 overflow-hidden py-2">
            {/* Soft gradient edge fade masks */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white via-white/80 to-transparent sm:w-24 md:w-32"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white via-white/80 to-transparent sm:w-24 md:w-32"
            />

            {/* Marquee Tracks */}
            <div className="flex flex-col gap-4">
              {/* Row 1: Leftward Marquee */}
              <div
                className="animate-marquee-left flex gap-4"
                style={{ "--marquee-speed": "36s" } as React.CSSProperties}
              >
                {row1.map((client, index) => (
                  <LogoCard key={`r1-${client.id}-${index}`} client={client} />
                ))}
              </div>

              {/* Row 2: Rightward Marquee */}
              <div
                className="animate-marquee-right flex gap-4"
                style={{ "--marquee-speed": "38s" } as React.CSSProperties}
              >
                {row2.map((client, index) => (
                  <LogoCard key={`r2-${client.id}-${index}`} client={client} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
