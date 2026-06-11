"use client";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldAlert, FlameKindling } from "lucide-react";

interface IntroScreenProps {
  onUnlock: () => void;
  isVisible: boolean;
}

export default function IntroScreen({ onUnlock, isVisible }: IntroScreenProps) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 1 } }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#050505] p-4 md:p-8"
        >
          {/* Ambient Glow Aura */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-brand-red/10 rounded-full blur-[120px] pointer-events-none" />

          {/* Premium Glass Column / Card Dashboard */}
          <motion.div 
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-4xl glass-premium rounded-[32px] p-8 md:p-16 text-center relative overflow-hidden shadow-[0_0_80px_rgba(0,0,0,0.8)] border border-white/10 flex flex-col items-center justify-center"
          >
            {/* Background Texture Geometric */}
            <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.02)_1px,transparent_1px)] [background-size:16px_16px] opacity-60" />

            {/* Emblem Kolom */}
            <div className="relative mb-6">
              <div className="absolute inset-0 bg-brand-orange/30 rounded-full blur-md animate-pulse" />
              <div className="relative p-4 bg-[#111] rounded-full border border-brand-orange/40 text-brand-orange">
                <FlameKindling className="w-8 h-8" />
              </div>
            </div>

            <p className="text-xs tracking-[0.4em] text-brand-gold uppercase font-mono mb-4">PREMIUM TRIBUTE PORTAL</p>
            
            <h1 className="text-4xl md:text-7xl font-black uppercase tracking-tight text-gradient-gold mb-6 leading-[1.1]">
              Selamat <br className="md:hidden" /> Ulang Tahun
            </h1>
            
            <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-brand-red to-transparent mb-6" />

            <p className="text-gray-400 text-sm md:text-lg max-w-xl mx-auto leading-relaxed font-light mb-10">
              Hari ini bukan hanya tentang bertambahnya usia, tetapi tentang dedikasi, keberanian, dan perjalanan seorang pahlawan sejati.
            </p>

            {/* Action Trigger Button */}
            <button
              onClick={onUnlock}
              className="px-8 py-4 bg-white text-black font-bold rounded-full text-xs uppercase tracking-[0.2em] hover:bg-brand-gold hover:text-black transition-all duration-300 shadow-[0_10px_30px_rgba(255,255,255,0.1)] active:scale-98 cursor-pointer z-10"
            >
              Buka Perayaan
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}