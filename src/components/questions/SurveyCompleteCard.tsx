"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { CheckCircle2, RotateCcw, Sparkles } from "lucide-react";
import { COMPLETION_IMAGES } from "@/data/questions";
import { useSurvey } from "@/context/SurveyContext";
import { LearnSteerLogo } from "@/components/LearnSteerLogo";
import { markSplashSeen } from "@/components/SplashScreen";

export function SurveyCompleteCard() {
  const router = useRouter();
  const { registration, resetAll } = useSurvey();

  // Fire celebratory confetti burst upon reaching completion screen
  useEffect(() => {
    markSplashSeen();
    const timer = setTimeout(() => {
      confetti({
        particleCount: 110,
        spread: 80,
        origin: { y: 0.55 },
        colors: ["#0070f3", "#38bdf8", "#0ea5e9", "#6366f1", "#22c55e"],
      });
    }, 220);
    return () => clearTimeout(timer);
  }, []);

  const firstName = registration.fullName
    ? registration.fullName.trim().split(/\s+/)[0]
    : "";

  const handleStartOver = () => {
    resetAll();
    router.push("/");
  };

  return (
    <div className="relative w-full max-w-[465px] sm:max-w-[500px] mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative rounded-[36px] sm:rounded-[40px] overflow-hidden card-elevated-shadow border border-white/90 bg-white"
      >
        <img
          src="/images/question-card-bg.png"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none z-0"
        />

        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none z-0 bg-gradient-to-b from-white/30 via-white/55 to-transparent"
        />

        <div className="relative z-10 flex flex-col items-center px-6 sm:px-9 pt-6 sm:pt-8 pb-0 text-center">
          <div className="mb-6">
            <LearnSteerLogo />
          </div>

          {/* Success Badge */}
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.1 }}
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-emerald-50 to-sky-50 border border-emerald-200/90 text-emerald-600 flex items-center justify-center mb-4 shadow-[0_10px_28px_rgba(16,185,129,0.22)]"
          >
            <CheckCircle2 className="w-9 h-9 sm:w-10 sm:h-10 stroke-[2.3]" />
          </motion.div>

          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-sky-50/95 border border-sky-100 text-[#0070f3] text-[11px] font-bold tracking-wide uppercase mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Submission Saved</span>
          </div>

          <h1 className="text-2xl sm:text-[28px] font-extrabold text-[#0f2c59] tracking-[-0.02em] leading-tight">
            {firstName ? `Thank You, ${firstName}!` : "Thank You!"}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 font-medium mt-2.5 max-w-sm leading-relaxed">
            Your registration details and survey responses have been saved for{" "}
            <strong className="text-[#0f2c59]">Learn-Steer 2.0</strong>.
          </p>

          {/* Primary Action Button */}
          <div className="w-full max-w-[300px] mt-6">
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleStartOver}
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full text-sm font-bold text-white bg-gradient-to-r from-[#0070f3] to-[#0051d4] hover:from-[#0060df] hover:to-[#0041b8] shadow-[0_12px_28px_-4px_rgba(0,112,243,0.4)] cursor-pointer"
            >
              <RotateCcw className="w-4 h-4 stroke-[2.4]" />
              <span>Register Another Student</span>
            </motion.button>
          </div>

          {/* Dual Mascot Celebration Stage (uses remaining 2 images in quections-images) */}
          <div className="relative mt-6 flex items-end justify-center gap-1 sm:gap-2 min-h-[185px] sm:min-h-[215px] w-full pb-2">
            <div
              aria-hidden="true"
              className="absolute bottom-4 w-64 h-24 rounded-full bg-white/45 blur-2xl pointer-events-none"
            />
            <motion.img
              src={COMPLETION_IMAGES.boy}
              alt="Cheerful student with laptop"
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0, y: [0, -4, 0] }}
              transition={{
                opacity: { duration: 0.45 },
                x: { duration: 0.45 },
                y: { repeat: Infinity, duration: 4, ease: "easeInOut" },
              }}
              className="relative z-10 h-[170px] sm:h-[205px] w-auto object-contain object-bottom drop-shadow-[0_14px_22px_rgba(15,44,89,0.22)] select-none pointer-events-none"
            />
            <motion.img
              src={COMPLETION_IMAGES.girl}
              alt="Dreamy student resting on stack of books"
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0, y: [0, -4, 0] }}
              transition={{
                opacity: { duration: 0.45, delay: 0.08 },
                x: { duration: 0.45, delay: 0.08 },
                y: { repeat: Infinity, duration: 4.5, ease: "easeInOut", delay: 0.4 },
              }}
              className="relative z-10 h-[170px] sm:h-[205px] w-auto object-contain object-bottom drop-shadow-[0_14px_22px_rgba(15,44,89,0.22)] select-none pointer-events-none"
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
