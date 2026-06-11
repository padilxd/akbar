"use client";
import { motion } from "framer-motion";
import { RefreshCw } from "lucide-react";
import { useInView } from "framer-motion";
import { useRef, useEffect } from "react";

interface FinaleProps {
  onReset: () => void;
  onReachFinale: (visible: boolean) => void;
}

export default function Finale({ onReset, onReachFinale }: FinaleProps) {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { amount: 0.4 });

  useEffect(() => {
    onReachFinale(isInView);
  }, [isInView, onReachFinale]);

  return (
    <section ref={containerRef} className="min-h-screen flex flex-col items-center justify-center text-center px-4 relative z-20 overflow-hidden">
      <div className="absolute inset-0 bg-radial-gradient from-brand-red/10 via-transparent to-transparent pointer-events-none" />

      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: false }}
        transition={{ duration: 1 }}
        className="max-w-4xl"
      >
       <h1 className="text-6xl md:text-9xl font-black tracking-tighter text-gradient-fire mb-6">
  GG WELL PLAYED 🎂
</h1>

<p className="text-xl md:text-3xl text-white font-medium max-w-2xl mx-auto leading-relaxed mb-12 px-2">
  Satu season kehidupan berhasil dilewati. Sekarang lanjut season berikutnya yang semoga lebih gacor 🔥
</p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onReset}
          className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-brand-charcoal border border-brand-gold text-brand-gold font-bold tracking-widest text-sm uppercase transition-all hover:bg-brand-gold hover:text-brand-dark"
        >
          <RefreshCw className="w-4 h-4" />
          Putar Kembali Perjalanan
        </motion.button>
      </motion.div>
    </section>
  );
}