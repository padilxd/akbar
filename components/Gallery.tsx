"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { GALLERY_IMAGES } from "@/lib/constants";

export default function Gallery() {
  return (
    <section className="py-32 px-4 max-w-7xl mx-auto relative z-20">
      <div className="text-center mb-16">
        <h3 className="text-xs font-bold uppercase tracking-widest text-brand-gold mb-3">GALLERY OVERVIEW</h3>
        <h2 className="text-4xl md:text-6xl font-black uppercase text-white">DUMP</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[250px] md:auto-rows-[300px]">
        {GALLERY_IMAGES.map((img, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: i * 0.1 }}
            className={`relative rounded-3xl overflow-hidden glass-premium group ${img.size}`}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 filter grayscale contrast-125 hover:grayscale-0"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/20 to-transparent opacity-80" />
            <div className="absolute bottom-6 left-6 right-6">
              <p className="text-xs text-brand-gold font-mono tracking-widest mb-1">IMAGE // {i + 1}</p>
              <h4 className="text-lg font-bold text-white tracking-wide">{img.alt}</h4>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}