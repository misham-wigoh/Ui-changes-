"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import TurnstileWidget from "./TurnstileWidget";

/** WhatsApp's logo mark (white ring-shaped speech bubble with a handset inside); takes its colour from the text colour. */
const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" className={className} aria-hidden="true" focusable="false">
    <path
      fill="currentColor"
      d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"
    />
  </svg>
);

/** Height of the chat widget's frame when only its round launcher shows. */
const CLOSED_FRAME = 100;
/** Bottom offset that puts the button directly above that launcher (16px gap). */
const CLOSED_BOTTOM = 88;

const WhatsAppButton = () => {
  const [showVerification, setShowVerification] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [isVerified, setIsVerified] = useState(false);
  // Distance from the bottom of the screen. The chat widget lives in a fixed iframe in the same
  // corner that grows when its window opens (about 100px closed, 600px open), so the button
  // follows that frame's height and always sits just above it, never underneath.
  const [bottom, setBottom] = useState(CLOSED_BOTTOM);

  useEffect(() => {
    let frame: HTMLIFrameElement | null = null;
    let ro: ResizeObserver | null = null;

    const measure = () => {
      const h = frame ? Math.round(frame.getBoundingClientRect().height) : 0;
      setBottom(h <= CLOSED_FRAME ? CLOSED_BOTTOM : h + 12);
    };

    // The widget's frame is the page's only fixed iframe stacked above everything else.
    const find = () => {
      const found = Array.from(document.querySelectorAll("iframe")).find((f) => {
        const cs = getComputedStyle(f);
        return cs.position === "fixed" && parseInt(cs.zIndex || "0", 10) > 100000;
      });
      if (found && found !== frame) {
        ro?.disconnect();
        frame = found;
        ro = new ResizeObserver(measure);
        ro.observe(found);
        measure();
      }
    };

    find();
    const mo = new MutationObserver(find);
    mo.observe(document.body, { childList: true });
    return () => {
      mo.disconnect();
      ro?.disconnect();
    };
  }, []);

  const handleButtonClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();

    // If already verified, open WhatsApp directly
    if (isVerified) {
      window.open("https://wa.me/919677331991", "_blank", "noopener,noreferrer");
      return;
    }

    // Show verification modal
    setShowVerification(true);
  };

  // Auto-open WhatsApp when verification completes
  useEffect(() => {
    if (turnstileToken && showVerification) {
      setIsVerified(true);
      // Open WhatsApp immediately
      window.open("https://wa.me/919677331991", "_blank", "noopener,noreferrer");
      // Close modal after a short delay
      setTimeout(() => {
        setShowVerification(false);
      }, 500);
    }
  }, [turnstileToken, showVerification]);

  const handleCloseModal = () => {
    setShowVerification(false);
    setTurnstileToken(null);
  };

  return (
    <>
      {/* WhatsApp floating button: bottom-right corner, stacked directly above the chat widget's launcher */}
      <button
        onClick={handleButtonClick}
        aria-label="Chat with us on WhatsApp"
        style={{ bottom }}
        className="fixed right-4 z-[1000] flex size-12 items-center sm:size-14 justify-center rounded-full bg-whatsapp text-white shadow-[0_12px_26px_-8px_rgba(37,211,102,0.7),0_4px_12px_rgba(7,20,46,0.28)] ring-2 ring-white transition-[bottom,transform,background-color] duration-300 hover:scale-105 hover:bg-whatsapp-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
      >
        {/* WhatsApp SVG icon */}
        <WhatsAppIcon className="size-7 sm:size-8" />
      </button>

      {/* Verification Modal */}
      <AnimatePresence>
        {showVerification && (
          <div className="fixed inset-0 bg-black/50 z-[1001] flex items-center justify-center p-4">
            <motion.div
              className="relative bg-white rounded-2xl w-full max-w-md shadow-2xl"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              {/* Close Button */}
              <button
                onClick={handleCloseModal}
                className="absolute top-4 right-4 z-10 bg-ui-100 hover:bg-ui-200 text-ui-600 rounded-full p-2 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Modal Content */}
              <div className="p-8">
                {/* Header */}
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-whatsapp/15 rounded-full flex items-center justify-center mx-auto mb-4">
                    <WhatsAppIcon className="size-8 text-whatsapp-deep" />
                  </div>
                  <h2 className="text-2xl font-bold text-ui-900 mb-2">
                    Verify You're Human
                  </h2>
                  <p className="text-sm text-ui-600">
                    Please complete the verification to chat with us on WhatsApp
                  </p>
                </div>

                {/* Turnstile Widget */}
                <div className="mb-6">
                  <TurnstileWidget
                    onVerify={(token) => setTurnstileToken(token)}
                    onError={() => setTurnstileToken(null)}
                    onExpire={() => setTurnstileToken(null)}
                  />
                </div>

                {/* Status Message */}
                {turnstileToken ? (
                  <div className="text-center py-3">
                    <div className="inline-flex items-center gap-2 text-whatsapp-deep font-medium">
                      <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Opening WhatsApp...
                    </div>
                  </div>
                ) : (
                  <p className="text-center text-sm text-ui-500">
                    Complete the verification above to continue
                  </p>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default WhatsAppButton;
