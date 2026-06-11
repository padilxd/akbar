"use client";
import { useState } from "react";
import IntroScreen from "@/components/IntroScreen";
import VideoBackground from "@/components/VideoBackground";
import FireParticles from "@/components/FireParticles";
import Hero from "@/components/Hero";
import StorySection from "@/components/StorySection";
import FirefighterTribute from "@/components/FirefighterTribute";
import Timeline from "@/components/Timeline";
import Gallery from "@/components/Gallery";
import ConfettiAndFireworks from "@/components/Confetti";
import Finale from "@/components/Finale";

export default function Home() {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [triggerFinaleFX, setTriggerFinaleFX] = useState(false);

  return (
    <div className="relative w-full min-h-screen bg-[#050505] text-white selection:bg-brand-red selection:text-white overflow-x-hidden">
      {/* Intro Experience / Layar Pembuka */}
      <IntroScreen isVisible={!isUnlocked} onUnlock={() => setIsUnlocked(true)} />

      {/* Ambiance FX System */}
      <VideoBackground isPlaying={isUnlocked} />
      {isUnlocked && <FireParticles />}
      <ConfettiAndFireworks active={triggerFinaleFX} />

      {/* Main Content Dashboard Layout */}
      {isUnlocked && (
        <div className="relative z-20 w-full animate-[fadeIn_1.5s_ease-out]">
          {/* Header Branding Minimalis */}
          <header className="fixed top-0 left-0 w-full z-40 backdrop-blur-md border-b border-white/5 bg-[#050505]/40 px-6 py-4 flex justify-between items-center">
            <span className="text-xs font-black tracking-[0.3em] text-brand-gold uppercase">FIREFIGHTER LEGACY</span>
            <span className="text-[10px] font-mono tracking-widest text-brand-red border border-brand-red/30 px-3 py-1 rounded-full bg-brand-red/5">SERIAL: 06-11-2026</span>
          </header>

          <Hero />
          
          {/* Layout Grid Container Utama untuk Section Konten */}
          <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-32 pb-32">
            <StorySection />
            <FirefighterTribute />
            <Timeline />
            <Gallery />
          </div>

          <Finale onReset={() => {
            setIsUnlocked(false);
            setTriggerFinaleFX(false);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }} onReachFinale={(visible) => setTriggerFinaleFX(visible)} />
        </div>
      )}
    </div>
  );
}