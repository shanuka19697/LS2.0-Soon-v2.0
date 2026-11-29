"use client";

import React, { useEffect, useLayoutEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  MessageSquareText,
  ListChecks,
} from "lucide-react";
import { SURVEY_QUESTIONS } from "@/data/questions";
import { useSurvey } from "@/context/SurveyContext";
import { LearnSteerLogo } from "@/components/LearnSteerLogo";
import { markSplashSeen } from "@/components/SplashScreen";

interface QuestionCardProps {
  step: number;
}

export function QuestionCard({ step }: QuestionCardProps) {
  const router = useRouter();
  const {
    registration,
    answers,
    q5OtherDetail,
    isHydrated,
    setAnswer,
    setQ5OtherDetail,
  } = useSurvey();

  const totalSteps = SURVEY_QUESTIONS.length;
  const question = SURVEY_QUESTIONS[step - 1] ?? SURVEY_QUESTIONS[0];

  const [validationError, setValidationError] = useState("");
  const [missingRegistration, setMissingRegistration] = useState(false);
  const [shakeKey, setShakeKey] = useState(0);
  const [isNavigating, setIsNavigating] = useState(false);

  const currentAnswer = isHydrated ? answers[question.id] ?? "" : "";
  const backHref = step <= 1 ? "/" : `/questions/${step - 1}`;

  // Reset transient navigation lock synchronously when Next.js Activity hides this page
  useLayoutEffect(() => {
    return () => {
      setIsNavigating(false);
      setValidationError("");
      setMissingRegistration(false);
    };
  }, [step]);

  // Mark splash as seen if user entered directly on a question route, and prefetch adjacent routes
  useEffect(() => {
    markSplashSeen();
    if (step < totalSteps) {
      router.prefetch(`/questions/${step + 1}`);
    } else {
      router.prefetch("/questions/complete");
    }
    router.prefetch(backHref);
  }, [step, totalSteps, backHref, router]);

  const handleSelectChoice = (value: string) => {
    setAnswer(question.id, value);
    if (validationError) setValidationError("");
  };

  const handleTextChange = (value: string) => {
    setAnswer(question.id, value);
    if (validationError && value.trim().length > 0) {
      setValidationError("");
    }
  };

  const handleNext = async (e: React.FormEvent) => {
    e.preventDefault();
    setMissingRegistration(false);

    if (!currentAnswer.trim()) {
      setValidationError(
        question.type === "choice"
          ? "Please choose an option to continue."
          : "Please enter a brief response to continue."
      );
      setShakeKey((k) => k + 1);
      return;
    }

    if (step < totalSteps) {
      setIsNavigating(true);
      router.push(`/questions/${step + 1}`);
      return;
    }

    // Final step (Q10): verify registration details & all 10 answers, then store in Google Spreadsheet
    if (
      !registration.fullName.trim() ||
      !registration.email.trim() ||
      !registration.phone.trim() ||
      !registration.stream.trim()
    ) {
      setMissingRegistration(true);
      setValidationError("Please complete your registration details first.");
      setShakeKey((k) => k + 1);
      return;
    }

    setIsNavigating(true);
    setValidationError("");

    try {
      const response = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          registration,
          answers,
          q5OtherDetail,
        }),
      });

      const result = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        code?: string;
        missingQuestion?: number;
        error?: string;
      };

      if (!response.ok || !result.ok) {
        setIsNavigating(false);
        if (result.code === "MISSING_REGISTRATION") {
          setMissingRegistration(true);
        }
        setValidationError(
          result.error ||
            "Could not save your response to Google Sheets. Please try again."
        );
        setShakeKey((k) => k + 1);
        return;
      }

      router.push("/questions/complete");
    } catch {
      setIsNavigating(false);
      setValidationError(
        "Network error while submitting your survey. Please check your connection and retry."
      );
      setShakeKey((k) => k + 1);
    }
  };

  const progressPercent = Math.round((step / totalSteps) * 100);
  const firstName = registration.fullName
    ? registration.fullName.trim().split(/\s+/)[0]
    : "";

  const TypeIcon =
    question.type === "choice"
      ? ListChecks
      : question.type === "sentence-completion"
      ? Sparkles
      : MessageSquareText;

  return (
    <div className="relative w-full max-w-[465px] sm:max-w-[500px] mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.985 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
        className="relative rounded-[36px] sm:rounded-[40px] overflow-hidden card-elevated-shadow border border-white/90 bg-white"
      >
        {/* Clean Blue Wave Card Background matching Registration Theme */}
        <img
          src="/images/question-card-bg.png"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none select-none z-0"
        />

        {/* Subtle bright veil over middle zone for crisp readability while keeping waves rich */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none z-0 bg-gradient-to-b from-white/30 via-white/50 to-transparent"
        />

        {/* Card Foreground Content */}
        <div className="relative z-10 flex flex-col px-6 sm:px-9 pt-6 sm:pt-7 pb-0">
          {/* Top Bar: Learn-Steer Brand Logo + Student Greeting Badge */}
          <div className="flex flex-col items-center gap-3 mb-4 sm:mb-5">
            <LearnSteerLogo />

            <div className="w-full flex items-center justify-between gap-2 pt-1">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm border border-sky-100/90 shadow-xs">
                <span className="w-2 h-2 rounded-full bg-[#0070f3] animate-pulse" />
                <span className="text-[11px] sm:text-xs font-bold text-[#0f2c59] tracking-tight">
                  Question {step}{" "}
                  <span className="text-slate-400 font-semibold">
                    of {totalSteps}
                  </span>
                </span>
              </div>

              {firstName ? (
                <span className="text-[11px] sm:text-xs font-semibold text-slate-500 bg-white/80 backdrop-blur-sm px-3 py-1 rounded-full border border-sky-100/70 truncate max-w-[160px]">
                  Hi, <strong className="text-[#0f2c59]">{firstName}</strong>
                </span>
              ) : (
                <span className="text-[11px] sm:text-xs font-bold text-[#0070f3] bg-sky-50/90 px-2.5 py-1 rounded-full border border-sky-100">
                  {progressPercent}%
                </span>
              )}
            </div>

            {/* Smooth Animated Progress Bar + Clickable Numbered Step Badges */}
            <div className="w-full space-y-2.5">
              <div className="w-full h-2 rounded-full bg-sky-100/90 overflow-hidden shadow-[inset_0_1px_2px_rgba(15,44,89,0.06)]">
                <motion.div
                  initial={{
                    width: `${Math.max(5, ((step - 1) / totalSteps) * 100)}%`,
                  }}
                  animate={{ width: `${progressPercent}%` }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="h-full rounded-full bg-gradient-to-r from-[#0ea5e9] via-[#0070f3] to-[#2563eb] shadow-[0_0_10px_rgba(0,112,243,0.45)]"
                />
              </div>

              {/* Numbered step badges so users can jump back to edit any visited or answered question */}
              <div className="grid grid-cols-10 gap-1 sm:gap-1.5">
                {SURVEY_QUESTIONS.map((q) => {
                  const isCurrent = q.id === step;
                  const isAnswered =
                    isHydrated && Boolean((answers[q.id] ?? "").trim());
                  const canJump = isAnswered || q.id < step;

                  if (canJump && !isCurrent) {
                    return (
                      <Link
                        key={q.id}
                        href={`/questions/${q.id}`}
                        aria-label={`Edit Question ${q.id}`}
                        title={`Go to Question ${q.id}`}
                        className="h-6 sm:h-7 rounded-lg flex items-center justify-center text-[10px] sm:text-[11px] font-bold bg-sky-100/95 hover:bg-sky-200 text-[#0f2c59] border border-sky-200/80 transition-all shadow-2xs"
                      >
                        {q.id}
                      </Link>
                    );
                  }

                  return (
                    <span
                      key={q.id}
                      aria-current={isCurrent ? "step" : undefined}
                      className={`h-6 sm:h-7 rounded-lg flex items-center justify-center text-[10px] sm:text-[11px] font-bold transition-all ${
                        isCurrent
                          ? "bg-[#0070f3] text-white shadow-[0_4px_10px_rgba(0,112,243,0.35)]"
                          : "bg-white/75 text-slate-400 border border-slate-200/70"
                      }`}
                    >
                      {q.id}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Question Body & Form */}
          <form onSubmit={handleNext} className="flex flex-col">
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-4"
              >
                {/* Question Badge + Prompt */}
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-sky-50/95 border border-sky-100 text-[#0070f3] text-[11px] font-bold tracking-wide uppercase">
                    <TypeIcon className="w-3.5 h-3.5 stroke-[2.4]" />
                    <span>{question.typeLabel}</span>
                  </div>

                  <h1 className="text-[19px] sm:text-[22px] font-extrabold text-[#0f2c59] leading-[1.32] tracking-[-0.02em]">
                    <span className="text-[#0070f3] mr-1.5">{step}.</span>
                    {question.question}
                  </h1>

                  {question.promptPrefix && (
                    <div className="rounded-2xl bg-gradient-to-r from-sky-50/95 to-blue-50/80 border border-sky-200/70 px-4 py-2.5 text-sm sm:text-[15px] font-bold italic text-[#0f2c59] shadow-xs">
                      &ldquo;{question.promptPrefix}&rdquo;
                    </div>
                  )}
                </div>

                {/* Answer Controls with Shake Animation on Validation Error */}
                <motion.div
                  key={shakeKey}
                  animate={
                    shakeKey > 0 ? { x: [0, -6, 6, -4, 4, 0] } : { x: 0 }
                  }
                  transition={{ duration: 0.35 }}
                >
                  {question.type === "choice" && question.options ? (
                    <div className="space-y-2.5">
                      <div
                        className={
                          question.columns === 2
                            ? "grid grid-cols-2 gap-2.5 sm:gap-3"
                            : "grid grid-cols-1 gap-2.5"
                        }
                      >
                        {question.options.map((opt, idx) => {
                          const isSelected = currentAnswer === opt.value;
                          return (
                            <motion.button
                              key={opt.value}
                              type="button"
                              initial={{ opacity: 0, y: 6 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{
                                duration: 0.25,
                                delay: idx * 0.035,
                              }}
                              whileHover={{ y: -2 }}
                              whileTap={{ scale: 0.98 }}
                              onClick={() => handleSelectChoice(opt.value)}
                              className={`group relative flex items-center justify-between gap-2.5 w-full text-left px-3.5 sm:px-4 py-3 sm:py-3.5 rounded-2xl border transition-all duration-200 cursor-pointer ${
                                isSelected
                                  ? "bg-gradient-to-br from-[#eff7ff] to-[#dfeeff] border-[#0070f3] option-active-shadow"
                                  : "bg-white/95 hover:bg-white border-sky-100/90 hover:border-sky-300 option-soft-shadow"
                              }`}
                            >
                              <span
                                className={`text-xs sm:text-[14px] font-bold leading-snug ${
                                  isSelected
                                    ? "text-[#0b2545]"
                                    : "text-slate-700 group-hover:text-[#0f2c59]"
                                }`}
                              >
                                {opt.label}
                              </span>

                              <span
                                className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 transition-all duration-200 ${
                                  isSelected
                                    ? "bg-[#0070f3] text-white scale-105 shadow-[0_2px_8px_rgba(0,112,243,0.4)]"
                                    : "border-2 border-slate-200 group-hover:border-sky-300 bg-white"
                                }`}
                              >
                                {isSelected && (
                                  <Check className="w-3 h-3 stroke-[3]" />
                                )}
                              </span>
                            </motion.button>
                          );
                        })}
                      </div>

                      {/* Optional specify box when "Other" is selected on Question 5 */}
                      <AnimatePresence>
                        {question.allowOtherDetail &&
                          currentAnswer === "Other" && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.2 }}
                              className="overflow-hidden pt-1"
                            >
                              <input
                                type="text"
                                value={q5OtherDetail}
                                onChange={(e) =>
                                  setQ5OtherDetail(e.target.value)
                                }
                                placeholder="Please specify resource type (optional)..."
                                className="w-full px-4 py-2.5 bg-white/95 border border-sky-200 focus:border-[#0070f3] focus:ring-4 focus:ring-sky-100/80 rounded-xl text-slate-800 text-xs sm:text-sm font-medium placeholder-slate-400 outline-none shadow-xs"
                              />
                            </motion.div>
                          )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <div className="space-y-1.5">
                      <textarea
                        rows={4}
                        value={currentAnswer}
                        onChange={(e) => handleTextChange(e.target.value)}
                        placeholder={question.placeholder}
                        className="w-full px-4 py-3.5 bg-white/95 border border-sky-100/90 shadow-[inset_0_1px_3px_rgba(15,44,89,0.03),0_4px_14px_rgba(2,132,199,0.06)] focus:bg-white focus:border-[#0070f3] focus:ring-4 focus:ring-sky-100/85 rounded-2xl text-slate-800 text-sm sm:text-[15px] font-medium leading-relaxed placeholder-slate-400 outline-none resize-none"
                      />
                      <div className="flex items-center justify-between px-1 text-[11px] font-medium text-slate-400">
                        <span>Your feedback shapes Learn-Steer 2.0</span>
                        <span>{currentAnswer.length} chars</span>
                      </div>
                    </div>
                  )}
                </motion.div>

                {/* Inline Validation / Submission Error Hint */}
                <AnimatePresence>
                  {validationError && (
                    <motion.div
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      className="flex flex-col gap-1.5 px-3.5 py-2.5 rounded-xl bg-rose-50/95 border border-rose-200/80 text-rose-600 text-xs font-semibold shadow-xs"
                    >
                      <div className="flex items-start gap-1.5">
                        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                        <span>{validationError}</span>
                      </div>
                      {missingRegistration && (
                        <Link
                          href="/"
                          className="inline-flex items-center gap-1 self-start text-[11px] font-bold text-[#0070f3] underline hover:text-[#0051d4] pl-5"
                        >
                          Go back to fill registration details &rarr;
                        </Link>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </AnimatePresence>

            {/* Navigation Buttons */}
            <div className="mt-5 flex items-center gap-3">
              <Link
                href={backHref}
                className="inline-flex items-center justify-center gap-1.5 px-4 sm:px-5 py-3 sm:py-3.5 rounded-full font-bold text-xs sm:text-sm text-[#0f2c59] bg-white/95 hover:bg-white border border-sky-100/90 option-soft-shadow transition-all hover:scale-[1.02] active:scale-[0.97] shrink-0"
              >
                <ArrowLeft className="w-4 h-4 stroke-[2.5]" />
                <span>{step === 1 ? "Details" : "Back"}</span>
              </Link>

              <motion.button
                type="submit"
                disabled={isNavigating}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex-1 inline-flex items-center justify-center gap-2 py-3 sm:py-3.5 px-6 rounded-full font-bold text-sm sm:text-base text-white bg-gradient-to-r from-[#0070f3] to-[#0051d4] hover:from-[#0060df] hover:to-[#0041b8] shadow-[0_12px_28px_-4px_rgba(0,112,243,0.42)] transition-all duration-200 disabled:opacity-60 cursor-pointer"
              >
                {step < totalSteps ? (
                  <>
                    <span>Next Question</span>
                    <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.5]" />
                  </>
                ) : isNavigating ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Saving Submission...</span>
                  </span>
                ) : (
                  <>
                    <span>Complete Survey</span>
                    <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.5]" />
                  </>
                )}
              </motion.button>
            </div>
          </form>

          {/* Dedicated Character Mascot Stage on the Blue Wave */}
          <div className="relative mt-4 sm:mt-5 flex justify-center items-end min-h-[180px] sm:min-h-[210px] pb-2">
            {/* Luminous studio spotlight aura behind character */}
            <div
              aria-hidden="true"
              className="absolute bottom-4 w-44 h-28 rounded-full bg-white/45 blur-2xl pointer-events-none"
            />
            <AnimatePresence mode="wait">
              <motion.div
                key={question.image}
                initial={{ opacity: 0, y: 18, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.96 }}
                transition={{ type: "spring", stiffness: 220, damping: 20 }}
                className="relative z-10 flex justify-center items-end"
              >
                <motion.img
                  src={question.image}
                  alt={question.imageAlt}
                  animate={{ y: [0, -5, 0] }}
                  transition={{
                    repeat: Infinity,
                    duration: 4.2,
                    ease: "easeInOut",
                  }}
                  className="h-[180px] sm:h-[210px] w-auto object-contain object-bottom drop-shadow-[0_14px_24px_rgba(15,44,89,0.22)] select-none pointer-events-none"
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
