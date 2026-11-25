"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import {
  CheckCircle2,
  RotateCcw,
  ChevronDown,
  ArrowLeft,
  Sparkles,
} from "lucide-react";
import { SURVEY_QUESTIONS, COMPLETION_IMAGES } from "@/data/questions";
import { useSurvey } from "@/context/SurveyContext";
import { LearnSteerLogo } from "@/components/LearnSteerLogo";

export function SurveyCompleteCard() {
  const router = useRouter();
  const { registration, answers, q5OtherDetail, isHydrated, resetAll } =
    useSurvey();
  const [showSummary, setShowSummary] = useState(false);

  // Fire celebratory confetti burst upon reaching completion screen
  useEffect(() => {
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

  const answeredCount = isHydrated
    ? SURVEY_QUESTIONS.filter((q) => Boolean((answers[q.id] ?? "").trim()))
        .length
    : 10;

  const firstName = registration.fullName
    ? registration.fullName.trim().split(/\s+/)[0]
    : "Student";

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

        <div className="relative z-10 flex flex-col items-center px-6 sm:px-9 pt-6 sm:pt-7 pb-0 text-center">
          <div className="mb-5">
            <LearnSteerLogo />
          </div>

          {/* Success Badge */}
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.1 }}
            className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-br from-emerald-50 to-sky-50 border border-emerald-200/90 text-emerald-600 flex items-center justify-center mb-3.5 shadow-[0_8px_24px_rgba(16,185,129,0.2)]"
          >
            <CheckCircle2 className="w-8 h-8 stroke-[2.3]" />
          </motion.div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-50/95 border border-sky-100 text-[#0070f3] text-[11px] font-bold tracking-wide uppercase mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Survey Completed ({answeredCount}/10)</span>
          </div>

          <h1 className="text-2xl sm:text-[26px] font-extrabold text-[#0f2c59] tracking-[-0.02em] leading-tight">
            Thank You, {firstName}!
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 font-medium mt-1.5 max-w-sm leading-relaxed">
            Your registration details and survey insights have been recorded for{" "}
            <strong className="text-[#0f2c59]">Learn-Steer 2.0</strong>.
          </p>

          {/* Student Registration Ticket */}
          <div className="w-full mt-5 p-4 rounded-2xl bg-white/95 backdrop-blur-sm border border-sky-100/90 option-soft-shadow text-left space-y-2 text-xs sm:text-[13px]">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <span className="text-slate-500 font-medium">Registration ID</span>
              <span className="font-mono font-extrabold text-[#0070f3] bg-sky-50 px-2.5 py-0.5 rounded-lg border border-sky-100">
                {registration.regId || "LS-202601"}
              </span>
            </div>
            {registration.fullName && (
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <span className="text-slate-500 font-medium">Student</span>
                <span className="font-bold text-[#0f2c59] truncate max-w-[200px]">
                  {registration.fullName}
                </span>
              </div>
            )}
            {registration.stream && (
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <span className="text-slate-500 font-medium">Stream</span>
                <span className="font-semibold text-slate-700 truncate max-w-[200px]">
                  {registration.stream}
                </span>
              </div>
            )}
            <div className="flex items-center justify-between">
              <span className="text-slate-500 font-medium">Questions Answered</span>
              <span className="font-bold text-emerald-600">
                {answeredCount} of {SURVEY_QUESTIONS.length}
              </span>
            </div>
          </div>

          {/* Expandable Survey Responses Review */}
          <div className="w-full mt-3">
            <button
              type="button"
              onClick={() => setShowSummary((prev) => !prev)}
              className="w-full flex items-center justify-between px-4 py-2.5 rounded-2xl bg-white/85 hover:bg-white border border-sky-100 text-xs sm:text-[13px] font-bold text-[#0f2c59] transition-colors shadow-xs cursor-pointer"
            >
              <span>{showSummary ? "Hide Your Responses" : "View Your Responses"}</span>
              <ChevronDown
                className={`w-4 h-4 text-[#0070f3] transition-transform duration-200 ${
                  showSummary ? "rotate-180" : ""
                }`}
              />
            </button>

            <AnimatePresence>
              {showSummary && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden"
                >
                  <div className="mt-2 max-h-56 overflow-y-auto pr-1 space-y-2 text-left">
                    {SURVEY_QUESTIONS.map((q) => {
                      const raw = answers[q.id]?.trim();
                      const displayVal =
                        q.id === 5 && raw === "Other" && q5OtherDetail.trim()
                          ? `Other — ${q5OtherDetail.trim()}`
                          : raw || "Not answered";

                      return (
                        <button
                          key={q.id}
                          type="button"
                          onClick={() => router.push(`/questions/${q.id}`)}
                          className="w-full text-left p-2.5 rounded-xl bg-white/95 hover:bg-sky-50/90 border border-sky-100/80 transition-colors cursor-pointer"
                        >
                          <p className="text-[11px] font-bold text-[#0f2c59]">
                            {q.id}. {q.question}
                          </p>
                          <p className="text-xs font-medium text-[#0070f3] mt-0.5 line-clamp-2">
                            {q.promptPrefix ? `"Online education would be much better if ${displayVal}"` : displayVal}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Action Buttons */}
          <div className="w-full mt-4 flex items-center gap-2.5">
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => router.push("/questions/10")}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-full text-xs sm:text-sm font-bold text-[#0f2c59] bg-white/95 hover:bg-white border border-sky-100 option-soft-shadow cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 stroke-[2.5]" />
              <span>Edit</span>
            </motion.button>

            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleStartOver}
              className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-[#0070f3] to-[#0051d4] hover:from-[#0060df] hover:to-[#0041b8] shadow-[0_12px_28px_-4px_rgba(0,112,243,0.4)] cursor-pointer"
            >
              <RotateCcw className="w-4 h-4 stroke-[2.4]" />
              <span>Register Another Student</span>
            </motion.button>
          </div>

          {/* Dual Mascot Celebration Stage (uses the remaining 2 images in quections-images) */}
          <div className="relative mt-4 flex items-end justify-center gap-1 sm:gap-2 min-h-[165px] sm:min-h-[195px] w-full pb-2">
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
              className="relative z-10 h-[155px] sm:h-[185px] w-auto object-contain object-bottom drop-shadow-[0_14px_22px_rgba(15,44,89,0.22)] select-none pointer-events-none"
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
              className="relative z-10 h-[155px] sm:h-[185px] w-auto object-contain object-bottom drop-shadow-[0_14px_22px_rgba(15,44,89,0.22)] select-none pointer-events-none"
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
