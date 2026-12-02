"use client";

import { useEffect, type ComponentType } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Clock, Mail, MapPin, Phone, Send, Smartphone } from "lucide-react";
import { useTranslations } from "next-intl";
import { useTilt } from "@/lib/useTilt";

const EASE = [0.16, 1, 0.3, 1] as const;
const CONSULTATION_URL = "https://bookmenow.info/book/cecilvictor/15-minutes";

/* ---------- Left: channels ---------- */

type Info = {
  id: string;
  icon: ComponentType<{ className?: string; strokeWidth?: number }>;
  title: string;
  content: string;
  href?: string;
  iconBg: string;
  wide?: boolean;
};

const InfoTile = ({ info, index }: { info: Info; index: number }) => {
  const { rotateX, rotateY, handlers } = useTilt(6);
  const Icon = info.icon;

  return (
    <motion.li
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.7, ease: EASE, delay: 0.1 + index * 0.07 }}
      className={info.wide ? "sm:col-span-2" : undefined}
      style={{ transformPerspective: 1000 }}
    >
      <motion.div
        {...handlers}
        style={{ rotateX, rotateY, transformPerspective: 1000 }}
        whileHover={{ y: -3 }}
        transition={{ type: "spring", stiffness: 260, damping: 24 }}
        className="group relative flex items-center gap-4 rounded-[20px] bg-ui-50 p-4 border border-ui-200/80 transition-all duration-300 hover:bg-brand-50/50 hover:border-brand-200 focus-within:ring-2 focus-within:ring-brand-600 shadow-xs"
      >
        <span
          className={`relative flex size-11 shrink-0 items-center justify-center rounded-[13px] text-white shadow-sm ${info.iconBg}`}
          aria-hidden="true"
        >
          <Icon className="size-5" strokeWidth={2.1} />
        </span>
        <span className="min-w-0">
          <span className="block text-[13px] font-normal text-ui-500">{info.title}</span>
          {info.href ? (
            <a
              href={info.href}
              className="block break-words text-[clamp(0.95rem,1.1vw,1.1rem)] font-medium text-ui-900 outline-none hover:text-brand-600 after:absolute after:inset-0 after:rounded-[20px] after:content-['']"
            >
              {info.content}
            </a>
          ) : (
            <span className="block text-[clamp(0.95rem,1.1vw,1.1rem)] font-medium leading-snug text-ui-900">
              {info.content}
            </span>
          )}
        </span>
      </motion.div>
    </motion.li>
  );
};

/* ---------- Right: the form ---------- */

const FormScene = () => {
  const t = useTranslations("contact");

  // The CRM form widget: mounts its own markup into the slot. Guarded so a re-run (Strict Mode,
  // remount) never injects the script twice, and cleaned up on unmount.
  useEffect(() => {
    const slot = document.getElementById("crm-main-contact-form");
    if (!slot || slot.querySelector("script[data-crm-form-widget]")) return;

    const script = document.createElement("script");
    script.async = true;
    script.src = "https://www.cdnstyles.com/static/custom_form_widget/v1/custom_form.widget.js";
    script.dataset.crmFormWidget = "";
    script.setAttribute(
      "data",
      "eyJiYWNrZ3JvdW5kQ29sb3IiOiIjZmZmZmZmIiwiYmFzZVVSTCI6Imh0dHBzOi8vZm9ybXMtcHJvZC5hcGlnYXRld2F5LmNvIiwiYm9yZGVyQ29sb3IiOiIjZTFlNWU5IiwiYm9yZGVyUmFkaXVzIjoiOHB4IiwiYm9yZGVyU3R5bGUiOiJzb2xpZCIsImJvcmRlcldpZHRoIjoiMXB4IiwiZm9ybUlkIjoiRm9ybUNvbmZpZ0lELThhZTE3ZGQzLWE0ZTktNGIwOC04ZmRkLWMwODczM2M3YzNlMSIsInBhZGRpbmciOiIyNHB4IiwicHJpbWFyeUNvbG9yIjoiIzAwN2JmZiIsInByaW1hcnlGb250Q29sb3IiOiIjMzMzMzMzIiwid2lkdGgiOiIxMDAlIn0="
    );
    slot.appendChild(script);

    return () => slot.replaceChildren();
  }, []);

  return (
    <div className="relative">
      <div className="relative z-10 rounded-[28px] border border-brand-100 bg-white p-3 shadow-[0_20px_50px_-15px_rgba(37,99,235,0.12)] md:p-4">
        <div className="flex items-center justify-between gap-4 px-2 pb-3 pt-1 md:px-3">
          <h3 className="text-[clamp(1.15rem,1.6vw,1.6rem)] font-light tracking-[-0.01em] text-ink">
            {t("formTitle")}
          </h3>
          <span
            aria-hidden="true"
            className="flex size-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-brand-600 to-brand-cyan text-white shadow-md shadow-brand-500/20"
          >
            <Send className="size-5" strokeWidth={2} />
          </span>
        </div>

        <div id="crm-main-contact-form" className="min-h-[360px] overflow-hidden rounded-[18px] bg-white" />
      </div>
    </div>
  );
};

/* ---------- Section ---------- */

const Contact = () => {
  const t = useTranslations("contact");

  const info: Info[] = [
    { id: "email", icon: Mail, title: t("contactInfo.email.title"), content: t("contactInfo.email.content"), href: `mailto:${t("contactInfo.email.content")}`, iconBg: "bg-brand-blue" },
    { id: "mobile", icon: Smartphone, title: t("contactInfo.mobile.title"), content: t("contactInfo.mobile.content"), href: `tel:${t("contactInfo.mobile.content").replace(/\s/g, "")}`, iconBg: "bg-brand-emerald" },
    { id: "landline", icon: Phone, title: t("contactInfo.landline.title"), content: t("contactInfo.landline.content"), href: `tel:${t("contactInfo.landline.content").replace(/\s/g, "")}`, iconBg: "bg-brand-sky" },
    { id: "hours", icon: Clock, title: t("contactInfo.hours.title"), content: t("contactInfo.hours.content"), iconBg: "bg-brand-amber" },
    { id: "address", icon: MapPin, title: t("contactInfo.address.title"), content: t("contactInfo.address.content"), iconBg: "bg-brand-violet", wide: true },
  ];

  return (
    <section id="contact" className="scroll-mt-24 bg-white px-3 pb-8 font-hero md:px-4 md:pb-12">
      <div className="relative isolate overflow-hidden rounded-[28px] bg-white border border-ui-200/80 shadow-[0_20px_60px_-15px_rgba(37,99,235,0.08)] px-5 py-14 text-ink md:rounded-[40px] md:px-10 md:py-20 lg:px-14 lg:py-24">
        {/* Backdrop */}
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(55%_50%_at_85%_10%,rgba(6,182,212,0.12),transparent_70%),radial-gradient(45%_45%_at_5%_95%,rgba(59,130,246,0.1),transparent_70%)]" />

        <div className="mx-auto grid max-w-[1400px] items-center gap-14 lg:grid-cols-[5fr_6fr] lg:gap-16">
          {/* Copy + channels */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.9, ease: EASE }}
              className="text-balance text-[clamp(2.2rem,4.4vw,4.6rem)] font-light leading-[1.02] tracking-[-0.035em] text-ink"
            >
              {t("title")}{" "}
              <em className="font-hero-serif text-[1.12em] font-normal italic tracking-[-0.02em] text-brand-600">
                {t("titleHighlight")}
              </em>{" "}
              {t("titleEnd")}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.08 }}
              className="mt-5 max-w-[34rem] text-[clamp(1rem,1.2vw,1.2rem)] font-light leading-relaxed text-ui-600"
            >
              {t("description")}
            </motion.p>

            <h3 className="sr-only">{t("infoTitle")}</h3>
            <ul className="mt-9 grid gap-3 sm:grid-cols-2">
              {info.map((item, i) => (
                <InfoTile key={item.id} info={item} index={i} />
              ))}
            </ul>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.5 }}
              className="mt-4 flex flex-col gap-4 rounded-[20px] bg-gradient-to-r from-brand-600 via-brand-600 to-brand-cyan p-5 text-white shadow-lg shadow-brand-500/20 sm:flex-row sm:items-center sm:justify-between"
            >
              <p className="text-[clamp(1.05rem,1.3vw,1.3rem)] font-medium leading-snug">{t("consultation.title")}</p>
              <a
                href={CONSULTATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-[8px] bg-white px-5 py-3 text-[14px] font-semibold text-brand-700 shadow-sm transition-all duration-200 hover:bg-brand-50"
              >
                <span>{t("consultation.cta")}</span>
                <ArrowUpRight className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </motion.div>
          </div>

          {/* Form scene */}
          <div className="px-2 sm:px-6 lg:px-4">
            <FormScene />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
