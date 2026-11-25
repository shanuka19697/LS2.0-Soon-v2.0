import React from "react";

export default function QuestionsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="relative min-h-screen w-full flex flex-col items-center justify-center p-3 sm:p-6 bg-[#ebf3fa] text-slate-800 selection:bg-sky-500 selection:text-white overflow-x-hidden">
      {/* Signature ambient background glows matching Registration page */}
      <div aria-hidden="true" className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-12%] left-[-10%] w-[52%] h-[52%] rounded-full bg-sky-200/45 blur-[135px]" />
        <div className="absolute bottom-[-12%] right-[-10%] w-[52%] h-[52%] rounded-full bg-blue-200/35 blur-[135px]" />
      </div>

      {/* Centered Question Card Container */}
      <div className="relative w-full max-w-[465px] sm:max-w-[500px] my-auto py-4 sm:py-6 z-10 flex items-center justify-center">
        {children}
      </div>

      {/* Consistent Clean Bottom Footer */}
      <footer className="w-full text-center py-2 text-xs text-slate-400 z-10 font-medium">
        <p>
          &copy; 2026 <strong className="text-slate-600">Learn-Steer 2.0</strong> &bull; by Sasnaka Sansada
        </p>
      </footer>
    </main>
  );
}
