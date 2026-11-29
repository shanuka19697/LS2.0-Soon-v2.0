"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  User,
  Mail,
  Phone,
  GraduationCap,
  ArrowRight,
  ChevronDown,
} from "lucide-react";
import { useSurvey, type RegistrationDetails } from "@/context/SurveyContext";
import { LearnSteerLogo } from "./LearnSteerLogo";

interface RegistrationFormProps {
  cardImage?: string;
}

export function RegistrationForm({
  cardImage = "/images/card-frame.png",
}: RegistrationFormProps) {
  const router = useRouter();
  const { registration, setRegistration } = useSurvey();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Reset transient submitting state synchronously when Next.js Activity hides this route
  useLayoutEffect(() => {
    return () => {
      if (navTimerRef.current) {
        clearTimeout(navTimerRef.current);
        navTimerRef.current = null;
      }
      setIsSubmitting(false);
    };
  }, []);

  // Prefetch Question 1 for instant transition upon registration
  useEffect(() => {
    router.prefetch("/questions/1");
  }, [router]);

  const streams = [
    "Physical Science (Combined Maths)",
    "Biological Science (Bio)",
    "Commerce",
    "Technology (Engineering / Biosystems)",
    "Arts",
    "Other",
  ];

  const updateField = (field: keyof RegistrationDetails, value: string) => {
    setRegistration({
      ...registration,
      [field]: value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !registration.fullName.trim() ||
      !registration.email.trim() ||
      !registration.phone.trim() ||
      !registration.stream
    ) {
      return;
    }

    setIsSubmitting(true);

    setRegistration({
      fullName: registration.fullName.trim(),
      email: registration.email.trim(),
      phone: registration.phone.trim(),
      stream: registration.stream,
    });

    if (navTimerRef.current) {
      clearTimeout(navTimerRef.current);
    }
    navTimerRef.current = setTimeout(() => {
      navTimerRef.current = null;
      setIsSubmitting(false);
      router.push("/questions/1");
    }, 280);
  };

  return (
    <div className="relative w-full max-w-[440px] sm:max-w-[480px] mx-auto">
      {/* Outer Card locked to card-frame.png natural aspect ratio (576:968)
          so character positions and clear middle corridor never drift across screen sizes */}
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full aspect-[576/968] rounded-[34px] sm:rounded-[40px] overflow-hidden card-elevated-shadow border border-sky-100/70 bg-white"
      >
        {/* Background Artwork containing:
            - Left boy peeking seamlessly (x <= 23.1%)
            - Right girl peeking seamlessly (x >= 78.0%)
            - Bottom students pointing up (y >= 70.0%)
            - Top-left & bottom blue waves
        */}
        <img
          src={cardImage}
          alt="Learn-Steer Card Frame"
          className="absolute inset-0 w-full h-full object-fill pointer-events-none select-none z-0"
        />

        {/* Content positioned strictly inside the character-free central zone:
            - Horizontal: left=23.5% .. right=77.5% (54% width, clears left boy & right girl)
            - Vertical: top=4.5% .. bottom=32% (ends at 68% height, clearing bottom student crowd at 70%) */}
        <div className="absolute inset-x-0 top-[4.5%] bottom-[32%] z-10 flex flex-col items-center">
          {/* Top Brand Logo Capsule */}
          <div className="mb-1.5 sm:mb-4 px-4 flex justify-center shrink-0">
            <LearnSteerLogo className="scale-[0.80] sm:scale-[0.92] origin-top" />
          </div>

          {/* Registration Form constrained inside the exact safe central corridor */}
          <div className="w-full pl-[23.5%] pr-[22.5%] flex-1 flex flex-col justify-center">
            <motion.form
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              onSubmit={handleSubmit}
              className="space-y-1.5 sm:space-y-2.5"
            >
              {/* Field 1: Full Name */}
              <div>
                <label className="flex items-center gap-1.5 text-[#0f2c59] font-bold text-[11px] sm:text-[13px] mb-0.5 sm:mb-1 text-left">
                  <User className="w-3.5 h-3.5 text-[#0f2c59] stroke-[2.5] shrink-0" />
                  <span>Full Name</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Enter your full name"
                  value={registration.fullName}
                  onChange={(e) => updateField("fullName", e.target.value)}
                  className="w-full px-3 sm:px-3.5 py-1.5 sm:py-2.5 bg-white/95 border border-sky-100/90 shadow-[inset_0_1px_2px_rgba(0,0,0,0.02),0_2px_8px_rgba(2,132,199,0.05)] focus:bg-white focus:border-sky-500 focus:ring-3 focus:ring-sky-100/80 rounded-xl sm:rounded-2xl text-slate-800 text-[11px] sm:text-[13px] font-medium placeholder-slate-400 outline-none transition-all"
                />
              </div>

              {/* Field 2: Email */}
              <div>
                <label className="flex items-center gap-1.5 text-[#0f2c59] font-bold text-[11px] sm:text-[13px] mb-0.5 sm:mb-1 text-left">
                  <Mail className="w-3.5 h-3.5 text-[#0f2c59] stroke-[2.5] shrink-0" />
                  <span>Email</span>
                </label>
                <input
                  type="email"
                  required
                  placeholder="Enter your email address"
                  value={registration.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  className="w-full px-3 sm:px-3.5 py-1.5 sm:py-2.5 bg-white/95 border border-sky-100/90 shadow-[inset_0_1px_2px_rgba(0,0,0,0.02),0_2px_8px_rgba(2,132,199,0.05)] focus:bg-white focus:border-sky-500 focus:ring-3 focus:ring-sky-100/80 rounded-xl sm:rounded-2xl text-slate-800 text-[11px] sm:text-[13px] font-medium placeholder-slate-400 outline-none transition-all"
                />
              </div>

              {/* Field 3: Phone Number */}
              <div>
                <label className="flex items-center gap-1.5 text-[#0f2c59] font-bold text-[11px] sm:text-[13px] mb-0.5 sm:mb-1 text-left">
                  <Phone className="w-3.5 h-3.5 text-[#0f2c59] stroke-[2.5] shrink-0" />
                  <span>Phone Number</span>
                </label>
                <input
                  type="tel"
                  required
                  placeholder="Enter your phone number"
                  value={registration.phone}
                  onChange={(e) => updateField("phone", e.target.value)}
                  className="w-full px-3 sm:px-3.5 py-1.5 sm:py-2.5 bg-white/95 border border-sky-100/90 shadow-[inset_0_1px_2px_rgba(0,0,0,0.02),0_2px_8px_rgba(2,132,199,0.05)] focus:bg-white focus:border-sky-500 focus:ring-3 focus:ring-sky-100/80 rounded-xl sm:rounded-2xl text-slate-800 text-[11px] sm:text-[13px] font-medium placeholder-slate-400 outline-none transition-all"
                />
              </div>

              {/* Field 4: Stream */}
              <div>
                <label className="flex items-center gap-1.5 text-[#0f2c59] font-bold text-[11px] sm:text-[13px] mb-0.5 sm:mb-1 text-left">
                  <GraduationCap className="w-3.5 h-3.5 text-[#0f2c59] stroke-[2.5] shrink-0" />
                  <span>Stream</span>
                </label>
                <div className="relative">
                  <select
                    required
                    value={registration.stream}
                    onChange={(e) => updateField("stream", e.target.value)}
                    className="w-full pl-3 sm:pl-3.5 pr-8 py-1.5 sm:py-2.5 bg-white/95 border border-sky-100/90 shadow-[inset_0_1px_2px_rgba(0,0,0,0.02),0_2px_8px_rgba(2,132,199,0.05)] focus:bg-white focus:border-sky-500 focus:ring-3 focus:ring-sky-100/80 rounded-xl sm:rounded-2xl text-slate-800 text-[11px] sm:text-[13px] font-medium outline-none transition-all appearance-none cursor-pointer truncate"
                  >
                    <option value="" disabled>
                      Select your stream
                    </option>
                    {streams.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">
                    <ChevronDown className="w-3.5 h-3.5 stroke-[2.5]" />
                  </div>
                </div>
              </div>

              {/* Submit Button: "Register →" transitions to Question 1 */}
              <div className="pt-1 sm:pt-2">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-1.5 py-2 sm:py-3 px-5 rounded-full font-bold text-xs sm:text-sm text-white bg-gradient-to-r from-[#0070f3] to-[#0051d4] hover:from-[#0060df] hover:to-[#0041b8] shadow-[0_12px_28px_-4px_rgba(0,112,243,0.38)] transition-all duration-300 disabled:opacity-60 cursor-pointer"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Starting Survey...
                    </span>
                  ) : (
                    <>
                      <span>Register</span>
                      <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                    </>
                  )}
                </motion.button>
              </div>
            </motion.form>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
