"use client";
import { motion } from "framer-motion";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { fader } from "@/lib/animations";

export default function StorySection() {
  const s1 = useScrollAnimation();
  const s2 = useScrollAnimation();
  const s3 = useScrollAnimation();

  return (
    <section className="py-32 px-4 max-w-4xl mx-auto space-y-40 relative z-20">
      
    <motion.div
  ref={s1.ref}
  initial="hidden"
  animate={s1.isInView ? "visible" : "hidden"}
  variants={fader}
  className="text-center md:text-left"
>
  <h4 className="text-xs uppercase tracking-widest text-brand-red font-bold mb-4">
    // CERITA PERJUANGAN
  </h4>

  <h3 className="text-3xl md:text-5xl font-bold text-white leading-snug">
    Dulu cuma mahasiswa UMM yang lagi ngejar mimpi sambil ngelewatin tugas, ujian, dan segala drama kehidupan kampus. Tapi lu nggak berhenti di situ. Lu nekat ikut tes pemadam kebakaran, latihan, berjuang, dan akhirnya keterima. Dari mahasiswa biasa jadi orang yang sekarang berdiri di garis depan buat nolong banyak orang. Respect sih bang, perjalanan lu nggak kaleng-kaleng 🔥🚒
  </h3>
</motion.div>

<motion.div
  ref={s2.ref}
  initial="hidden"
  animate={s2.isInView ? "visible" : "hidden"}
  variants={fader}
  className="text-center md:text-right"
>
  <h4 className="text-xs uppercase tracking-widest text-brand-orange font-bold mb-4">
    // TENTANG MABAR
  </h4>

  <h3 className="text-3xl md:text-5xl font-bold text-white leading-snug">
    Selain jadi pemadam kebakaran di dunia nyata, lu juga sering bikin kebakaran rank di Mobile Legends 😭. Untung ada gw yang setia ngegendong. Mau lu mati duluan pas war, nyasar pas rotasi, atau ngejar kill yang nggak jelas, tetap gw bantu sampe menang. Walaupun kadang gameplay lu bikin emosi tipis, tapi momen mabar itu tetap jadi salah satu kenangan paling asik yang nggak bakal ilang 😹
  </h3>
</motion.div>

<motion.div
  ref={s3.ref}
  initial="hidden"
  animate={s3.isInView ? "visible" : "hidden"}
  variants={fader}
  className="text-center md:text-left"
>
  <h4 className="text-xs uppercase tracking-widest text-brand-gold font-bold mb-4">
    // DOA & HARAPAN
  </h4>

  <h3 className="text-3xl md:text-5xl font-bold text-white leading-snug">
    Semoga di umur yang baru ini kesehatan selalu terjaga, rezeki makin lancar, karier makin naik, dan semua cita-cita yang lagi dikejar bisa tercapai satu per satu. Semoga tetap jadi abang yang bisa dibanggain keluarga, selalu dilindungi di setiap tugas, dan diberi umur panjang buat bikin lebih banyak cerita keren ke depannya. Aamiin 🤲🔥
  </h3>
</motion.div>

    </section>
  );
}