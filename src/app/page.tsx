"use client";

import React from "react";
import { RegistrationForm } from "@/components/RegistrationForm";
import { PeekingCharacters } from "@/components/PeekingCharacters";

export default function Home() {
  return (
    <main
      className="relative min-h-screen w-full flex flex-col items-center justify-center p-4 sm:p-8 bg-[#e8f2fc] text-slate-800 selection:bg-sky-500 selection:text-white"
      style={{
        backgroundImage: "url('/images/blue-wave-background.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Main Registration Card Wrapper */}
      <div className="relative w-full max-w-[430px] sm:max-w-[450px] my-auto py-8 z-10 flex items-center justify-center">
        {/* Left & Right Peeking Characters (Tucked behind the Card) */}
        <PeekingCharacters
          leftImage="/images/left-student.png"
          rightImage="/images/right-student.png"
        />

        {/* Crisp White Card with Bottom Students inside */}
        <RegistrationForm bottomImage="/images/bottom-students.png" />
      </div>

      {/* Clean Footer */}
      <footer className="w-full text-center py-3 text-xs text-slate-600 z-10 font-medium drop-shadow-sm">
        <p>
          &copy; 2026 <strong className="text-slate-800">Learn-Steer (LS 2.0)</strong> &bull; Organised by Sasnaka Sansada
        </p>
      </footer>
    </main>
  );
}
