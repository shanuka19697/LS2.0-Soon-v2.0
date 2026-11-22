"use client";

import React from "react";
import { RegistrationForm } from "@/components/RegistrationForm";
import { PeekingCharacters } from "@/components/PeekingCharacters";

export default function Home() {
  return (
    <main className="relative min-h-screen w-full flex flex-col items-center justify-center p-3 sm:p-8 bg-[#f2f5f9] text-slate-800 selection:bg-sky-500 selection:text-white">
      {/* Centered Main Card Container with Characters */}
      <div className="relative w-full max-w-[430px] sm:max-w-[450px] my-auto py-6 sm:py-10 z-10 flex items-center justify-center">
        {/* Left & Right Characters (Tucked naturally behind the Card) */}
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
