"use client";

import React, { useEffect, useState } from "react";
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

  const updateField = (
    field: keyof Omit<RegistrationDetails, "regId">,
    value: string
  ) => {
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

    const regId =
      registration.regId ||
      "LS-" + Math.floor(100000 + Math.random() * 900000);

    setRegistration({
      fullName: registration.fullName.trim(),
      email: registration.email.trim(),
      phone: registration.phone.trim(),
      stream: registration.stream,
      regId,
    });

    setTimeout(() => {
      router.push("/questions/1");
    }, 320);
  };

  return (
    <div className="relative w-full max-w-[440px] sm:max-w-[465px] mx-auto">
      {/* Outer Card with 3D shadow and rounded corners */}
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative rounded-[36px] sm:rounded-[40px] overflow-hidden card-elevated-shadow border border-sky-100/70"
      >
        {/* Background Artwork containing:
            - Left boy peeking seamlessly
            - Right girl peeking seamlessly
            - Bottom students pointing up
            - Top-left & bottom blue waves
            - Card background gradient
        */}
        <img
          src={cardImage}
          alt="Learn-Steer Card Frame"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none z-0"
        />

        {/* Content Container positioned over the pristine white area */}
        <div className="relative z-10 flex flex-col items-center pt-6 sm:pt-8 pb-56 sm:pb-64 px-8 sm:px-11">
          {/* Top Brand Logo Capsule */}
          <div className="mb-5 sm:mb-6">
            <LearnSteerLogo />
          </div>

          {/* Registration Form */}
          <div className="w-full max-w-[340px]">
            <motion.form
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              onSubmit={handleSubmit}
              className="space-y-3.5 sm:space-y-4"
            >
              {/* Field 1: Full Name */}
              <div>
                <label className="flex items-center gap-2 text-[#0f2c59] font-bold text-xs sm:text-sm mb-1 text-left">
                  <User className="w-4 h-4 text-[#0f2c59] stroke-[2.5]" />
                  <span>Full Name</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Enter your full name"
                  value={registration.fullName}
                  onChange={(e) => updateField("fullName", e.target.value)}
                  className="w-full px-4 py-2.5 sm:py-3 bg-white/95 border border-sky-100/90 shadow-[inset_0_1px_2px_rgba(0,0,0,0.02),0_2px_8px_rgba(2,132,199,0.04)] focus:bg-white focus:border-sky-500 focus:ring-4 focus:ring-sky-100/80 rounded-2xl text-slate-800 text-xs sm:text-sm font-medium placeholder-slate-400 outline-none transition-all"
                />
              </div>

              {/* Field 2: Email */}
              <div>
                <label className="flex items-center gap-2 text-[#0f2c59] font-bold text-xs sm:text-sm mb-1 text-left">
                  <Mail className="w-4 h-4 text-[#0f2c59] stroke-[2.5]" />
                  <span>Email</span>
                </label>
                <input
                  type="email"
                  required
                  placeholder="Enter your email address"
                  value={registration.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  className="w-full px-4 py-2.5 sm:py-3 bg-white/95 border border-sky-100/90 shadow-[inset_0_1px_2px_rgba(0,0,0,0.02),0_2px_8px_rgba(2,132,199,0.04)] focus:bg-white focus:border-sky-500 focus:ring-4 focus:ring-sky-100/80 rounded-2xl text-slate-800 text-xs sm:text-sm font-medium placeholder-slate-400 outline-none transition-all"
                />
              </div>

              {/* Field 3: Phone Number */}
              <div>
                <label className="flex items-center gap-2 text-[#0f2c59] font-bold text-xs sm:text-sm mb-1 text-left">
                  <Phone className="w-4 h-4 text-[#0f2c59] stroke-[2.5]" />
                  <span>Phone Number</span>
                </label>
                <input
                  type="tel"
                  required
                  placeholder="Enter your phone number"
                  value={registration.phone}
                  onChange={(e) => updateField("phone", e.target.value)}
                  className="w-full px-4 py-2.5 sm:py-3 bg-white/95 border border-sky-100/90 shadow-[inset_0_1px_2px_rgba(0,0,0,0.02),0_2px_8px_rgba(2,132,199,0.04)] focus:bg-white focus:border-sky-500 focus:ring-4 focus:ring-sky-100/80 rounded-2xl text-slate-800 text-xs sm:text-sm font-medium placeholder-slate-400 outline-none transition-all"
                />
              </div>

              {/* Field 4: Stream */}
              <div>
                <label className="flex items-center gap-2 text-[#0f2c59] font-bold text-xs sm:text-sm mb-1 text-left">
                  <GraduationCap className="w-4 h-4 text-[#0f2c59] stroke-[2.5]" />
                  <span>Stream</span>
                </label>
                <div className="relative">
                  <select
                    required
                    value={registration.stream}
                    onChange={(e) => updateField("stream", e.target.value)}
                    className="w-full px-4 py-2.5 sm:py-3 bg-white/95 border border-sky-100/90 shadow-[inset_0_1px_2px_rgba(0,0,0,0.02),0_2px_8px_rgba(2,132,199,0.04)] focus:bg-white focus:border-sky-500 focus:ring-4 focus:ring-sky-100/80 rounded-2xl text-slate-800 text-xs sm:text-sm font-medium outline-none transition-all appearance-none cursor-pointer"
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
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-500">
                    <ChevronDown className="w-4 h-4 stroke-[2.5]" />
                  </div>
                </div>
              </div>

              {/* Submit Button: "Register →" transitions to Question 1 */}
              <div className="pt-2">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 py-3 sm:py-3.5 px-6 rounded-full font-bold text-sm sm:text-base text-white bg-gradient-to-r from-[#0070f3] to-[#0051d4] hover:from-[#0060df] hover:to-[#0041b8] shadow-[0_12px_28px_-4px_rgba(0,112,243,0.38)] transition-all duration-300 disabled:opacity-60 cursor-pointer"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Starting Survey...
                    </span>
                  ) : (
                    <>
                      <span>Register</span>
                      <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.5]" />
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
