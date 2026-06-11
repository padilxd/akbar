"use client";
import { motion } from "framer-motion";
import { Flame, ShieldCheck, HeartPulse, Trophy } from "lucide-react";

export default function FirefighterTribute() {
 const pillars = [
  {
    icon: <Flame />,
    title: "Lolos Jadi Damkar 🔥",
    desc: "Dari mahasiswa UMM sampai akhirnya lolos tes damkar. Nggak instan, nggak gampang, tapi akhirnya bisa ngebuktiin kalau kerja keras emang nggak bohong.",
  },
  {
    icon: <ShieldCheck />,
    title: "Susah Diajak Kalah 😹",
    desc: "Di dunia nyata nolong orang pas kebakaran. Di Mobile Legends sering gw gendong. Walaupun kadang gameplay lu bikin emosi, tapi tetap seru diajak mabar.",
  },
  {
    icon: <HeartPulse />,
    title: "Orangnya Bisa Diandelin 🤝",
    desc: "Kalau ada yang butuh bantuan, lu termasuk orang yang bakal dicari duluan. Nggak banyak omong, tapi banyak aksi.",
  },
  {
    icon: <Trophy />,
    title: "Level Bertambah 🎂",
    desc: "Hari ini bukan cuma nambah umur. Tapi nambah pengalaman, cerita hidup, pencapaian, dan kesempatan buat jadi versi yang lebih gacor lagi.",
  },
];

  return (
    <section className="py-32 px-4 relative z-20 bg-gradient-to-b from-transparent via-brand-red/5 to-transparent">
      <div className="max-w-6xl mx-auto">
      <div className="text-center mb-20">
  <h2 className="text-xs font-bold uppercase tracking-widest text-brand-red mb-3">
    HAL-HAL YANG BIKIN LU KEREN 😹
  </h2>

  <h3 className="text-4xl md:text-6xl font-black uppercase text-white">
    Kenapa Lu Layak Dirayain Hari Ini
  </h3>
</div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {pillars.map((p, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="glass-premium p-8 rounded-2xl relative overflow-hidden group hover:border-brand-red/40 transition-colors"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-brand-red/10 to-transparent blur-2xl group-hover:bg-brand-red/20 transition-all" />
              <div className="text-brand-orange mb-6 transform group-hover:scale-110 transition-transform duration-300">
                {p.icon}
              </div>
              <h4 className="text-xl font-bold text-white mb-3">{p.title}</h4>
              <p className="text-gray-400 font-light leading-relaxed">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}