"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  User,
  Mail,
  Phone,
  GraduationCap,
  Send,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  RotateCcw,
} from "lucide-react";
import confetti from "canvas-confetti";
import { LearnSteerLogo } from "./LearnSteerLogo";

export function RegistrationForm() {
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

      // Trigger Confetti
      confetti({
        particleCount: 90,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#0284c7", "#38bdf8", "#0ea5e9", "#6366f1"],
      });
    }, 700);
  };

  const handleReset = () => {
    setFormData({ fullName: "", email: "", phone: "", stream: "" });
    setIsSuccess(false);
  };

  return (
    <div className="relative w-full max-w-md mx-auto">
      {/* Outer Card - Pure White Theme */}
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative bg-white rounded-3xl p-7 sm:p-9 shadow-[0_25px_60px_rgba(15,23,42,0.14)] border border-slate-200/90 z-10 pb-20 sm:pb-24"
      >
        {/* Top Header with Learn-Steer Logo */}
        <div className="text-center mb-8">
          <LearnSteerLogo className="mb-2 justify-center" />
          <p className="text-xs text-slate-500 font-medium">
            Student Registration Portal &bull; LS 2.0
          </p>
        </div>

        <AnimatePresence mode="wait">
          {!isSuccess ? (
            <motion.form
              key="registration-form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -10 }}
              onSubmit={handleSubmit}
              className="space-y-5"
            >
              {/* Field 1: Full Name */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5 text-left">
                  Full Name
                </label>
                <div className="relative flex items-center group">
                  <div className="absolute left-3.5 text-slate-400 group-focus-within:text-sky-600 transition-colors">
                    <User className="w-5 h-5" />
                  </div>
                  <input
                    type="text"
                    required
                    placeholder="Enter your full name"
                    value={formData.fullName}
                    onChange={(e) =>
                      setFormData({ ...formData, fullName: e.target.value })
                    }
                    className="w-full pl-11 pr-4 py-3 bg-slate-50/80 hover:bg-slate-50 focus:bg-white border border-slate-200 focus:border-sky-500 focus:ring-4 focus:ring-sky-100 rounded-2xl text-slate-800 text-sm font-medium placeholder-slate-400 outline-none transition-all"
                  />
                </div>
              </div>

              {/* Field 2: Email */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5 text-left">
                  Email
                </label>
                <div className="relative flex items-center group">
                  <div className="absolute left-3.5 text-slate-400 group-focus-within:text-sky-600 transition-colors">
                    <Mail className="w-5 h-5" />
                  </div>
                  <input
                    type="email"
                    required
                    placeholder="name@example.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full pl-11 pr-4 py-3 bg-slate-50/80 hover:bg-slate-50 focus:bg-white border border-slate-200 focus:border-sky-500 focus:ring-4 focus:ring-sky-100 rounded-2xl text-slate-800 text-sm font-medium placeholder-slate-400 outline-none transition-all"
                  />
                </div>
              </div>

              {/* Field 3: Phone Number */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5 text-left">
                  Phone Number
                </label>
                <div className="relative flex items-center group">
                  <div className="absolute left-3.5 text-slate-400 group-focus-within:text-sky-600 transition-colors">
                    <Phone className="w-5 h-5" />
                  </div>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 077 123 4567"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    className="w-full pl-11 pr-4 py-3 bg-slate-50/80 hover:bg-slate-50 focus:bg-white border border-slate-200 focus:border-sky-500 focus:ring-4 focus:ring-sky-100 rounded-2xl text-slate-800 text-sm font-medium placeholder-slate-400 outline-none transition-all"
                  />
                </div>
              </div>

              {/* Field 4: Stream */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5 text-left">
                  Stream
                </label>
                <div className="relative flex items-center group">
                  <div className="absolute left-3.5 text-slate-400 group-focus-within:text-sky-600 transition-colors pointer-events-none">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <select
                    required
                    value={formData.stream}
                    onChange={(e) =>
                      setFormData({ ...formData, stream: e.target.value })
                    }
                    className="w-full pl-11 pr-8 py-3 bg-slate-50/80 hover:bg-slate-50 focus:bg-white border border-slate-200 focus:border-sky-500 focus:ring-4 focus:ring-sky-100 rounded-2xl text-slate-800 text-sm font-medium outline-none transition-all appearance-none cursor-pointer"
                  >
                    <option value="" disabled>
                      Select your stream...
                    </option>
                    {streams.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                  <div className="absolute right-3.5 text-slate-400 pointer-events-none text-xs">
                    ▼
                  </div>
                </div>
              </div>

              {/* Submit Button with Framer Motion */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={isSubmitting}
                className="w-full mt-4 flex items-center justify-center gap-2 py-3.5 px-6 rounded-2xl font-bold text-sm text-white bg-gradient-to-r from-sky-500 via-sky-600 to-blue-600 hover:from-sky-400 hover:to-blue-500 shadow-lg shadow-sky-500/25 transition-all duration-300 disabled:opacity-50 cursor-pointer"
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Registering...
                  </span>
                ) : (
                  <>
                    <span>Submit Registration</span>
                    <Send className="w-4 h-4" />
                  </>
                )}
              </motion.button>
            </motion.form>
          ) : (
            /* Success Card */
            <motion.div
              key="success-screen"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 350, damping: 25 }}
              className="text-center py-6"
            >
              <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 mx-auto flex items-center justify-center mb-4 shadow-sm">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-black text-slate-800 tracking-tight">
                Registration Confirmed!
              </h3>
              <p className="text-sm text-slate-500 mt-1 max-w-xs mx-auto">
                Welcome to Learn-Steer 2.0, <strong className="text-slate-800">{formData.fullName}</strong>.
              </p>

              {/* Ticket Details */}
              <div className="my-6 p-4 rounded-2xl bg-slate-50 border border-slate-200 text-left space-y-2 text-xs">
                <div className="flex justify-between border-b border-slate-200/80 pb-2">
                  <span className="text-slate-500">Registration ID:</span>
                  <span className="font-mono font-bold text-sky-600">{regId}</span>
                </div>
                <div className="flex justify-between border-b border-slate-200/80 pb-2">
                  <span className="text-slate-500">Stream:</span>
                  <span className="font-medium text-slate-800">{formData.stream}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Email:</span>
                  <span className="font-medium text-slate-800 truncate max-w-[180px]">{formData.email}</span>
                </div>
              </div>

              <button
                onClick={handleReset}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Register Another Student</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
