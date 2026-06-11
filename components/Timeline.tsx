"use client";
import { motion } from "framer-motion";
import { TIMELINE_DATA } from "@/lib/constants";

export default function Timeline() {
  return (
    <section className="py-32 px-4 max-w-5xl mx-auto relative z-20">
    <div className="text-center mb-24">
  <h3 className="text-xs font-bold uppercase tracking-widest text-brand-orange mb-3">
    LORE CHARACTER 📖
  </h3>

  <h2 className="text-4xl md:text-6xl font-black uppercase text-white">
    Dari Bocah Biasa Jadi Damkar
  </h2>
</div>

      <div className="relative border-l border-brand-charcoal md:mx-auto">
        {TIMELINE_DATA.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
            className="mb-16 ml-8 relative group"
          >
            {/* Timeline node */}
            <div className="absolute -left-[41px] top-1 bg-brand-dark border-2 border-brand-red w-5 h-5 rounded-full group-hover:bg-brand-gold transition-colors duration-300 shadow-[0_0_15px_rgba(255,59,48,0.5)]" />
            
            <div className="glass-premium p-8 rounded-2xl">
              <span className="text-sm font-mono font-bold text-brand-gold tracking-widest block mb-2">{item.year}</span>
              <h3 className="text-2xl font-bold text-white mb-3">{item.title}</h3>
              <p className="text-gray-400 font-light leading-relaxed">{item.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}