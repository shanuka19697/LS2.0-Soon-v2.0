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
        particleCount: 80,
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
    <div className="relative w-full max-w-[430px] sm:max-w-[450px] mx-auto">
      {/* Outer Card - Pure White Theme with Bottom Framing for Students */}
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative bg-white rounded-[32px] p-6 sm:p-8 shadow-[0_25px_60px_-15px_rgba(2,132,199,0.18),0_0_0_1px_rgba(226,232,240,0.8)] z-10 overflow-hidden pb-44 sm:pb-52"
      >
        {/* Top Header with Learn-Steer Logo */}
        <div className="text-center mb-6">
          <LearnSteerLogo className="mb-1.5 justify-center" />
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
              className="space-y-4"
            >
              {/* Field 1: Full Name */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1 text-left">
                  Full Name
                </label>
                <div className="relative flex items-center group">
                  <div className="absolute left-3.5 text-slate-400 group-focus-within:text-sky-600 transition-colors">
                    <User className="w-4 h-4" />
                  </div>
                  <input
                    type="text"
                    required
                    placeholder="Enter your full name"
                    value={formData.fullName}
                    onChange={(e) =>
                      setFormData({ ...formData, fullName: e.target.value })
                    }
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50/80 hover:bg-slate-50 focus:bg-white border border-slate-200 focus:border-sky-500 focus:ring-4 focus:ring-sky-100 rounded-xl text-slate-800 text-sm font-medium placeholder-slate-400 outline-none transition-all"
                  />
                </div>
              </div>

              {/* Field 2: Email */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1 text-left">
                  Email
                </label>
                <div className="relative flex items-center group">
                  <div className="absolute left-3.5 text-slate-400 group-focus-within:text-sky-600 transition-colors">
                    <Mail className="w-4 h-4" />
                  </div>
                  <input
                    type="email"
                    required
                    placeholder="name@example.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50/80 hover:bg-slate-50 focus:bg-white border border-slate-200 focus:border-sky-500 focus:ring-4 focus:ring-sky-100 rounded-xl text-slate-800 text-sm font-medium placeholder-slate-400 outline-none transition-all"
                  />
                </div>
              </div>

              {/* Field 3: Phone Number */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1 text-left">
                  Phone Number
                </label>
                <div className="relative flex items-center group">
                  <div className="absolute left-3.5 text-slate-400 group-focus-within:text-sky-600 transition-colors">
                    <Phone className="w-4 h-4" />
                  </div>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 077 123 4567"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50/80 hover:bg-slate-50 focus:bg-white border border-slate-200 focus:border-sky-500 focus:ring-4 focus:ring-sky-100 rounded-xl text-slate-800 text-sm font-medium placeholder-slate-400 outline-none transition-all"
                  />
                </div>
              </div>

              {/* Field 4: Stream */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1 text-left">
                  Stream
                </label>
                <div className="relative flex items-center group">
                  <div className="absolute left-3.5 text-slate-400 group-focus-within:text-sky-600 transition-colors pointer-events-none">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <select
                    required
                    value={formData.stream}
                    onChange={(e) =>
                      setFormData({ ...formData, stream: e.target.value })
                    }
                    className="w-full pl-10 pr-8 py-2.5 bg-slate-50/80 hover:bg-slate-50 focus:bg-white border border-slate-200 focus:border-sky-500 focus:ring-4 focus:ring-sky-100 rounded-xl text-slate-800 text-sm font-medium outline-none transition-all appearance-none cursor-pointer"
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

              {/* Submit Button (Comfortably placed above students' heads) */}
              <div className="pt-2">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 py-3 px-6 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-sky-500 via-sky-600 to-blue-600 hover:from-sky-400 hover:to-blue-500 shadow-md shadow-sky-500/25 transition-all duration-300 disabled:opacity-50 cursor-pointer"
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
              </div>
            </motion.form>
          ) : (
            /* Success Card */
            <motion.div
              key="success-screen"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 350, damping: 25 }}
              className="text-center py-4"
            >
              <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 mx-auto flex items-center justify-center mb-3 shadow-sm">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-black text-slate-800 tracking-tight">
                Registration Confirmed!
              </h3>
              <p className="text-xs text-slate-500 mt-1 max-w-xs mx-auto">
                Welcome to Learn-Steer 2.0, <strong className="text-slate-800">{formData.fullName}</strong>.
              </p>

              {/* Ticket Details */}
              <div className="my-4 p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-left space-y-1.5 text-xs">
                <div className="flex justify-between border-b border-slate-200/80 pb-1.5">
                  <span className="text-slate-500">Registration ID:</span>
                  <span className="font-mono font-bold text-sky-600">{regId}</span>
                </div>
                <div className="flex justify-between border-b border-slate-200/80 pb-1.5">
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
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Register Another Student</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* BOTTOM STUDENTS: Anchored flush inside the card's bottom curve */}
        <div className="absolute bottom-0 left-0 right-0 pointer-events-none select-none z-20 flex justify-center">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 80, damping: 15, delay: 0.3 }}
            className="w-full flex justify-center"
          >
            {bottomImage && (
              <img
                src={bottomImage}
                alt="Audience of Students"
                className="w-full h-auto object-cover object-top drop-shadow-md"
                style={{
                  maxHeight: "185px",
                }}
              />
            )}
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
