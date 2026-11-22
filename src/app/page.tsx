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
      className="relative min-h-screen w-full flex flex-col items-center justify-center p-3 sm:p-6 bg-[#ebf4fd] text-slate-800 overflow-x-hidden selection:bg-sky-500 selection:text-white"
      style={
        bgImage
          ? {
              backgroundImage: `url(${bgImage})`,
              backgroundSize: "cover",
              backgroundPosition: "center top",
              backgroundRepeat: "no-repeat",
            }
          : {
              backgroundColor: "#ebf4fd",
            }
      }
    >
      {/* Floating Toolbar for Wireframe Reference & Image testing */}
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

      {/* Main Form Area */}
      <div className="relative w-full max-w-[430px] sm:max-w-[450px] my-auto py-10 z-10 flex items-center justify-center">
        {/* Left & Right Peeking Characters (Behind the Card) */}
        <PeekingCharacters
          leftImage={leftImage}
          rightImage={rightImage}
        />

        {/* Crisp White Card with Bottom Students inside */}
        <RegistrationForm bottomImage={bottomImage} />
      </div>

      {/* Clean Footer */}
      <footer className="w-full text-center py-2 text-xs text-slate-600 z-10 font-medium">
        <p>
          &copy; 2026 <strong className="text-slate-800">Learn-Steer (LS 2.0)</strong> &bull; Organised by Sasnaka Sansada
        </p>
      </footer>
    </main>
  );
}
