"use client";

import React from "react";
import { RegistrationForm } from "@/components/RegistrationForm";
import { SplashScreen } from "@/components/SplashScreen";

export default function Home() {
  return (
    <main className="relative min-h-screen w-full flex flex-col items-center justify-center p-3 sm:p-6 bg-[#ebf3fa] text-slate-800 selection:bg-sky-500 selection:text-white overflow-x-hidden">
      {/* Modern Animated Starting Splash Screen */}
      <SplashScreen />

      {/* Soft ambient background glows */}
      <div aria-hidden="true" className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-sky-200/40 blur-[130px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-blue-200/30 blur-[130px]" />
      </div>

      {/* Centered Main Registration Card */}
      <div className="relative w-full max-w-[440px] sm:max-w-[480px] my-auto py-4 sm:py-6 z-10 flex items-center justify-center">
        <RegistrationForm />
      </div>

      {/* Clean Bottom Footer */}
      <footer className="w-full text-center py-2 text-xs text-slate-400 z-10 font-medium">
        <p>
          &copy; 2026 <strong className="text-slate-600">Learn-Steer 2.0</strong> &bull; by Sasnaka Sansada
        </p>
      </footer>
    </main>
  );
}
