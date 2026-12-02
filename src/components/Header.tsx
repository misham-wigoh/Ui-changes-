"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  Search,
  Star,
  Share2,
  Mail,
  Users,
  Globe,
  Bot,
  Palette,
  Sparkles,
  Building2,
  Scissors,
  Utensils,
  Stethoscope,
  ShoppingBag,
  Calendar,
  PhoneCall,
  LogIn,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { palette, tone, type ToneName } from "@/lib/palette";
import { ballBackground } from "./spotlight/shared";
import { useTranslations } from "next-intl";
import HipaaConsentModal from "./HipaaConsentModal";

type ActiveMenu = "products" | "services" | "industries" | null;

type MenuId = Exclude<ActiveMenu, null>;

/** Width of each dropdown panel; it is clamped to the screen and centred under its trigger. */
const PANEL_WIDTH: Record<MenuId, number> = { products: 920, services: 780, industries: 920 };

type MenuItem = { name: string; href: string; description: string; icon: LucideIcon; tone: ToneName };

/** One destination in a dropdown: a tinted icon tile, its name and a one-line description. */
const MenuLink = ({ item, onNavigate }: { item: MenuItem; onNavigate: () => void }) => {
  const Icon = item.icon;
  const c = tone(item.tone);
  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      className="group flex w-full items-start gap-3.5 rounded-2xl p-3.5 outline-none transition-colors duration-200 hover:bg-mist/80 focus-visible:bg-mist/80 focus-visible:ring-2 focus-visible:ring-ink/25"
    >
      <span
        className="flex size-11 shrink-0 items-center justify-center rounded-xl shadow-[0_10px_16px_-10px_rgba(7,20,46,0.45),inset_0_-8px_12px_-8px_rgba(7,20,46,0.25)] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-105"
        style={{ background: `linear-gradient(145deg, ${c.stage[0]}, ${c.stage[1]})`, color: c.accent }}
      >
        <Icon className="size-5" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-1.5 text-[15px] font-medium leading-snug text-ink">
          {item.name}
          <ArrowRight
            className="size-3.5 -translate-x-1 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
            style={{ color: c.accent }}
          />
        </span>
        <span className="mt-1 line-clamp-2 block text-[13px] font-light leading-snug text-ink/65">
          {item.description}
        </span>
      </span>
    </Link>
  );
};

const Header = () => {
  const pathname = usePathname();
  const isHome = pathname === "/" || /^\/[a-z]{2}$/.test(pathname);
  // Locale prefixes are never shown on this site, but strip one if a link ever carries it.
  const routePath = pathname.replace(/^\/(en|hi|ta|te|de)(?=\/|$)/, "") || "/";
  const blogActive = routePath === "/blog" || routePath.startsWith("/blog/");
  const caseStudiesActive = routePath === "/case-studies" || routePath.startsWith("/case-studies/");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<ActiveMenu>(null);
  const [isHipaaModalOpen, setIsHipaaModalOpen] = useState(false);

  // Mobile accordion states
  const [isMobileProductsOpen, setIsMobileProductsOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);
  const [isMobileIndustriesOpen, setIsMobileIndustriesOpen] = useState(false);

  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const t = useTranslations("nav");
  const tc = useTranslations("common");
  // Where the dropdown sits: centred under the trigger that opened it, kept inside the screen.
  const [panel, setPanel] = useState({ left: 16, width: 780 });

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleMenuEnter = (menu: ActiveMenu, trigger?: HTMLElement) => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    if (menu && trigger) {
      const r = trigger.getBoundingClientRect();
      const width = Math.min(PANEL_WIDTH[menu], window.innerWidth - 32);
      const left = Math.min(Math.max(r.left + r.width / 2 - width / 2, 16), window.innerWidth - width - 16);
      setPanel({ left, width });
    }
    setActiveMenu(menu);
  };

  const handleMenuLeave = () => {
    hoverTimeoutRef.current = setTimeout(() => {
      setActiveMenu(null);
    }, 200);
  };

  useEffect(() => {
    return () => {
      if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    };
  }, []);

  // Escape closes an open dropdown; resizing closes it too, since its position was measured.
  // Also lock background wheel/touch scroll while hovering the open mega menu without hiding the scrollbar (zero layout shift).
  useEffect(() => {
    if (!activeMenu) return;
    const close = () => setActiveMenu(null);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    const preventBackgroundScroll = (e: WheelEvent | TouchEvent) => {
      e.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", close);
    window.addEventListener("wheel", preventBackgroundScroll, { passive: false });
    window.addEventListener("touchmove", preventBackgroundScroll, { passive: false });
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", close);
      window.removeEventListener("wheel", preventBackgroundScroll);
      window.removeEventListener("touchmove", preventBackgroundScroll);
    };
  }, [activeMenu]);

  const handleLoginClick = () => {
    const stored = localStorage.getItem("hipaa-accepted");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (parsed.accepted) {
          window.open("https://dashboard.aimarketingtechnology.com", "_blank");
          return;
        }
      } catch {
        // Invalid stored data, show modal
      }
    }
    setIsHipaaModalOpen(true);
  };

  const handleHipaaAccept = () => {
    setIsHipaaModalOpen(false);
    window.open("https://dashboard.aimarketingtechnology.com", "_blank");
  };

  const handleHipaaCancel = () => {
    setIsHipaaModalOpen(false);
  };

  // Products Data
  const products: MenuItem[] = [
    {
      name: t("dropdown.localSeo.name"),
      href: "/products/listings",
      description: t("dropdown.localSeo.desc"),
      icon: Search,
      tone: "blue",
    },
    {
      name: t("dropdown.reviews.name"),
      href: "/products/reviews",
      description: t("dropdown.reviews.desc"),
      icon: Star,
      tone: "amber",
    },
    {
      name: t("dropdown.convos.name"),
      href: "/products/conversations",
      description: t("dropdown.convos.desc"),
      icon: Bot,
      tone: "sky",
    },
    {
      name: t("dropdown.social.name"),
      href: "/products/social",
      description: t("dropdown.social.desc"),
      icon: Share2,
      tone: "violet",
    },
    {
      name: t("dropdown.emails.name"),
      href: "/products/emails",
      description: t("dropdown.emails.desc"),
      icon: Mail,
      tone: "rose",
    },
    {
      name: t("dropdown.crm.name"),
      href: "/products/crm",
      description: t("dropdown.crm.desc"),
      icon: Users,
      tone: "teal",
    },
  ];

  // Services Data
  const services: MenuItem[] = [
    {
      name: t("servicesDropdown.website.name"),
      href: "/services/website",
      description: t("servicesDropdown.website.desc"),
      icon: Globe,
      tone: "sky",
    },
    {
      name: t("servicesDropdown.ai.name"),
      href: "/services/ai-automation",
      description: t("servicesDropdown.ai.desc"),
      icon: Sparkles,
      tone: "violet",
    },
    {
      name: t("servicesDropdown.design.name"),
      href: "/services/creative-design",
      description: t("servicesDropdown.design.desc"),
      icon: Palette,
      tone: "rose",
    },
  ];

  // Industries Data
  const industries: MenuItem[] = [
    {
      name: "Restaurants & Food",
      href: "/industries/restaurants",
      description: "AI-powered ordering, review management & local search ranking",
      icon: Utensils,
      tone: "amber",
    },
    {
      name: "Salons & Spas",
      href: "/industries/salon-spas",
      description: "Seamless client appointment booking and customer re-engagement",
      icon: Scissors,
      tone: "rose",
    },
    {
      name: "Healthcare & Clinics",
      href: "/healthcare",
      description: "HIPAA-conscious patient communication and reputation management",
      icon: Stethoscope,
      tone: "teal",
    },
    {
      name: "Real Estate",
      href: "/industries/real-estate",
      description: "Automated buyer lead qualification and listing marketing",
      icon: Building2,
      tone: "blue",
    },
    {
      name: "Retail & E-commerce",
      href: "/industries/retail-ecommerce",
      description: "Omnichannel customer support, review collection and CRM",
      icon: ShoppingBag,
      tone: "violet",
    },
    {
      name: "Event Management",
      href: "/industries/event-management",
      description: "Promotional campaigns, attendee notifications and social outreach",
      icon: Calendar,
      tone: "sky",
    },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 w-full z-50 font-hero transition-all duration-300",
        isScrolled || activeMenu !== null
          ? "bg-white/85 backdrop-blur-xl shadow-[0_8px_30px_rgba(7,20,46,0.08)] border-b border-ui-200/70"
          : isHome
            ? "bg-sky-top/20 backdrop-blur-md border-b border-white/25"
            : "bg-white/80 backdrop-blur-md border-b border-ui-200/50"
      )}
      onMouseLeave={handleMenuLeave}
    >
      {/* Top Bar Container */}
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 group transition-transform duration-200 hover:scale-[1.02]"
            onClick={() => setActiveMenu(null)}
          >
            <video
              src="/videos/aimt-logo.webm"
              autoPlay
              loop
              muted
              playsInline
              aria-label="Ai Marketing Technology Logo"
              className="h-16 md:h-20 w-auto object-contain cursor-pointer"
            />
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
            {/* Dropdown triggers */}
            {(["products", "services", "industries"] as const).map((id) => (
              <div key={id} className="relative" onMouseEnter={(e) => handleMenuEnter(id, e.currentTarget)}>
                {id === "services" || id === "products" ? (
                  <Link
                    href={id === "products" ? "/products" : "/services"}
                    aria-expanded={activeMenu === id}
                    aria-haspopup="true"
                    aria-controls="mega-menu"
                    onClick={() => setActiveMenu(null)}
                    className={cn(
                      "px-3.5 py-2 rounded-lg font-medium text-[15px] transition-colors duration-200 flex items-center gap-1.5 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ink/30",
                      activeMenu === id
                        ? "text-brand-600 bg-white/70 shadow-2xs"
                        : isScrolled || activeMenu !== null
                          ? "text-ink hover:text-brand-600 hover:bg-ui-100/70"
                          : "text-ink hover:text-brand-700 hover:bg-white/40"
                    )}
                  >
                    <span>{t(id)}</span>
                    <ChevronDown
                      className={cn(
                        "w-4 h-4 transition-transform duration-200",
                        activeMenu === id ? "rotate-180 text-brand-600" : "text-ui-400"
                      )}
                    />
                  </Link>
                ) : (
                  <button
                    type="button"
                    aria-expanded={activeMenu === id}
                    aria-haspopup="true"
                    aria-controls="mega-menu"
                    className={cn(
                      "px-3.5 py-2 rounded-lg font-medium text-[15px] transition-colors duration-200 flex items-center gap-1.5 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ink/30",
                      activeMenu === id
                        ? "text-brand-600 bg-white/70 shadow-2xs"
                        : isScrolled || activeMenu !== null
                          ? "text-ink hover:text-brand-600 hover:bg-ui-100/70"
                          : "text-ink hover:text-brand-700 hover:bg-white/40"
                    )}
                    onClick={(e) =>
                      activeMenu === id ? setActiveMenu(null) : handleMenuEnter(id, e.currentTarget.parentElement ?? e.currentTarget)
                    }
                  >
                    <span>{t(id)}</span>
                    <ChevronDown
                      className={cn(
                        "w-4 h-4 transition-transform duration-200",
                        activeMenu === id ? "rotate-180 text-brand-600" : "text-ui-400"
                      )}
                    />
                  </button>
                )}
              </div>
            ))}

            {/* Direct Links */}
            <Link
              href="/pricing"
              className={cn(
                "px-3.5 py-2 rounded-lg font-medium text-[15px] transition-colors duration-200",
                isScrolled || activeMenu !== null
                  ? "text-ink hover:text-brand-600 hover:bg-ui-100/70"
                  : "text-ink hover:text-brand-700 hover:bg-white/40"
              )}
              onClick={() => setActiveMenu(null)}
            >
              {t("pricing")}
            </Link>

            <Link
              href="/case-studies"
              aria-current={caseStudiesActive ? "page" : undefined}
              className={cn(
                "px-3.5 py-2 rounded-lg font-medium text-[15px] transition-colors duration-200",
                caseStudiesActive
                  ? "text-brand-600 bg-white/70 shadow-2xs"
                  : isScrolled || activeMenu !== null
                    ? "text-ink hover:text-brand-600 hover:bg-ui-100/70"
                    : "text-ink hover:text-brand-700 hover:bg-white/40"
              )}
              onClick={() => setActiveMenu(null)}
            >
              {t("caseStudies")}
            </Link>

            <Link
              href="/blog"
              aria-current={blogActive ? "page" : undefined}
              className={cn(
                "px-3.5 py-2 rounded-lg font-medium text-[15px] transition-colors duration-200",
                blogActive
                  ? "text-brand-600 bg-white/70 shadow-2xs"
                  : isScrolled || activeMenu !== null
                    ? "text-ink hover:text-brand-600 hover:bg-ui-100/70"
                    : "text-ink hover:text-brand-700 hover:bg-white/40"
              )}
              onClick={() => setActiveMenu(null)}
            >
              Blog
            </Link>

            <Link
              href="/contact"
              className={cn(
                "px-3.5 py-2 rounded-lg font-medium text-[15px] transition-colors duration-200",
                isScrolled || activeMenu !== null
                  ? "text-ink hover:text-brand-600 hover:bg-ui-100/70"
                  : "text-ink hover:text-brand-700 hover:bg-white/40"
              )}
              onClick={() => setActiveMenu(null)}
            >
              {t("contact")}
            </Link>

            <a
              href="https://docs.businessapp.io"
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "px-3.5 py-2 rounded-lg font-medium text-[15px] transition-colors duration-200",
                isScrolled || activeMenu !== null
                  ? "text-ink hover:text-brand-600 hover:bg-ui-100/70"
                  : "text-ink hover:text-brand-700 hover:bg-white/40"
              )}
              onClick={() => setActiveMenu(null)}
            >
              {t("help")}
            </a>
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <div
              className={cn(
                "hidden xl:flex h-10 px-3 rounded-[8px] border items-center justify-center shadow-xs transition-colors duration-200 select-none pointer-events-none",
                isScrolled || activeMenu !== null
                  ? "border-ui-300 bg-white"
                  : "border-white/70 bg-white/85 backdrop-blur-sm"
              )}
            >
              <Image
                src="/dpiit-startup-india.png"
                alt="DPIIT #startupindia"
                width={351}
                height={134}
                className="h-7 w-auto object-contain"
              />
            </div>

            <button
              onClick={handleLoginClick}
              className={cn(
                "h-10 px-5 rounded-[8px] border font-medium text-[14px] transition-all duration-200 flex items-center gap-2 cursor-pointer shadow-xs",
                isScrolled || activeMenu !== null
                  ? "border-ui-300 hover:border-brand-600 bg-white text-ink hover:text-brand-600"
                  : "border-white/70 hover:border-white bg-white/75 hover:bg-white text-ink backdrop-blur-sm"
              )}
            >
              <LogIn className="w-4 h-4 text-ui-400 group-hover:text-brand-600" />
              <span>{t("login")}</span>
            </button>

            <a
              href="tel:+919677331991"
              className="inline-flex h-10 items-center gap-2 rounded-[10px] bg-ink px-5 text-[14px] font-medium text-white shadow-[0_16px_40px_rgba(7,20,46,0.12)] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              <PhoneCall className="w-4 h-4" />
              <span>{t("callUs")}</span>
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            className="lg:hidden p-2 text-ui-700 hover:text-brand-600 rounded-lg hover:bg-ui-100 transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? t("aria.closeMenu") : t("aria.openMenu")}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* DROPDOWN PANEL: a floating card under the trigger, not a full-width bar */}
      <AnimatePresence>
        {activeMenu !== null && (
          <motion.div
            key="mega-menu"
            id="mega-menu"
            role="region"
            aria-label={t(activeMenu)}
            initial={{ opacity: 0, y: -8, scale: 0.985, left: panel.left, width: panel.width }}
            animate={{ opacity: 1, y: 0, scale: 1, left: panel.left, width: panel.width }}
            exit={{ opacity: 0, y: -6, scale: 0.985 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="absolute top-full mt-2 origin-top overflow-hidden rounded-[22px] bg-white shadow-[0_44px_80px_-32px_rgba(7,20,46,0.5),0_14px_28px_-14px_rgba(7,20,46,0.2)] ring-1 ring-ink/10"
            onMouseEnter={() => handleMenuEnter(activeMenu)}
            onMouseLeave={handleMenuLeave}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={activeMenu}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="grid grid-cols-[minmax(0,1fr)_17.5rem] gap-3 p-3"
              >
                {/* The destinations */}
                <ul
                  className={cn(
                    "grid auto-rows-fr gap-1",
                    activeMenu === "services" ? "grid-cols-1" : "grid-cols-2"
                  )}
                >
                  {(activeMenu === "products" ? products : activeMenu === "services" ? services : industries).map(
                    (item) => (
                      <li key={item.href} className="flex">
                        <MenuLink item={item} onNavigate={() => setActiveMenu(null)} />
                      </li>
                    )
                  )}
                </ul>

                {/* The feature card */}
                {activeMenu === "products" && (
                  <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-[#EFF6FF] via-white to-[#ECFEFF] p-5 text-ink ring-1 ring-brand-100/90">
                    <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-10 size-40 rounded-full bg-sky-top/35 blur-2xl" />
                    <div className="relative">
                      <div className="flex items-center justify-between gap-2">
                        <span className="flex size-9 items-center justify-center rounded-xl bg-brand-600 text-white shadow-sm">
                          <Sparkles className="size-4" />
                        </span>
                        <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-brand-600 ring-1 ring-brand-100">
                          Free CRM Included
                        </span>
                      </div>
                      <h4 className="mt-4 text-xl font-semibold leading-snug tracking-[-0.02em] text-ink">
                        Unified Growth Platform
                      </h4>
                      <p className="mt-2 text-[13px] leading-relaxed text-ui-600">
                        Connect reviews, local SEO, social scheduling, and conversations in one intelligent workspace.
                      </p>
                    </div>
                    <div className="relative mt-6 space-y-2.5">
                      <a
                        href="tel:+919677331991"
                        onClick={() => setActiveMenu(null)}
                        className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-[10px] bg-ink px-4 text-sm font-medium text-white shadow-[0_12px_28px_-10px_rgba(7,20,46,0.35)] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                      >
                        Claim Your Free CRM
                        <ArrowRight className="size-4" />
                      </a>
                      <Link
                        href="/products"
                        onClick={() => setActiveMenu(null)}
                        className="inline-flex w-full items-center justify-center gap-1.5 text-[13px] font-medium text-ui-600 transition-colors hover:text-brand-600"
                      >
                        {tc("viewAll")}
                        <ArrowRight className="size-3.5" />
                      </Link>
                    </div>
                  </div>
                )}

                {activeMenu === "services" && (
                  <div className="flex flex-col justify-between rounded-2xl bg-mist p-5">
                    <div>
                      <h4 className="text-xl font-medium leading-snug text-ink">Need Custom Engineering?</h4>
                      <p className="mt-2 text-[13px] font-light leading-relaxed text-ink/70">
                        Our engineering team designs custom automation pipelines, web architectures, and brand systems for fast-growing companies.
                      </p>
                    </div>
                    <div className="mt-6 flex flex-col gap-3">
                      <Link
                        href="/contact"
                        onClick={() => setActiveMenu(null)}
                        className="inline-flex h-11 items-center justify-center gap-2 rounded-[4px] bg-ink px-4 text-sm font-medium text-white transition-colors duration-200 hover:bg-ink-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                      >
                        Book a Free Consultation
                        <ArrowRight className="size-4" />
                      </Link>
                      <Link
                        href="/services"
                        onClick={() => setActiveMenu(null)}
                        className="inline-flex items-center justify-center gap-1.5 text-[13px] font-medium text-ink/75 transition-colors hover:text-ink"
                      >
                        {tc("viewAll")}
                        <ArrowRight className="size-3.5" />
                      </Link>
                    </div>
                  </div>
                )}

                {activeMenu === "industries" && (
                  <div className="relative flex min-h-[19rem] flex-col justify-end overflow-hidden rounded-2xl bg-ink p-5 text-white">
                    <Image
                      src="/images/industry_section/healthcare.jpg"
                      alt=""
                      fill
                      sizes="280px"
                      className="object-cover"
                      style={{ objectPosition: "50% 35%" }}
                    />
                    <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/10" />
                    <div className="relative">
                      <h4 className="text-xl font-medium leading-snug">Turnkey Industry Solutions</h4>
                      <p className="mt-2 text-[13px] font-light leading-relaxed text-white/75">
                        Pre-configured AI workflows tailored for your sector: automated appointment reminders, review funnels, and online ordering.
                      </p>
                      <Link
                        href="/contact"
                        onClick={() => setActiveMenu(null)}
                        className="mt-5 inline-flex h-11 w-full items-center justify-center gap-2 rounded-[4px] bg-aqua px-4 text-sm font-medium text-ink-deep transition-colors duration-200 hover:bg-aqua-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                      >
                        Find Your Industry Solution
                        <ArrowRight className="size-4" />
                      </Link>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MOBILE DRAWER */}
      <motion.div
        className="lg:hidden overflow-hidden bg-white border-b border-ui-200"
        initial={false}
        animate={{
          height: isMobileMenuOpen ? "calc(100dvh - 5rem)" : 0,
          opacity: isMobileMenuOpen ? 1 : 0,
        }}
        transition={{ duration: 0.28, ease: "easeInOut" }}
      >
        <div className="h-full overflow-y-auto px-4 py-6 space-y-5">
          {/* Products Accordion */}
          <div className="border-b border-ui-100 pb-3">
            <button
              onClick={() => setIsMobileProductsOpen(!isMobileProductsOpen)}
              className="w-full flex items-center justify-between py-2 text-ink font-semibold text-base"
            >
              <span>{t("products")}</span>
              <ChevronDown
                className={cn(
                  "w-4 h-4 transition-transform duration-200",
                  isMobileProductsOpen ? "rotate-180 text-brand-600" : "text-ui-400"
                )}
              />
            </button>
            <AnimatePresence>
              {isMobileProductsOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="pl-2 pt-2 space-y-2 overflow-hidden"
                >
                  {products.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block p-2 rounded-lg text-sm text-ui-700 hover:text-brand-600 hover:bg-ui-50"
                    >
                      <div className="font-medium text-ui-900">{item.name}</div>
                      <div className="text-xs text-ui-500">{item.description}</div>
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Services Accordion */}
          <div className="border-b border-ui-100 pb-3">
            <button
              onClick={() => setIsMobileServicesOpen(!isMobileServicesOpen)}
              className="w-full flex items-center justify-between py-2 text-ink font-semibold text-base"
            >
              <span>{t("services")}</span>
              <ChevronDown
                className={cn(
                  "w-4 h-4 transition-transform duration-200",
                  isMobileServicesOpen ? "rotate-180 text-brand-600" : "text-ui-400"
                )}
              />
            </button>
            <AnimatePresence>
              {isMobileServicesOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="pl-2 pt-2 space-y-2 overflow-hidden"
                >
                  <Link
                    href="/services"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block p-2 rounded-lg text-sm text-brand-600 font-semibold hover:bg-ui-50"
                  >
                    {tc("viewAll")}
                  </Link>
                  {services.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block p-2 rounded-lg text-sm text-ui-700 hover:text-brand-600 hover:bg-ui-50"
                    >
                      <div className="font-medium text-ui-900">{item.name}</div>
                      <div className="text-xs text-ui-500">{item.description}</div>
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Industries Accordion */}
          <div className="border-b border-ui-100 pb-3">
            <button
              onClick={() => setIsMobileIndustriesOpen(!isMobileIndustriesOpen)}
              className="w-full flex items-center justify-between py-2 text-ink font-semibold text-base"
            >
              <span>{t("industries")}</span>
              <ChevronDown
                className={cn(
                  "w-4 h-4 transition-transform duration-200",
                  isMobileIndustriesOpen ? "rotate-180 text-brand-600" : "text-ui-400"
                )}
              />
            </button>
            <AnimatePresence>
              {isMobileIndustriesOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="pl-2 pt-2 space-y-2 overflow-hidden"
                >
                  {industries.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block p-2 rounded-lg text-sm text-ui-700 hover:text-brand-600 hover:bg-ui-50"
                    >
                      <div className="font-medium text-ui-900">{item.name}</div>
                      <div className="text-xs text-ui-500">{item.description}</div>
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Direct Mobile Links */}
          <div className="space-y-1">
            <Link
              href="/pricing"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block py-2 text-ink font-medium text-base hover:text-brand-600"
            >
              {t("pricing")}
            </Link>

            <Link
              href="/case-studies"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block py-2 text-ink font-medium text-base hover:text-brand-600"
            >
              {t("caseStudies")}
            </Link>

            <Link
              href="/blog"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block py-2 text-ink font-medium text-base hover:text-brand-600"
            >
              Blog
            </Link>

            <Link
              href="/contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block py-2 text-ink font-medium text-base hover:text-brand-600"
            >
              {t("contact")}
            </Link>

            <a
              href="https://docs.businessapp.io"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block py-2 text-ink font-medium text-base hover:text-brand-600"
            >
              {t("help")}
            </a>
          </div>

          {/* Mobile Actions */}
          <div className="pt-4 space-y-3">
            <a
              href="tel:+919677331991"
              className="flex h-11 w-full items-center justify-center gap-2 rounded-[10px] bg-ink text-sm font-medium text-white shadow-[0_16px_40px_rgba(7,20,46,0.12)] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <PhoneCall className="w-4 h-4" />
              <span>{t("callUs")}</span>
            </a>

            <Image
              src="/dpiit-startup-india.png"
              alt="DPIIT #startupindia"
              width={351}
              height={134}
              className="mx-auto h-12 w-auto object-contain"
            />

            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                handleLoginClick();
              }}
              className="w-full h-11 flex items-center justify-center gap-2 rounded-[6px] border border-brand-600 text-brand-600 font-medium text-sm hover:bg-brand-50"
            >
              <LogIn className="w-4 h-4" />
              <span>{t("login")}</span>
            </button>
          </div>
        </div>
      </motion.div>

      {/* HIPAA Consent Modal */}
      <HipaaConsentModal
        isOpen={isHipaaModalOpen}
        onAccept={handleHipaaAccept}
        onCancel={handleHipaaCancel}
      />
    </header>
  );
};

export default Header;
