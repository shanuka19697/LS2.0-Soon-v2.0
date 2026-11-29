"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";

// Module-level session flag: plays on initial load / browser refresh of "/",
// while skipping automatically on in-app Back navigation from /questions/*.
let hasShownSplashInSession = false;

export function markSplashSeen() {
  hasShownSplashInSession = true;
}

interface SplashScreenProps {
  durationMs?: number;
}

export function SplashScreen({ durationMs = 2300 }: SplashScreenProps) {
  const [isVisible, setIsVisible] = useState(() => !hasShownSplashInSession);

  useEffect(() => {
    if (!isVisible) return;

    const timer = setTimeout(() => {
      hasShownSplashInSession = true;
      setIsVisible(false);
    }, durationMs);

    return () => clearTimeout(timer);
  }, [isVisible, durationMs]);

  const handleDismiss = () => {
    hasShownSplashInSession = true;
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="ls2-splash-screen"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.03,
            transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] },
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center p-6 bg-gradient-to-br from-[#f8fbff] via-[#ebf3fa] to-[#deeffe] overflow-hidden select-none"
          aria-label="Welcome to Learn-Steer 2.0"
        >
          {/* Subtle micro-dot background texture matching light theme */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-light-dots opacity-55 pointer-events-none"
          />

          {/* Soft ambient floating gradient orbs */}
          <motion.div
            aria-hidden="true"
            animate={{
              scale: [1, 1.08, 1],
              opacity: [0.55, 0.75, 0.55],
            }}
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
            className="absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-sky-200/50 blur-[120px] pointer-events-none"
          />
          <motion.div
            aria-hidden="true"
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.45, 0.7, 0.45],
            }}
            transition={{
              repeat: Infinity,
              duration: 5.8,
              ease: "easeInOut",
              delay: 0.6,
            }}
            className="absolute -bottom-24 -right-24 w-[440px] h-[440px] rounded-full bg-blue-300/40 blur-[130px] pointer-events-none"
          />

          {/* Decorative Bottom Wave Echoing Card Artwork */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 inset-x-0 pointer-events-none opacity-65"
          >
            <svg
              viewBox="0 0 1440 220"
              className="w-full h-28 sm:h-40 preserve-3d"
              preserveAspectRatio="none"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M0 140C280 55 560 190 880 120C1120 68 1290 92 1440 45V220H0V140Z"
                fill="url(#splashWaveBack)"
              />
              <path
                d="M0 175C340 105 640 210 1020 135C1210 98 1340 125 1440 100V220H0V175Z"
                fill="url(#splashWaveFront)"
              />
              <defs>
                <linearGradient
                  id="splashWaveBack"
                  x1="0"
                  y1="45"
                  x2="1440"
                  y2="220"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#38bdf8" stopOpacity="0.22" />
                  <stop offset="1" stopColor="#0070f3" stopOpacity="0.32" />
                </linearGradient>
                <linearGradient
                  id="splashWaveFront"
                  x1="0"
                  y1="100"
                  x2="1440"
                  y2="220"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop stopColor="#0ea5e9" stopOpacity="0.26" />
                  <stop offset="1" stopColor="#0051d4" stopOpacity="0.38" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* Centerpiece Frosted Glass Card */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-[390px] sm:max-w-[430px] rounded-[36px] bg-white/85 backdrop-blur-xl border border-white/95 splash-pedestal-shadow px-7 sm:px-10 py-9 sm:py-11 flex flex-col items-center text-center"
          >
            {/* Expanding Halo Rings + Steering Helm Logo */}
            <div className="relative flex items-center justify-center mb-6">
              <motion.span
                aria-hidden="true"
                initial={{ scale: 0.75, opacity: 0.6 }}
                animate={{ scale: 1.55, opacity: 0 }}
                transition={{
                  repeat: Infinity,
                  duration: 2.2,
                  ease: "easeOut",
                }}
                className="absolute w-24 h-24 rounded-full border-2 border-sky-300/60"
              />
              <motion.span
                aria-hidden="true"
                initial={{ scale: 0.75, opacity: 0.5 }}
                animate={{ scale: 1.85, opacity: 0 }}
                transition={{
                  repeat: Infinity,
                  duration: 2.2,
                  ease: "easeOut",
                  delay: 0.65,
                }}
                className="absolute w-24 h-24 rounded-full border border-blue-300/45"
              />

              {/* Elevated Mark Pedestal */}
              <motion.div
                initial={{ scale: 0.65, rotate: -28, opacity: 0 }}
                animate={{ scale: 1, rotate: 0, opacity: 1 }}
                transition={{
                  type: "spring",
                  stiffness: 180,
                  damping: 16,
                  delay: 0.1,
                }}
                className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-[28px] bg-gradient-to-br from-white via-[#f4f9ff] to-[#e5f1fe] border border-sky-100 shadow-[0_18px_38px_-8px_rgba(0,112,243,0.28),0_4px_12px_rgba(15,44,89,0.06)] flex items-center justify-center p-4"
              >
                <motion.img
                  src="/learnsteer-mark.png"
                  alt="Learn-Steer 2.0 emblem"
                  animate={{ rotate: [0, 8, 0] }}
                  transition={{
                    repeat: Infinity,
                    duration: 5,
                    ease: "easeInOut",
                  }}
                  className="w-full h-full object-contain drop-shadow-[0_8px_16px_rgba(0,112,243,0.25)]"
                />
              </motion.div>
            </div>

            {/* Brand Title + 2.0 Badge */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center"
            >
              <h1 className="text-3xl sm:text-[34px] font-extrabold tracking-[-0.03em] text-[#0f2c59] flex items-center gap-2.5 leading-none">
                <span>Learn-Steer</span>
                <span className="inline-flex h-7 items-center px-2.5 rounded-[10px] bg-gradient-to-br from-[#0070f3] via-[#0062e6] to-[#0ea5e9] text-white text-sm font-extrabold shadow-[0_6px_16px_rgba(0,112,243,0.38)]">
                  2.0
                </span>
              </h1>

              <p className="mt-2 text-xs sm:text-[13px] font-semibold text-slate-500 tracking-wide">
                by <span className="text-[#0f2c59]/85 font-bold">Sasnaka Sansada</span>
              </p>
            </motion.div>

          

            {/* Smooth Animated Gradient Progress Track */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.35, delay: 0.60 }}
              className="w-full mt-7 space-y-2.5"
            >
              <div className="relative w-full h-2 rounded-full bg-sky-100/90 overflow-hidden shadow-[inset_0_1px_2px_rgba(15,44,89,0.06)]">
                <motion.div
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{
                    duration: Math.max(1.2, (durationMs - 300) / 1000),
                    ease: [0.22, 1, 0.36, 1],
                    delay: 0.2,
                  }}
                  className="relative h-full rounded-full bg-gradient-to-r from-[#38bdf8] via-[#0070f3] to-[#0051d4] shadow-[0_0_12px_rgba(0,112,243,0.45)] overflow-hidden"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-white/45 to-transparent animate-splash-sheen"
                  />
                </motion.div>
              </div>

              <div className="flex items-center justify-between text-[11px] font-semibold text-slate-400 px-0.5">
                <span>Preparing registration &amp; survey...</span>
                <button
                  type="button"
                  onClick={handleDismiss}
                  className="inline-flex items-center gap-1 text-[#0070f3] hover:text-[#0051d4] font-bold transition-colors cursor-pointer"
                >
                  <span>Enter</span>
                  <ArrowRight className="w-3 h-3 stroke-[2.5]" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
