"use client";
import { motion } from "framer-motion";

export default function FireParticles() {
  const particles = Array.from({ length: 25 });

  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {particles.map((_, i) => {
        const size = Math.random() * 6 + 2;
        const startX = Math.random() * 100;
        const duration = Math.random() * 8 + 4;
        const delay = Math.random() * 5;

        return (
          <motion.div
            key={i}
            className="absolute bottom-0 rounded-full bg-gradient-to-t from-brand-orange to-brand-gold opacity-60 blur-[1px]"
            style={{
              width: size,
              height: size,
              left: `${startX}%`,
            }}
            animate={{
              y: ["10vh", "-110vh"],
              x: ["0px", `${Math.random() * 60 - 30}px`, `${Math.random() * 100 - 50}px`],
              opacity: [0, 0.8, 0.4, 0],
              scale: [1, 1.5, 0.5]
            }}
            transition={{
              duration: duration,
              repeat: Infinity,
              delay: delay,
              ease: "easeInOut",
            }}
          />
        );
      })}
    </div>
  );
}