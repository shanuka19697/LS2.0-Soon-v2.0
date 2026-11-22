"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  User,
  Mail,
  Phone,
  GraduationCap,
  ArrowRight,
  ChevronDown,
  CheckCircle2,
  RotateCcw,
} from "lucide-react";
import confetti from "canvas-confetti";
import { LearnSteerLogo } from "./LearnSteerLogo";

interface RegistrationFormProps {
  bottomImage?: string | null;
}

export function RegistrationForm({
  bottomImage = "/images/bottom-students.png",
}: RegistrationFormProps) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    stream: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [regId, setRegId] = useState("");

  const streams = [
    "Physical Science (Combined Maths)",
    "Biological Science (Bio)",
    "Commerce",
    "Technology (Engineering / Biosystems)",
    "Arts",
    "Other",
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.phone || !formData.stream) {
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      const generatedId = "LS-" + Math.floor(100000 + Math.random() * 900000);
      setRegId(generatedId);

      // Trigger Confetti fireworks
      confetti({
        particleCount: 90,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#0070f3", "#38bdf8", "#0ea5e9", "#6366f1"],
      });
    }, 700);
  };

  const handleReset = () => {
    setFormData({ fullName: "", email: "", phone: "", stream: "" });
    setIsSuccess(false);
  };

  return (
    <div className="relative w-full max-w-[440px] sm:max-w-[460px] mx-auto">
      {/* Outer Card */}
      <motion.div
        initial={{ opacity: 0, y: 25, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative bg-white rounded-[32px] sm:rounded-[38px] p-6 sm:p-8 shadow-[0_20px_60px_-15px_rgba(2,132,199,0.22),0_4px_25px_rgba(0,0,0,0.06)] border border-sky-100/60 z-10 overflow-hidden pb-48 sm:pb-52"
      >
        {/* Blue Wave Background inside the Card */}
        <div
          className="absolute inset-0 pointer-events-none opacity-85"
          style={{
            backgroundImage: "url('/images/blue-wave-background.png')",
            backgroundSize: "cover",
            backgroundPosition: "center bottom",
          }}
        />

        {/* Soft White Gradient Layer for readability — fades to transparent at bottom to show blue wave */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/97 via-white/95 to-white/5 pointer-events-none" />

        {/* Decorative blue corner accents (like the reference) */}
        <div className="absolute top-0 left-0 w-20 h-20 pointer-events-none">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-sky-400/15 to-transparent rounded-tl-[32px]" />
        </div>
        <div className="absolute top-0 right-0 w-16 h-16 pointer-events-none">
          <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-blue-400/10 to-transparent rounded-tr-[32px]" />
        </div>

        {/* Top Header with Learn-Steer Capsule Logo */}
        <div className="relative z-10 flex justify-center mb-6">
          <LearnSteerLogo />
        </div>

        <AnimatePresence mode="wait">
          {!isSuccess ? (
            <motion.form
              key="registration-form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -10 }}
              onSubmit={handleSubmit}
              className="relative z-10 space-y-4"
            >
              {/* Field 1: Full Name */}
              <div>
                <label className="flex items-center gap-2 text-[#0f2c59] font-bold text-sm mb-1.5 text-left">
                  <User className="w-4 h-4 text-[#0f2c59] stroke-[2.5]" />
                  <span>Full Name</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={(e) =>
                    setFormData({ ...formData, fullName: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-white/95 border border-sky-100/90 shadow-[inset_0_1px_2px_rgba(0,0,0,0.02),0_2px_8px_rgba(2,132,199,0.04)] focus:bg-white focus:border-sky-500 focus:ring-4 focus:ring-sky-100/80 rounded-2xl text-slate-800 text-sm font-medium placeholder-slate-400 outline-none transition-all"
                />
              </div>

              {/* Field 2: Email */}
              <div>
                <label className="flex items-center gap-2 text-[#0f2c59] font-bold text-sm mb-1.5 text-left">
                  <Mail className="w-4 h-4 text-[#0f2c59] stroke-[2.5]" />
                  <span>Email</span>
                </label>
                <input
                  type="email"
                  required
                  placeholder="Enter your email address"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-white/95 border border-sky-100/90 shadow-[inset_0_1px_2px_rgba(0,0,0,0.02),0_2px_8px_rgba(2,132,199,0.04)] focus:bg-white focus:border-sky-500 focus:ring-4 focus:ring-sky-100/80 rounded-2xl text-slate-800 text-sm font-medium placeholder-slate-400 outline-none transition-all"
                />
              </div>

              {/* Field 3: Phone Number */}
              <div>
                <label className="flex items-center gap-2 text-[#0f2c59] font-bold text-sm mb-1.5 text-left">
                  <Phone className="w-4 h-4 text-[#0f2c59] stroke-[2.5]" />
                  <span>Phone Number</span>
                </label>
                <input
                  type="tel"
                  required
                  placeholder="Enter your phone number"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-white/95 border border-sky-100/90 shadow-[inset_0_1px_2px_rgba(0,0,0,0.02),0_2px_8px_rgba(2,132,199,0.04)] focus:bg-white focus:border-sky-500 focus:ring-4 focus:ring-sky-100/80 rounded-2xl text-slate-800 text-sm font-medium placeholder-slate-400 outline-none transition-all"
                />
              </div>

              {/* Field 4: Stream */}
              <div>
                <label className="flex items-center gap-2 text-[#0f2c59] font-bold text-sm mb-1.5 text-left">
                  <GraduationCap className="w-4 h-4 text-[#0f2c59] stroke-[2.5]" />
                  <span>Stream</span>
                </label>
                <div className="relative">
                  <select
                    required
                    value={formData.stream}
                    onChange={(e) =>
                      setFormData({ ...formData, stream: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-white/95 border border-sky-100/90 shadow-[inset_0_1px_2px_rgba(0,0,0,0.02),0_2px_8px_rgba(2,132,199,0.04)] focus:bg-white focus:border-sky-500 focus:ring-4 focus:ring-sky-100/80 rounded-2xl text-slate-800 text-sm font-medium outline-none transition-all appearance-none cursor-pointer"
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

              {/* Submit Button: "Register →" */}
              <div className="pt-2">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-full font-bold text-base text-white bg-gradient-to-r from-[#0070f3] to-[#0051d4] hover:from-[#0060df] hover:to-[#0041b8] shadow-[0_10px_25px_rgba(0,112,243,0.35)] transition-all duration-300 disabled:opacity-50 cursor-pointer"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Registering...
                    </span>
                  ) : (
                    <>
                      <span>Register</span>
                      <ArrowRight className="w-5 h-5 stroke-[2.5]" />
                    </>
                  )}
                </motion.button>
              </div>
            </motion.form>
          ) : (
            /* Success Card */
            <motion.div
              key="success-screen"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 350, damping: 25 }}
              className="relative z-10 text-center py-4"
            >
              <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 mx-auto flex items-center justify-center mb-3 shadow-sm">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-black text-[#0f2c59] tracking-tight">
                Registration Confirmed!
              </h3>
              <p className="text-xs text-slate-500 mt-1 max-w-xs mx-auto">
                Welcome to Learn-Steer, <strong className="text-slate-800">{formData.fullName}</strong>.
              </p>

              {/* Ticket Details */}
              <div className="my-4 p-3.5 rounded-2xl bg-white/95 border border-sky-100 shadow-sm text-left space-y-1.5 text-xs">
                <div className="flex justify-between border-b border-slate-100 pb-1.5">
                  <span className="text-slate-500">Registration ID:</span>
                  <span className="font-mono font-bold text-[#0070f3]">{regId}</span>
                </div>
                <div className="flex justify-between border-b border-slate-100 pb-1.5">
                  <span className="text-slate-500">Stream:</span>
                  <span className="font-medium text-slate-800">{formData.stream}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Email:</span>
                  <span className="font-medium text-slate-800 truncate max-w-[170px]">{formData.email}</span>
                </div>
              </div>

              <button
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 bg-white/90 hover:bg-white border border-slate-200 transition-colors shadow-sm"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Register Another Student</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* BOTTOM STUDENTS: Anchored flush inside the card's bottom curve */}
        <div className="absolute bottom-0 left-0 right-0 pointer-events-none select-none z-20 flex justify-center overflow-hidden rounded-b-[32px] sm:rounded-b-[38px]">
          <motion.div
            initial={{ y: 25, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 80, damping: 15, delay: 0.25 }}
            className="w-full flex justify-center"
          >
            {bottomImage && (
              <img
                src={bottomImage}
                alt="Audience of Students"
                className="w-full h-auto object-cover object-top"
                style={{
                  maxHeight: "200px",
                }}
              />
            )}
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
