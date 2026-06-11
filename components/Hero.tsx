"use client";
import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 pt-24 pb-12 overflow-hidden">
      <div className="z-20 text-center max-w-5xl">
        
        {/* Avatar Showcase dengan Apple-style Golden Ring Animation */}
        <div className="relative w-48 h-48 md:w-64 md:h-64 mx-auto mb-10 animate-float">
          <motion.div
            className="absolute inset-0 rounded-full bg-gradient-to-r from-brand-red via-brand-orange to-brand-gold blur-xl opacity-40"
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
          />
          <div className="absolute inset-0 rounded-full border border-brand-gold/30 p-2 backdrop-blur-md">
            <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-brand-gold">
              <Image
                src="/abang.jpeg"
                alt="Foto Abang"
                fill
                priority
                className="object-cover object-center scale-105"
              />
            </div>
          </div>
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-4xl md:text-7xl font-extrabold tracking-tight text-white mb-6 uppercase"
        >
          Untuk Seorang Penjaga <br/>
          <span className="text-gradient-fire">Di Tengah Kobaran Api</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.6 }}
          className="text-gray-400 text-md md:text-xl max-w-3xl mx-auto leading-relaxed font-light"
        >
          Selamat Ulang Tahun untuk seseorang yang memilih berlari menuju bahaya ketika orang lain berlari menjauh. Dedikasimu adalah perisai bagi sesama.
        </motion.p>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
        <span className="text-xs tracking-widest text-brand-gold uppercase">GULIR KE BAWAH</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-brand-gold to-transparent" />
      </div>
    </section>
  );
}