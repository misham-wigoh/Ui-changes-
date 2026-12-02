"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, AlertTriangle, Eye, Lock } from "lucide-react";

interface HipaaConsentModalProps {
  isOpen: boolean;
  onAccept: () => void;
  onCancel: () => void;
}

const HipaaConsentModal = ({
  isOpen,
  onAccept,
  onCancel,
}: HipaaConsentModalProps) => {
  const [isChecked, setIsChecked] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleAccept = () => {
    localStorage.setItem(
      "hipaa-accepted",
      JSON.stringify({
        accepted: true,
        timestamp: new Date().toISOString(),
      })
    );
    setIsChecked(false);
    onAccept();
  };

  const handleCancel = () => {
    setIsChecked(false);
    onCancel();
  };

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            width: "100vw",
            height: "100vh",
            backgroundColor: "rgba(0, 0, 0, 0.6)",
            backdropFilter: "blur(4px)",
            zIndex: 99999,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "1rem",
          }}
        >
          <motion.div
            className="relative bg-white rounded-2xl w-full max-w-2xl shadow-2xl flex flex-col"
            style={{ maxHeight: "90vh", overflow: "hidden" }}
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-cyan-500 p-6 text-white flex items-center gap-4 flex-shrink-0">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                <Shield className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-xl font-bold">
                  Protected Health Information (PHI)
                </h2>
                <p className="text-blue-100 text-sm">
                  User Acknowledgment Agreement
                </p>
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="p-6 sm:p-8 overflow-y-auto flex-1">
              <p className="text-gray-700 mb-6">
                By accessing this application, you acknowledge and agree that:
              </p>

              <div className="space-y-4">
                <div className="flex gap-3">
                  <Lock className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <p className="text-gray-700 text-sm">
                    This platform is intended for authorized workforce members
                    of healthcare providers and approved business associates.
                  </p>
                </div>

                <div className="flex gap-3">
                  <Shield className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <p className="text-gray-700 text-sm">
                    Information available within this system may include
                    confidential patient data and Protected Health Information
                    (PHI).
                  </p>
                </div>

                <div className="flex gap-3">
                  <Lock className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <p className="text-gray-700 text-sm">
                    You will access, use, or disclose PHI only as necessary to
                    perform your assigned job responsibilities and in accordance
                    with applicable privacy and security policies.
                  </p>
                </div>

                <div className="flex gap-3">
                  <Lock className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <p className="text-gray-700 text-sm">
                    You will not share your login credentials or permit another
                    individual to access the system using your account.
                  </p>
                </div>

                <div className="flex gap-3">
                  <Lock className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <p className="text-gray-700 text-sm">
                    You will not download, copy, transmit, or store PHI on
                    unauthorized devices or personal storage locations.
                  </p>
                </div>

                <div className="flex gap-3">
                  <AlertTriangle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                  <p className="text-gray-700 text-sm">
                    You will immediately report any suspected privacy or
                    security incident, unauthorized access, or data exposure to
                    your organization&apos;s administrator.
                  </p>
                </div>
              </div>

              {/* Monitoring & Audit */}
              <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Eye className="w-5 h-5 text-blue-600" />
                  <h3 className="font-semibold text-gray-900">
                    Monitoring &amp; Audit
                  </h3>
                </div>
                <p className="text-gray-700 text-sm">
                  All access is logged, audited, and subject to review. The
                  system administrator may review access records to ensure
                  compliance with privacy and security regulations.
                </p>
              </div>

              {/* Consequences */}
              <div className="mt-4 bg-red-50 border border-red-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <AlertTriangle className="w-5 h-5 text-red-600" />
                  <h3 className="font-semibold text-gray-900">Consequences</h3>
                </div>
                <p className="text-gray-700 text-sm">
                  Improper access, misuse, or unauthorized disclosure of PHI may
                  result in disciplinary action, loss of system privileges,
                  termination of contract or employment, civil penalties, and
                  criminal prosecution under applicable law.
                </p>
              </div>
            </div>

            {/* Footer: Checkbox + Buttons */}
            <div className="p-6 border-t border-gray-200 bg-gray-50 flex-shrink-0">
              <label className="flex items-start gap-3 mb-5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={(e) => setIsChecked(e.target.checked)}
                  className="mt-0.5 w-5 h-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500 accent-blue-600"
                />
                <span className="text-sm text-gray-700 font-medium">
                  I acknowledge and agree to comply with these requirements.
                </span>
              </label>

              <div className="flex gap-3">
                <button
                  onClick={handleCancel}
                  className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors font-medium cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAccept}
                  disabled={!isChecked}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg transition-all cursor-pointer"
                >
                  ACCEPT &amp; CONTINUE
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  );
};

export default HipaaConsentModal;
