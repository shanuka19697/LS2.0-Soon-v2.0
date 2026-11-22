"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import {
  Sparkles,
  Mail,
  ArrowRight,
  CheckCircle2,
  Copy,
  Check,
  Send,
  Users,
} from "lucide-react";

export function WaitlistSection() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const queueNumber = 1482;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) return;

    setIsLoading(true);

    // Simulate fast async verification
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);

      // Trigger Confetti fireworks
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.7 },
        colors: ["#6366f1", "#06b6d4", "#a855f7", "#ffffff"],
      });
    }, 600);
  };

  const copyReferral = () => {
    navigator.clipboard.writeText("https://ls2-soon.vercel.app/?ref=LS-VIP");
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <section id="waitlist" className="py-24 relative overflow-hidden bg-grid-pattern">
      {/* Background Accent Mesh */}
      <div className="absolute inset-0 radial-glow pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="rounded-3xl glass-panel p-8 sm:p-14 border border-indigo-500/30 text-center shadow-2xl relative overflow-hidden">
          {/* Subtle Top Indicator */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Users className="w-3.5 h-3.5" />
            <span>Priority Queue Access</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            Be the First to Experience <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-300 to-cyan-400">
              LS 2.0 in Action
            </span>
          </h2>

          <p className="mt-4 text-slate-400 text-base max-w-xl mx-auto">
            Reserve your early-bird spot today. We are releasing developer builds in rolling batches.
          </p>

          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.form
                key="form"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                onSubmit={handleSubmit}
                className="mt-8 max-w-md mx-auto"
              >
                <div className="relative flex flex-col sm:flex-row items-center gap-2 bg-[#060a14]/90 p-1.5 rounded-2xl border border-white/10 focus-within:border-indigo-500/50 transition-colors shadow-inner">
                  <div className="flex items-center pl-3 w-full sm:w-auto flex-1">
                    <Mail className="w-5 h-5 text-slate-500 shrink-0 mr-2" />
                    <input
                      type="email"
                      required
                      placeholder="Enter your work email..."
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none py-2"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-indigo-600 to-cyan-500 hover:from-indigo-500 hover:to-cyan-400 shadow-md shadow-indigo-500/25 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50"
                  >
                    {isLoading ? (
                      <span className="inline-block animate-spin mr-1">⏳</span>
                    ) : (
                      <>
                        <span>Join Waitlist</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
                <div className="mt-3 text-xs text-slate-500 flex items-center justify-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400" />
                  <span>No spam. Instant confirmation and developer beta access.</span>
                </div>
              </motion.form>
            ) : (
              <motion.div
                key="confirmation"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                className="mt-8 p-6 rounded-2xl bg-indigo-950/40 border border-indigo-500/40 max-w-md mx-auto"
              >
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 mx-auto flex items-center justify-center mb-3">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white">You are officially on the list!</h3>
                <p className="text-xs text-slate-300 mt-1">
                  We sent a confirmation link to <strong className="text-indigo-300">{email}</strong>.
                </p>

                <div className="mt-4 p-3 rounded-xl bg-black/40 border border-white/10 flex items-center justify-between">
                  <div className="text-left">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">Queue Position</span>
                    <span className="text-lg font-black text-indigo-400 font-mono">#{queueNumber}</span>
                  </div>
                  <button
                    onClick={copyReferral}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/10 hover:bg-white/20 text-white transition-colors"
                  >
                    {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{isCopied ? "Link Copied!" : "Share Invite"}</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
