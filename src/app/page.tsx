"use client";

import React, { useState } from "react";
import { RegistrationForm } from "@/components/RegistrationForm";
import { PeekingCharacters } from "@/components/PeekingCharacters";
import { ImageManagerModal } from "@/components/ImageManagerModal";

export default function Home() {
  const [leftImage, setLeftImage] = useState<string | null>("/images/left-student.png");
  const [rightImage, setRightImage] = useState<string | null>("/images/right-student.png");
  const [bottomImage, setBottomImage] = useState<string | null>("/images/bottom-students.png");
  const [bgImage, setBgImage] = useState<string | null>("/images/blue-wave-background.png");

  return (
    <main
      className="relative min-h-screen w-full flex flex-col items-center justify-center p-4 sm:p-8 bg-[#0b2b5c] text-slate-800 overflow-x-hidden selection:bg-sky-500 selection:text-white"
      style={
        bgImage
          ? {
              backgroundImage: `url(${bgImage})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
            }
          : {
              backgroundColor: "#f8fafc",
            }
      }
    >
      {/* Subtle overlay if background image is active to enhance white card contrast */}
      {bgImage && (
        <div className="absolute inset-0 bg-blue-950/20 backdrop-blur-[1px] pointer-events-none" />
      )}

      {/* Floating Toolbar to view original wireframe sketch and swap/upload images */}
      <ImageManagerModal
        leftImage={leftImage}
        setLeftImage={setLeftImage}
        rightImage={rightImage}
        setRightImage={setRightImage}
        bottomImage={bottomImage}
        setBottomImage={setBottomImage}
        bgImage={bgImage}
        setBgImage={setBgImage}
      />

      {/* Center Registration Container with Characters */}
      <div className="relative w-full max-w-md my-auto pt-8 pb-14 z-10">
        {/* Peeking Characters & Bottom Crowd */}
        <PeekingCharacters
          leftImage={leftImage}
          rightImage={rightImage}
          bottomImage={bottomImage}
        />

        {/* White Theme Registration Form Card */}
        <RegistrationForm />
      </div>

      {/* Footer */}
      <footer className="w-full text-center py-4 text-xs text-white/90 z-10 font-medium drop-shadow-sm">
        <p>
          &copy; 2026 <strong className="text-white">Learn-Steer (LS 2.0)</strong> &bull; Organised by Sasnaka Sansada
        </p>
      </footer>
    </main>
  );
}
