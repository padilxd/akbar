"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { GALLERY_IMAGES } from "@/lib/constants";

export default function Gallery() {
  return (
    <section className="relative z-20 w-full py-20 md:py-32 px-4 sm:px-6 lg:px-8">

      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-12 md:mb-20">
          <h3 className="text-xs md:text-sm font-bold uppercase tracking-[0.3em] text-brand-gold mb-3">
            FOTO FOTO RANDOM 😹
          </h3>

          <h2 className="text-3xl sm:text-5xl md:text-6xl font-black uppercase text-white">
            Dump Galeri
          </h2>
        </div>

        <div
          className="
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-3
            gap-5
            md:gap-6
            auto-rows-[260px]
            md:auto-rows-[320px]
          "
        >
          {GALLERY_IMAGES.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: i * 0.08,
              }}
              className={`
                relative
                overflow-hidden
                rounded-3xl
                glass-premium
                group
                ${img.size}
              `}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="
                  (max-width: 640px) 100vw,
                  (max-width: 1024px) 50vw,
                  33vw
                "
                className="
                  object-cover
                  transition-all
                  duration-700
                  ease-out
                  group-hover:scale-110
                "
              />

              <div
                className="
                  absolute
                  inset-0
                  bg-gradient-to-t
                  from-black/90
                  via-black/30
                  to-transparent
                "
              />

              <div
                className="
                  absolute
                  bottom-0
                  left-0
                  right-0
                  p-5
                  md:p-6
                "
              >
                <p
                  className="
                    text-[10px]
                    md:text-xs
                    text-brand-gold
                    font-semibold
                    tracking-[0.25em]
                    uppercase
                    mb-2
                  "
                >
                  FOTO {String(i + 1).padStart(2, "0")}
                </p>

                <h4
                  className="
                    text-base
                    md:text-xl
                    font-bold
                    text-white
                    break-words
                  "
                >
                  {img.alt}
                </h4>
              </div>

              <div
                className="
                  absolute
                  inset-0
                  opacity-0
                  group-hover:opacity-100
                  transition-opacity
                  duration-500
                  bg-gradient-to-tr
                  from-brand-red/20
                  via-transparent
                  to-brand-gold/10
                "
              />
            </motion.div>
          ))}
        </div>

      </div>

    </section>
  );
}