"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUp,
  ArrowUpRight,
  BookOpen,
  LayoutDashboard,
  Mail,
  MapPin,
  Phone,
  Shield,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { tone, type ToneName } from "@/lib/palette";

const EASE = [0.16, 1, 0.3, 1] as const;

/** Text link used in the footer's link columns: quiet at rest, an aqua underline on hover. */
const LINK =
  "inline-block rounded-sm text-[15px] text-ink/70 underline decoration-transparent decoration-2 underline-offset-[6px] outline-none transition-colors duration-200 hover:text-ink hover:decoration-aqua focus-visible:text-ink focus-visible:decoration-aqua focus-visible:ring-2 focus-visible:ring-ink/25";

/** A small tinted tile holding an icon, in one of the site's product tones. */
const IconTile = ({ icon: Icon, tone: name, className }: { icon: LucideIcon; tone: ToneName; className?: string }) => {
  const c = tone(name);
  return (
    <span
      aria-hidden="true"
      className={`flex size-10 shrink-0 items-center justify-center rounded-xl shadow-[0_8px_14px_-10px_rgba(7,20,46,0.5)] ${className ?? ""}`}
      style={{ background: `linear-gradient(145deg, ${c.stage[0]}, ${c.stage[1]})`, color: c.accent }}
    >
      <Icon className="size-[18px]" />
    </span>
  );
};

const Footer = () => {
  const t = useTranslations("footer");
  // The button only appears once the visitor has scrolled a screen or so; at the top it does nothing.
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const contact: { icon: LucideIcon; label: string; href?: string }[] = [
    { icon: Mail, label: "contact@wigoh.ai", href: "mailto:contact@wigoh.ai" },
    { icon: Phone, label: "044 461 87281 (Landline)", href: "tel:04446187281" },
    { icon: Phone, label: "9677331991 (Mobile)", href: "tel:9677331991" },
    {
      icon: MapPin,
      label: "2/6, Rajagopal Street, Kadaperi, Tambaram West, 600045",
      href: "https://www.google.com/maps/dir//AI+Marketing+Technology,+2%2F6,+Rajagopal+St,+Kadaperi,+West+Tambaram,+Tambaram,+Tamil+Nadu+600045/@12.9288755,80.131692,15z/data=!4m8!4m7!1m0!1m5!1m1!1s0x3a525f21109afafb:0x4c2340eb66c58c22!2m2!1d80.1242909!2d12.9340955?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D",
    },
  ];

  const quickLinks = [
    { href: "/products", label: t("quickLinks.products") },
    { href: "/services", label: t("quickLinks.services") },
    { href: "/pricing", label: t("quickLinks.pricing") },
    { href: "/contact#contact-form", label: t("company.contact") },
    { href: "/hipaa-notice", label: t("quickLinks.hipaaNotice") },
  ];

  // Each solution carries the colour its product has everywhere else on the site.
  const solutions: { href: string; label: string; tone: ToneName }[] = [
    { href: "/products/conversations", label: t("solutions.aiConversations"), tone: "sky" },
    { href: "/products/crm", label: t("solutions.smartCrm"), tone: "teal" },
    { href: "/products/listings", label: t("solutions.localSeo"), tone: "blue" },
    { href: "/products/reviews", label: t("solutions.reputationManagement"), tone: "amber" },
    { href: "/products/social", label: t("solutions.socialMarketing"), tone: "violet" },
  ];

  const legal = [
    { href: "/privacy-policy", label: t("legal.privacy") },
    { href: "/terms-of-service", label: t("legal.terms") },
    { href: "/eula", label: t("legal.eula") },
    { href: "/data-deletion", label: t("legal.dataDeletion") },
    { href: "/hipaa-notice", label: t("legal.hipaa") },
  ];

  return (
    <footer className="border-t border-ink/10 bg-white font-hero text-ink">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.8, ease: EASE }}
        className="relative"
      >
        {/* Same width and side padding as the header, so the logo and the edges line up. Extra room at the bottom on phones, so the fixed WhatsApp and chat buttons never cover the last lines */}
        <div className="relative mx-auto w-full max-w-[1440px] px-4 pb-16 pt-10 sm:px-6 md:pb-10 md:pt-12 lg:px-8">
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_0.9fr_1fr_1.35fr] lg:gap-10">
            {/* Brand and contact */}
            <div className="md:col-span-2 lg:col-span-1">
              <video
                src="/videos/aimt-logo.webm"
                autoPlay
                loop
                muted
                playsInline
                aria-label="Ai Marketing Technology Logo"
                className="h-16 w-auto object-contain"
              />
              <p className="mt-5 max-w-[26rem] text-[17px] font-light leading-relaxed text-ink/70">
                {t("description")}
              </p>

              <ul className="mt-7 space-y-3.5">
                {contact.map(({ icon: Icon, label, href }) => {
                  const body = (
                    <>
                      <span
                        aria-hidden="true"
                        className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-mist text-ink transition-colors duration-200 group-hover:bg-aqua/25"
                      >
                        <Icon className="size-4" />
                      </span>
                      <span className="pt-1.5 text-[15px] leading-snug text-ink/75 group-hover:text-ink">{label}</span>
                    </>
                  );
                  return (
                    <li key={label}>
                      {href ? (
                        <a
                          href={href}
                          target={href.startsWith("http") ? "_blank" : undefined}
                          rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="group flex items-start gap-3 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ink/25"
                        >
                          {body}
                        </a>
                      ) : (
                        <div className="group flex items-start gap-3">{body}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Quick links */}
            <nav aria-label={t("quickLinks.title")}>
              <h3 className="text-[17px] font-medium text-ink">{t("quickLinks.title")}</h3>
              <ul className="mt-5 space-y-3.5">
                {quickLinks.map((l) => (
                  <li key={l.href + l.label}>
                    <Link href={l.href} className={LINK}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Solutions */}
            <nav aria-label={t("solutions.title")}>
              <h3 className="text-[17px] font-medium text-ink">{t("solutions.title")}</h3>
              <ul className="mt-5 space-y-3.5">
                {solutions.map((l) => (
                  <li key={l.href} className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="size-2 shrink-0 rounded-full"
                      style={{ backgroundColor: tone(l.tone).accent }}
                    />
                    <Link href={l.href} className={LINK}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Existing customers */}
            <div className="flex flex-col gap-3 self-start rounded-3xl bg-mist p-5 md:col-span-2 lg:col-span-1">
              <a
                href="https://dashboard.aimarketingtechnology.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-12 items-center justify-between gap-3 rounded-[4px] bg-ink px-5 text-[15px] font-medium text-white outline-none transition-colors duration-200 hover:bg-ink-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                <span className="flex items-center gap-2.5">
                  <LayoutDashboard className="size-4 text-aqua" />
                  {t("clientDashboard")}
                </span>
                <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <a
                href="https://docs.businessapp.io"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-12 items-center justify-between gap-3 rounded-[4px] border border-ink/15 bg-white px-5 text-[15px] font-medium text-ink outline-none transition-colors duration-200 hover:border-ink/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                <span className="flex items-center gap-2.5">
                  <BookOpen className="size-4 text-ink/60" />
                  {t("helpDocs")}
                </span>
                <ArrowUpRight className="size-4 text-ink/50 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>

          {/* Legal */}
          <div className="mt-8 flex flex-col gap-4 border-t border-ink/10 pt-5 md:flex-row md:items-center md:justify-between">
            <p className="text-sm text-ink/65">
              © {new Date().getFullYear()} Ai Marketing Technology. {t("copyright")}
            </p>
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm md:pr-16">
              {legal.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="rounded-sm text-ink/65 underline decoration-transparent decoration-2 underline-offset-4 outline-none transition-colors duration-200 hover:text-ink hover:decoration-aqua focus-visible:text-ink focus-visible:ring-2 focus-visible:ring-ink/25"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-5 text-center text-xs leading-relaxed text-ink/65">
            <Shield className="mr-1.5 inline-block size-3.5 align-[-2px]" aria-hidden="true" />
            {t("hipaaNotice")}
          </p>
        </div>
      </motion.div>

      {/* Scroll to Top Button: hidden on phones, where it only crowds the chat and WhatsApp buttons */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            className="fixed bottom-8 left-8 z-50 hidden size-12 items-center justify-center rounded-full bg-ink text-white shadow-[0_16px_40px_rgba(7,20,46,0.22)] transition-shadow duration-300 hover:cursor-pointer hover:shadow-xl md:flex"
            onClick={scrollToTop}
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.9 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            aria-label="Scroll to top"
          >
            <ArrowUp size={20} />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
};

export default Footer;
