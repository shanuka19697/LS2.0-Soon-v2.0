"use client";

import React from "react";
import { RegistrationForm } from "@/components/RegistrationForm";
import { PeekingCharacters } from "@/components/PeekingCharacters";

export default function Home() {
  return (
    <main className="relative min-h-screen w-full flex flex-col items-center justify-center p-4 sm:p-8 bg-[#eef3f9] text-slate-800 selection:bg-sky-500 selection:text-white overflow-hidden">
      {/* Soft ambient background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-sky-200/30 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-200/20 blur-[120px]" />
      </div>

      {/* Centered Main Card Container with Characters */}
      <div className="relative w-full max-w-[440px] sm:max-w-[460px] my-auto py-6 sm:py-10 z-10 flex items-center justify-center">
        {/* Left & Right Characters: ON TOP of the card (z-30) */}
        <PeekingCharacters
          leftImage="/images/left-student.png"
          rightImage="/images/right-student.png"
        />

        {/* The Card containing Form, Wave Background & Bottom Students */}
        <RegistrationForm bottomImage="/images/bottom-students.png" />
      </div>

      {/* Clean Bottom Note */}
      <footer className="w-full text-center py-2 text-xs text-slate-400 z-10 font-medium">
        <p>
          &copy; 2026 <strong className="text-slate-600">Learn-Steer</strong> &bull; by Shanuka Lakshan
        </p>
      </footer>
    </main>
  );
}
