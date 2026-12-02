"use client";

import { useEffect } from "react";
import { ArrowRight, CheckCircle2, Clock, Mail, MapPin, Phone } from "lucide-react";
import ContactHero3D from "@/components/ContactHero3D";

const CRM_WIDGET_SRC =
  "https://www.cdnstyles.com/static/custom_form_widget/v1/custom_form.widget.js";
const CRM_WIDGET_DATA =
  "eyJiYWNrZ3JvdW5kQ29sb3IiOiIjZmZmZmZmIiwiYmFzZVVSTCI6Imh0dHBzOi8vZm9ybXMtcHJvZC5hcGlnYXRld2F5LmNvIiwiYm9yZGVyQ29sb3IiOiIjZTFlNWU5IiwiYm9yZGVyUmFkaXVzIjoiOHB4IiwiYm9yZGVyU3R5bGUiOiJzb2xpZCIsImJvcmRlcldpZHRoIjoiMXB4IiwiZm9ybUlkIjoiRm9ybUNvbmZpZ0lELThhZTE3ZGQzLWE0ZTktNGIwOC04ZmRkLWMwODczM2M3YzNlMSIsInBhZGRpbmciOiIyNHB4IiwicHJpbWFyeUNvbG9yIjoiIzAwN2JmZiIsInByaW1hcnlGb250Q29sb3IiOiIjMzMzMzMzIiwid2lkdGgiOiIxMDAlIn0=";

const GOOGLE_MAPS_URL =
  "https://www.google.com/maps/dir//AI+Marketing+Technology,+2%2F6,+Rajagopal+St,+Kadaperi,+West+Tambaram,+Tambaram,+Tamil+Nadu+600045/@12.9288755,80.131692,15z/data=!4m8!4m7!1m0!1m5!1m1!1s0x3a525f21109afafb:0x4c2340eb66c58c22!2m2!1d80.1242909!2d12.9340955?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D";

const GOOGLE_MAPS_EMBED =
  "https://maps.google.com/maps?q=AI+Marketing+Technology,+2%2F6,+Rajagopal+St,+Kadaperi,+West+Tambaram,+Tambaram,+Tamil+Nadu+600045&ll=12.9340955,80.1242909&z=16&output=embed";

const CONTACT_CARDS = [
  {
    id: "phone",
    icon: Phone,
    title: "044 461 87281 / 9677331991",
    description:
      "Call our team during business hours for quick landline or mobile assistance with your growth plan.",
    actionLabel: "Call Now",
    href: "tel:04446187281",
    highlighted: false,
  },
  {
    id: "email",
    icon: Mail,
    title: "contact@wigoh.ai",
    description:
      "Send us an email anytime. Our AI marketing and engineering specialists reply within 24 hours.",
    actionLabel: "Send Email",
    href: "mailto:contact@wigoh.ai",
    highlighted: true,
  },
  {
    id: "address",
    icon: MapPin,
    title: "Chennai, Tamil Nadu",
    description:
      "2/6, Rajagopal Street, Kadaperi, Tambaram West, Chennai, Tamil Nadu 600045.",
    actionLabel: "Get Directions",
    href: GOOGLE_MAPS_URL,
    highlighted: false,
  },
] as const;

export default function ContactPage() {
  useEffect(() => {
    const slot = document.getElementById("crm-page-contact-form");
    if (!slot || slot.querySelector("script[data-crm-form-widget]")) return;

    const script = document.createElement("script");
    script.async = true;
    script.src = CRM_WIDGET_SRC;
    script.dataset.crmFormWidget = "";
    script.setAttribute("data", CRM_WIDGET_DATA);
    slot.appendChild(script);

    return () => slot.replaceChildren();
  }, []);

  return (
    <div className="min-h-screen bg-mist font-hero text-ink">
      {/* 1. Modern 3D Bento Mosaic Hero Banner */}
      <ContactHero3D />

      {/* 2. Three Contact Method Cards */}
      <section className="px-4 pb-12 pt-14 sm:px-6 lg:px-7">
        <div className="mx-auto grid max-w-[1400px] gap-8 md:grid-cols-3 md:gap-6">
          {CONTACT_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.id}
                className={
                  card.highlighted
                    ? "relative rounded-[20px] border border-brand-200/90 bg-gradient-to-br from-white via-aqua-mist to-aqua-pale/65 p-7 pt-10 text-ink shadow-[0_24px_50px_-22px_rgba(37,99,235,0.22),0_4px_12px_-4px_rgba(11,26,58,0.06)] transition-transform duration-300 hover:-translate-y-1"
                    : "relative rounded-[20px] border border-ink/10 bg-white p-7 pt-10 text-ink shadow-[0_14px_34px_-24px_rgba(11,26,58,0.18)] transition-transform duration-300 hover:-translate-y-1"
                }
              >
                {/* Floating Top-Left Circular Icon Badge */}
                <span
                  aria-hidden="true"
                  className={
                    card.highlighted
                      ? "absolute -top-6 left-7 flex size-12 items-center justify-center rounded-full bg-gradient-to-r from-brand-600 to-brand-cyan-deep text-white shadow-[0_10px_24px_-6px_rgba(37,99,235,0.45)]"
                      : "absolute -top-6 left-7 flex size-12 items-center justify-center rounded-full bg-ink text-white shadow-md"
                  }
                >
                  <Icon className="size-5" strokeWidth={1.8} />
                </span>

                <h2 className="text-[1.15rem] font-semibold tracking-[-0.015em] text-ink">
                  {card.title}
                </h2>
                <p className="mt-3 text-[13.5px] leading-relaxed text-ink/75">
                  {card.description}
                </p>

                <a
                  href={card.href}
                  target={card.href.startsWith("http") ? "_blank" : undefined}
                  rel={card.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className={
                    card.highlighted
                      ? "mt-5 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-brand-600 transition-colors hover:text-ink"
                      : "mt-5 inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-ink transition-colors hover:text-brand-600"
                  }
                >
                  <ArrowRight className="size-3.5" />
                  <span>{card.actionLabel}</span>
                </a>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Lower 2-Column Section: Working Time + Map (Left) & CRM Script Form (Right) */}
      <section className="px-4 pb-24 pt-8 sm:px-6 lg:px-7">
        <div className="mx-auto grid max-w-[1400px] gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-stretch lg:gap-12">
          {/* Left: Working Time & Location Map */}
          <div className="flex flex-col gap-8">
            <div>
              <h2 className="text-[1.5rem] font-semibold tracking-[-0.02em] text-ink">
                Our Working Time
              </h2>
              <p className="mt-2.5 max-w-[30rem] text-[14px] leading-relaxed text-ink/70">
                We are here to help your business grow. Visit our Chennai office during business hours or reach our 24/7 support desk anytime.
              </p>

              <ul className="mt-5 space-y-3 text-[14px] text-ink/85">
                <li className="flex items-center gap-2.5">
                  <Clock className="size-4 shrink-0 text-brand-600" />
                  <span>Monday – Friday : 9:00 AM – 6:00 PM</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Clock className="size-4 shrink-0 text-brand-600" />
                  <span>Saturday : 9:00 AM – 2:00 PM</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="size-4 shrink-0 text-brand-600" />
                  <span>24/7 Support Available Online</span>
                </li>
              </ul>
            </div>

            <div id="location-map" className="flex flex-1 flex-col scroll-mt-24">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-[1.25rem] font-semibold tracking-[-0.02em] text-ink">
                  Location :
                </h3>
                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-brand-600 transition-colors hover:text-ink"
                >
                  <span>Open in Google Maps</span>
                  <ArrowRight className="size-3.5" />
                </a>
              </div>
              <div className="mt-3 flex flex-1 overflow-hidden rounded-[20px] border border-ink/10 bg-white shadow-[0_14px_34px_-22px_rgba(11,26,58,0.2)]">
                <iframe
                  title="AI Marketing Technology — Chennai Office"
                  src={GOOGLE_MAPS_EMBED}
                  className="min-h-[340px] w-full flex-1 border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>

          {/* Right: Existing CRM Script Form */}
          <div id="contact-form" className="flex scroll-mt-24 flex-col">
            <span className="inline-flex w-fit items-center rounded-full border border-ink/15 bg-white px-3.5 py-1 text-[11.5px] font-medium text-ink/80">
              Contact Us
            </span>

            <h2 className="mt-3 text-[clamp(2rem,3.4vw,2.75rem)] font-medium leading-[1.08] tracking-[-0.03em] text-ink">
              Get In{" "}
              <em className="font-hero-serif text-[1.1em] font-normal italic tracking-[-0.02em] text-brand-600">
                Touch !
              </em>
            </h2>

            <div className="mt-5 flex-1 rounded-[24px] border border-ink/8 bg-white p-4 shadow-[0_24px_54px_-24px_rgba(11,26,58,0.16)] sm:p-6">
              <div
                id="crm-page-contact-form"
                className="min-h-[420px] overflow-hidden rounded-[16px] bg-white"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
