import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { MotionPlayground } from "@/components/MotionPlayground";
import { Countdown } from "@/components/Countdown";
import { TechStackBadge } from "@/components/TechStackBadge";
import { WaitlistSection } from "@/components/WaitlistSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#070b14] text-slate-100 flex flex-col selection:bg-indigo-500 selection:text-white">
      <Navbar />
      <Hero />
      <Features />
      <MotionPlayground />
      <Countdown />
      <TechStackBadge />
      <WaitlistSection />
      <Footer />
    </main>
  );
}
