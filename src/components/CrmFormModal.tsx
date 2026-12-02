"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

const CRM_WIDGET_SRC =
  "https://www.cdnstyles.com/static/custom_form_widget/v1/custom_form.widget.js";

export const WEBSITE_POPUP_FORM_DATA =
  "eyJiYWNrZ3JvdW5kQ29sb3IiOiIjZjZmNmY2IiwiYmFzZVVSTCI6Imh0dHBzOi8vZm9ybXMtcHJvZC5hcGlnYXRld2F5LmNvIiwiYm9yZGVyQ29sb3IiOiIjZGRkZGRkIiwiYm9yZGVyUmFkaXVzIjoiNnB4IiwiYm9yZGVyU3R5bGUiOiJzb2xpZCIsImJvcmRlcldpZHRoIjoiMXB4IiwiZm9ybUlkIjoiRm9ybUNvbmZpZ0lELTJkODBmMGM5LTNjZmItNDUzOC1iZjY3LTRhZWZmNWYxOWFlNiIsInBhZGRpbmciOiIxMnB4IiwicHJpbWFyeUNvbG9yIjoiIzAwN2JmZiIsInByaW1hcnlGb250Q29sb3IiOiIjMDAwMDAwIiwid2lkdGgiOiIxMDAlIn0=";

export const AI_AUTOMATION_POPUP_FORM_DATA =
  "eyJiYWNrZ3JvdW5kQ29sb3IiOiIjZjBmMGY1IiwiYmFzZVVSTCI6Imh0dHBzOi8vZm9ybXMtcHJvZC5hcGlnYXRld2F5LmNvIiwiYm9yZGVyQ29sb3IiOiIjY2NkMGQ1IiwiYm9yZGVyUmFkaXVzIjoiOHB4IiwiYm9yZGVyU3R5bGUiOiJzb2xpZCIsImJvcmRlcldpZHRoIjoiMXB4IiwiZm9ybUlkIjoiRm9ybUNvbmZpZ0lELWFlNGEwNDk1LTlmOGEtNGRlNi1hMzQ4LTVlY2I4YzM0MGRjNyIsInBhZGRpbmciOiIyMHB4IiwicHJpbWFyeUNvbG9yIjoiIzAwNzNlNiIsInByaW1hcnlGb250Q29sb3IiOiIjMzMzMzMzIiwid2lkdGgiOiIxMDAlIn0=";

export const CREATIVE_DESIGN_POPUP_FORM_DATA =
  "eyJiYWNrZ3JvdW5kQ29sb3IiOiIjZjVmNWY1IiwiYmFzZVVSTCI6Imh0dHBzOi8vZm9ybXMtcHJvZC5hcGlnYXRld2F5LmNvIiwiYm9yZGVyQ29sb3IiOiIjZTVlNWU1IiwiYm9yZGVyUmFkaXVzIjoiMTBweCIsImJvcmRlclN0eWxlIjoic29saWQiLCJib3JkZXJXaWR0aCI6IjFweCIsImZvcm1JZCI6IkZvcm1Db25maWdJRC0yNDY2YzNmOC04MjRhLTQ5YTYtOGYwNC01MjZjZWNhMWQwNDgiLCJwYWRkaW5nIjoiMjRweCIsInByaW1hcnlDb2xvciI6IiMyMjIyMjIiLCJwcmltYXJ5Rm9udENvbG9yIjoiIzI1MjUyNSIsIndpZHRoIjoiMTAwJSJ9";

type CrmFormModalProps = {
  isOpen: boolean;
  onClose: () => void;
  formData?: string;
  eyebrow?: string;
  title?: string;
  titleAccent?: string;
  subtitle?: string;
};

export default function CrmFormModal({
  isOpen,
  onClose,
  formData = WEBSITE_POPUP_FORM_DATA,
  eyebrow = "LET'S BUILD YOUR WEBSITE",
  title = "Tell us about",
  titleAccent = "your project.",
  subtitle = "Share a few details and we'll know how best to help.",
}: CrmFormModalProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen || !mounted) return;
    const slot = document.getElementById("crm-popup-form-slot");
    if (!slot) return;

    slot.replaceChildren();
    const script = document.createElement("script");
    script.async = true;
    script.src = CRM_WIDGET_SRC;
    script.dataset.crmFormWidget = "";
    script.setAttribute("data", formData);
    slot.appendChild(script);

    return () => {
      slot.replaceChildren();
    };
  }, [isOpen, mounted, formData]);

  if (!mounted || !isOpen) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/55 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="crm-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-[600px] overflow-y-auto rounded-[28px] border border-ui-200/80 bg-white p-6 font-hero shadow-[0_32px_80px_-20px_rgba(7,20,46,0.45)] sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close popup"
          className="absolute right-5 top-5 flex size-9 cursor-pointer items-center justify-center rounded-full border border-ui-200/80 bg-ui-50 text-ink transition-colors hover:bg-ui-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
        >
          <X className="size-4" strokeWidth={2.2} />
        </button>

        <div className="pr-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ui-500">
            {eyebrow}
          </p>
          <h2 id="crm-modal-title" className="mt-2 text-[clamp(1.65rem,3vw,2.15rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-ink">
            {title}{" "}
            <em className="font-hero-serif text-[1.08em] font-normal italic tracking-[-0.02em] text-brand-600">
              {titleAccent}
            </em>
          </h2>
          <p className="mt-2.5 text-[14px] leading-relaxed text-ui-500">
            {subtitle}
          </p>
        </div>

        <div
          id="crm-popup-form-slot"
          className="mt-6 min-h-[260px] overflow-hidden rounded-[16px] bg-white"
        />

        <p className="mt-5 text-[12.5px] text-ui-500">
          Prefer to talk?{" "}
          <a
            href="tel:+919677331991"
            className="font-semibold text-ink underline underline-offset-4 transition-colors hover:text-brand-600"
          >
            Call +91 96773 31991
          </a>
        </p>
      </div>
    </div>,
    document.body
  );
}
